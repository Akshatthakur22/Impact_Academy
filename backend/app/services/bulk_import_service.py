"""
Impact Academy — Bulk Import Service for Students
"""

import csv
import io
import re
from datetime import datetime
from dateutil.relativedelta import relativedelta

from sqlalchemy import select, and_
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload

from app.models.student import Student, StudentStatus
from app.models.parent import Parent
from app.models.user import User, Role
from app.models.branch import Branch
from app.models.batch import Batch, BatchStudent
from app.utils.security import hash_password


def clean_phone(phone: str) -> str:
    """Strip all non-numeric characters from phone number."""
    if not phone:
        return ""
    return re.sub(r"\D", "", phone.strip())


def normalize_plan(plan: str) -> int:
    """Normalize plan text to duration in months."""
    if not plan:
        return 0
    p = plan.lower().strip()
    if "month" in p and "3" not in p and "6" not in p and "quarter" not in p:
        return 1
    if "quarter" in p or "3" in p:
        return 3
    if "half" in p or "6" in p:
        return 6
    if "year" in p or "12" in p:
        return 12
    return 1 # Default fallback


def parse_date(date_str: str):
    """Parse common CSV date formats."""
    if not date_str:
        return None
    date_str = date_str.strip()
    for fmt in ("%Y-%m-%d", "%d/%m/%Y", "%m/%d/%Y", "%d-%m-%Y"):
        try:
            return datetime.strptime(date_str, fmt).date()
        except ValueError:
            pass
    return None


async def process_csv_import(file_content: bytes, db: AsyncSession) -> dict:
    decoded = file_content.decode("utf-8-sig") # use utf-8-sig to strip BOM if present
    data_lines = decoded.splitlines()
    
    stats = {
        "created": 0,
        "updated": 0,
        "skipped": 0,
        "errors": []
    }
    
    if not data_lines:
        return stats

    reader = csv.DictReader(data_lines)
    
    # Normalize headers
    if reader.fieldnames:
        reader.fieldnames = [str(f).strip().lower().replace(" ", "_") for f in reader.fieldnames]

    # Fetch caches to reduce queries
    branches = (await db.execute(select(Branch))).scalars().all()
    branch_map = {b.name.lower(): b.id for b in branches}

    batches = (await db.execute(select(Batch))).scalars().all()
    batch_map = {(b.branch_id, b.name.lower()): b.id for b in batches}

    role_parent = (await db.execute(select(Role).where(Role.name == "parent"))).scalar_one_or_none()
    if not role_parent:
        stats["errors"].append({"row": 0, "message": "Critical Error: Parent role not found in DB."})
        return stats

    row_num = 1
    for row in reader:
        row_num += 1
        
        # 1. Flexible Extraction (Fuzzy Matching Headers)
        full_name, guardian_phone, branch_name, batch_name = "", "", "", ""
        activity, plan_raw, gender, dob_raw = "", "", "", None
        mem_start_raw, mem_end_raw = None, None

        for k, v in row.items():
            if not k or not v: continue
            k_lower = str(k).strip().lower()
            val = str(v).strip()
            if not val: continue
            
            # Name
            if ("name" in k_lower and "full" in k_lower) or ("student" in k_lower and "name" in k_lower) or k_lower == "name":
                if not full_name: full_name = val
            # Primary Phone (WhatsApp / Contact)
            elif "whatsapp" in k_lower or "phone" in k_lower or "mobile" in k_lower or ("contact" in k_lower and "emergency" not in k_lower):
                digits = re.sub(r"\D", "", val)
                if len(digits) >= 10 and not guardian_phone:
                    guardian_phone = digits[-10:]
            # Emergency Phone (Fallback)
            elif "emergency" in k_lower:
                digits = re.sub(r"\D", "", val)
                if len(digits) >= 10 and not guardian_phone:
                    guardian_phone = digits[-10:]
            # Branch
            elif "branch" in k_lower:
                branch_name = val.lower()
            # Batch / Activity
            elif "batch" in k_lower:
                batch_name = val.lower()
            elif "activity" in k_lower or "interested" in k_lower:
                # Store activity, if batch is empty we'll try to use activity as batch
                activity = val.lower()
                if not batch_name: batch_name = val.lower()
            # Plan
            elif "plan" in k_lower or "membership" in k_lower:
                plan_raw = val
            # Gender
            elif "gender" in k_lower or "sex" in k_lower:
                gender = val.lower()
            # DOB
            elif "birth" in k_lower or "dob" in k_lower:
                dob_raw = val
            # Dates
            elif k_lower == "membership_start" or "start date" in k_lower:
                mem_start_raw = val
            elif k_lower == "membership_end" or "end date" in k_lower:
                mem_end_raw = val

        # Final validations
        if not full_name or not guardian_phone:
            stats["errors"].append({"row": row_num, "name": full_name or "Unknown", "message": "Could not identify 10-digit Phone or Full Name from this row."})
            stats["skipped"] += 1
            continue
            
        # 2. Validate Branch (Soft default)
        branch_id = branch_map.get(branch_name)
        if not branch_id:
            # Fallback to Branch ID = 1 (Indore HQ) if not provided or mismatch
            branch_id = 1
            
        # 3. Validate Batch (Soft failure - do not skip)
        batch_id = None
        if batch_name:
            # We try exact match
            batch_id = batch_map.get((branch_id, batch_name))
            if not batch_id:
                # Try partial match (e.g. "Self Defence, Yoga" -> find "Yoga")
                for key, b_id in batch_map.items():
                    b_branch, b_name = key
                    if b_branch == branch_id and b_name in batch_name:
                        batch_id = b_id
                        break

        # 4. Dates
        mem_start = parse_date(mem_start_raw) if mem_start_raw else datetime.now().date()
        mem_end = parse_date(mem_end_raw) if mem_end_raw else None
        
        if plan_raw and mem_start and not mem_end:
            plan_months = normalize_plan(plan_raw)
            mem_end = mem_start + relativedelta(months=plan_months)
        elif not mem_end:
            # Completely unset plans default to 1 month from now
            mem_end = mem_start + relativedelta(months=1)

        try:
            async with db.begin_nested():
                # 5. Find or Create Parent User
                stmt_user = select(User).where(User.phone == guardian_phone, User.role_id == role_parent.id)
                user = (await db.execute(stmt_user)).scalar_one_or_none()
                
                if not user:
                    user = User(
                        name=f"Parent of {full_name}",
                        email=row.get("email", f"import_{guardian_phone}@impactacademy.in"), # Fallback email if empty
                        phone=guardian_phone,
                        password_hash=hash_password(guardian_phone), # Default password is phone
                        role_id=role_parent.id
                    )
                    db.add(user)
                    await db.flush()
                    
                    parent = Parent(user_id=user.id)
                    db.add(parent)
                    await db.flush()
                else:
                    # Find parent profile
                    stmt_parent = select(Parent).where(Parent.user_id == user.id)
                    parent = (await db.execute(stmt_parent)).scalar_one_or_none()
                    if not parent:
                        parent = Parent(user_id=user.id)
                        db.add(parent)
                        await db.flush()
                
                # 6. Find Student
                stmt_student = select(Student).where(
                    Student.name.ilike(full_name),
                    Student.parent_id == parent.id
                )
                student = (await db.execute(stmt_student)).scalar_one_or_none()
                
                if student:
                    # Update
                    student.home_branch_id = branch_id
                    if mem_start:
                        student.membership_start = mem_start
                    if mem_end:
                        student.membership_end = mem_end
                        
                    # Re-calculate status naturally
                    if student.membership_end and student.membership_end >= datetime.now().date():
                        student.status = StudentStatus.ACTIVE
                    elif student.membership_end:
                        student.status = StudentStatus.EXPIRED

                    # Handle batch transfer
                    if batch_id:
                        await assign_student_batch_silent(student.id, batch_id, db)
                    
                    stats["updated"] += 1
                else:
                    # Create
                    age = None
                    if dob_raw:
                        dob = parse_date(dob_raw)
                        if dob:
                            age = datetime.now().date().year - dob.year
                    
                    student = Student(
                        name=full_name,
                        home_branch_id=branch_id,
                        parent_id=parent.id,
                        gender=gender or "",
                        age=age,
                        membership_start=mem_start,
                        membership_end=mem_end,
                    )
                    if student.membership_end and student.membership_end >= datetime.now().date():
                        student.status = StudentStatus.ACTIVE
                    else:
                        student.status = StudentStatus.EXPIRED
                        
                    db.add(student)
                    await db.flush()
                    
                    if batch_id:
                        await assign_student_batch_silent(student.id, batch_id, db)
                        
                    stats["created"] += 1
                    
        except Exception as e:
            stats["errors"].append({"row": row_num, "name": full_name, "message": str(e)})
            stats["skipped"] += 1

    return stats


async def assign_student_batch_silent(student_id: int, batch_id: int, db: AsyncSession):
    # End current active ones
    stmt = select(BatchStudent).where(
        BatchStudent.student_id == student_id,
        BatchStudent.left_at.is_(None)
    )
    actives = (await db.execute(stmt)).scalars().all()
    
    already_in_target = False
    for act in actives:
        if act.batch_id == batch_id:
            already_in_target = True
        else:
            act.left_at = datetime.utcnow()
            
    if not already_in_target:
        enroll = BatchStudent(student_id=student_id, batch_id=batch_id)
        db.add(enroll)
        await db.flush()

import asyncio
from sqlalchemy import select, delete

from app.database import async_session_factory
from app.models.user import User, Role
from app.models.coach import Coach
from app.models.parent import Parent
from app.models.student import Student
from app.utils.security import hash_password

async def main():
    async with async_session_factory() as session:
        # 1. Delete all users (will cascade to parents and coaches)
        await session.execute(delete(User))
        
        # 2. Get roles
        roles = (await session.execute(select(Role))).scalars().all()
        role_map = {r.name: r.id for r in roles}
        if not role_map:
            # Maybe seed roles
            print("No roles found. Creating roles...")
            for r_name in ["admin", "coach", "parent"]:
                session.add(Role(name=r_name))
            await session.commit()
            roles = (await session.execute(select(Role))).scalars().all()
            role_map = {r.name: r.id for r in roles}

        # 3. Create Admin
        admin = User(
            name="System Admin",
            email="admin@impact.com",
            system_id="IMP-ADMIN",
            password_hash=hash_password("admin123"),
            role_id=role_map["admin"]
        )
        session.add(admin)
        
        # 4. Create Test Coach
        coach_user = User(
            name="John Coach",
            email="coach@impact.com",
            system_id="IMP-C001",
            password_hash=hash_password("coach123"),
            role_id=role_map["coach"]
        )
        session.add(coach_user)
        await session.flush()
        
        coach_profile = Coach(user_id=coach_user.id, specialization="Fitness", home_branch_id=1)
        session.add(coach_profile)
        
        # 5. Bring in all students and create a portal login (Parent account) for each
        students = (await session.execute(select(Student))).scalars().all()
        for idx, student in enumerate(students):
            system_id = f"IMP-S{student.id:04d}"
            password = f"pass{student.id:04d}"
            
            parent_user = User(
                name=f"Parent of {student.name}",
                email=f"parent{student.id}@impact.com",
                system_id=system_id,
                password_hash=hash_password(password),
                role_id=role_map["parent"]
            )
            session.add(parent_user)
            await session.flush()
            
            parent_profile = Parent(user_id=parent_user.id)
            session.add(parent_profile)
            await session.flush()
            
            # Associate to student
            student.parent_id = parent_profile.id
            
            print(f"Created login for '{student.name}' -> System ID: {system_id} | Password: {password}")
            
        await session.commit()
        print("Done! Admin and Coach created. Students linked to their generated parent accounts.")

if __name__ == "__main__":
    asyncio.run(main())

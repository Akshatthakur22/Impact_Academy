export interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'coach' | 'parent';
}

export interface AuthTokens {
    access_token: string;
    refresh_token: string;
    token_type: string;
    user: User;
}

export interface Student {
    id: number;
    name: string;
    age: number | null;
    gender: string | null;
    parent_id: number | null;
    coach_id: number | null;
    membership_start: string | null;
    membership_end: string | null;
    status: 'active' | 'expired' | 'pending_renewal';
    created_at: string;
    current_batches?: BatchEnrollment[];
}

export interface BatchEnrollment {
    batch_id: number;
    batch_name: string;
    enrolled_at: string;
}

export interface Coach {
    id: number;
    user_id: number;
    user_name: string;
    user_email: string;
    specialization: string | null;
    joining_date: string | null;
    status: string;
    batch_count: number;
}

export interface Batch {
    id: number;
    name: string;
    coach_id: number | null;
    coach_name: string | null;
    schedule: string | null;
    max_capacity: number;
    is_active: boolean;
    current_strength: number;
    created_at: string;
}

export interface AttendanceRecord {
    id: number;
    student_id: number;
    student_name: string | null;
    present: boolean;
    status: 'submitted' | 'approved' | 'rejected';
}

export interface AttendanceReport {
    student_id: number;
    student_name: string;
    total_days: number;
    present_days: number;
    absent_days: number;
    attendance_percentage: number;
}

export interface Payment {
    id: number;
    student_id: number;
    amount: number;
    currency: string;
    mode: string | null;
    plan_duration_months: number | null;
    status: 'created' | 'captured' | 'failed' | 'refunded';
    paid_at: string | null;
    note: string | null;
    created_at: string;
}

export interface DashboardSummary {
    total_students: number;
    active_students: number;
    expired_students: number;
    pending_renewal: number;
    total_coaches: number;
    total_batches: number;
    total_revenue: number;
    this_month_revenue: number;
    average_attendance_rate: number;
}

export interface DailySnapshot {
    cash_collected_today: number;
    active_strength: number;
    batches_marked_today: number;
    total_active_batches: number;
}

export interface ActionItemExpiringStudent {
    id: number;
    name: string;
    status: string;
    membership_end: string | null;
    parent_phone: string | null;
}

export interface ActionItemUnmarkedBatch {
    id: number;
    name: string;
    schedule: string;
    coach_name: string;
    coach_phone: string | null;
}

export interface actionItems {
    expiring_students: ActionItemExpiringStudent[];
    unmarked_batches: ActionItemUnmarkedBatch[];
}

export interface Notification {
    id: number;
    title: string;
    message: string;
    type: string;
    is_read: boolean;
    created_at: string;
}

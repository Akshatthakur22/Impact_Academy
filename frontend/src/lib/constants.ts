export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
export const RAZORPAY_KEY_ID = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '';

export const ROLES = {
    ADMIN: 'admin',
    COACH: 'coach',
    PARENT: 'parent',
} as const;

export const PLAN_OPTIONS = [
    { months: 1, label: '1 Month', discount: '' },
    { months: 3, label: '3 Months', discount: '10% off' },
    { months: 6, label: '6 Months', discount: '20% off' },
    { months: 12, label: '12 Months', discount: '30% off' },
];

export const STUDENT_STATUS_COLORS: Record<string, string> = {
    active: 'text-[var(--color-success)]',
    expired: 'text-[var(--color-danger)]',
    pending_renewal: 'text-[var(--color-warning)]',
};

export const ATTENDANCE_STATUS_COLORS: Record<string, string> = {
    submitted: 'text-[var(--color-warning)]',
    approved: 'text-[var(--color-success)]',
    rejected: 'text-[var(--color-danger)]',
};

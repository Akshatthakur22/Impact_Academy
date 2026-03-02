export function formatDate(dateStr: string | null): string {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
}

export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(amount);
}

export function getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
}

export function statusBadgeClass(status: string): string {
    switch (status) {
        case 'active':
        case 'approved':
        case 'captured':
            return 'bg-green-100 text-green-700 border border-green-200';
        case 'expired':
        case 'rejected':
        case 'failed':
            return 'bg-red-100 text-red-700 border border-red-200';
        case 'pending_renewal':
        case 'submitted':
        case 'created':
            return 'bg-orange-100 text-orange-700 border border-orange-200';
        default:
            return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
}

import { LoadingSkeleton } from '@/components/admin/LoadingSkeleton';

export default function DashboardLoading() {
    return (
        <div className="p-6">
            <LoadingSkeleton />
        </div>
    );
}

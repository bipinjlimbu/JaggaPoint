export default function ContactSkeleton() {
    return (
        <div className="animate-pulse rounded-2xl border border-[#E3E3D9] bg-white p-6 sm:p-10 lg:p-12">
            <div className="mb-9">
                <div className="h-3 w-28 rounded bg-[#F1E7D9]" />
                <div className="mt-5 h-8 w-3/4 rounded bg-[#E8F0E9] sm:h-9" />
                <div className="mt-4 h-3 w-full max-w-md rounded bg-[#E3E3D9]" />
                <div className="mt-2 h-3 w-2/3 rounded bg-[#E3E3D9]" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                    <div className="mb-3 h-3 w-20 rounded bg-[#E8F0E9]" />
                    <div className="h-12 rounded-lg bg-[#F5F3EC]" />
                </div>

                <div>
                    <div className="mb-3 h-3 w-24 rounded bg-[#E8F0E9]" />
                    <div className="h-12 rounded-lg bg-[#F5F3EC]" />
                </div>
            </div>

            <div className="mt-7 border-t border-[#E3E3D9] pt-6">
                <div className="flex items-start gap-3">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-[#E8F0E9]" />

                    <div className="flex-1">
                        <div className="h-4 w-48 rounded bg-[#E8F0E9]" />
                        <div className="mt-3 h-3 w-full max-w-sm rounded bg-[#E3E3D9]" />
                        <div className="mt-2 h-3 w-2/3 rounded bg-[#E3E3D9]" />
                    </div>
                </div>

                <div className="mt-6 h-12 w-56 rounded-lg bg-[#E8F0E9]" />
            </div>

            <div className="mt-8 space-y-3">
                <div className="h-3 w-32 rounded bg-[#E3E3D9]" />
                <div className="h-28 rounded-lg bg-[#F5F3EC]" />
            </div>

            <div className="mt-6 h-12 w-40 rounded-lg bg-[#E8F0E9]" />
        </div>
    );
}

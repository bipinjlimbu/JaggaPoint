export default function DashboardHeaderSkeleton() {
    return (
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E3E3D9] bg-[#F5F3EC] px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
                <div className="h-10 w-10 animate-pulse bg-[#E8F0E9] md:hidden" />

                <div className="space-y-2">
                    <div className="hidden h-2 w-32 animate-pulse bg-[#F1E7D9] sm:block" />
                    <div className="h-5 w-36 animate-pulse bg-[#E3E3D9]" />
                </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
                <div className="hidden h-4 w-24 animate-pulse bg-[#E3E3D9] sm:block" />

                <div className="hidden h-8 w-px bg-[#E3E3D9] sm:block" />

                <div className="h-9 w-9 animate-pulse bg-[#E8F0E9]" />

                <div className="flex items-center gap-2.5 border border-[#E3E3D9] bg-white px-2 py-1.5 sm:px-3">
                    <div className="h-8 w-8 animate-pulse bg-[#E8F0E9]" />

                    <div className="hidden space-y-2 sm:block">
                        <div className="h-3 w-20 animate-pulse bg-[#E3E3D9]" />
                        <div className="h-2 w-14 animate-pulse bg-[#E3E3D9]" />
                    </div>
                </div>
            </div>
        </header>
    );
}
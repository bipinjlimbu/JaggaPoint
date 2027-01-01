export default function DashboardSidebarSkeleton() {
    return (
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-[270px] flex-col border-r border-[#E3E3D9] bg-[#F5F3EC] md:flex">
            <div className="flex h-[76px] items-center gap-3 border-b border-[#E3E3D9] px-6">
                <div className="h-10 w-10 animate-pulse bg-[#E8F0E9]" />

                <div className="space-y-2">
                    <div className="h-5 w-28 animate-pulse bg-[#E3E3D9]" />
                    <div className="h-2 w-20 animate-pulse bg-[#E3E3D9]" />
                </div>
            </div>

            <div className="px-5 pb-5 pt-7">
                <div className="flex items-center gap-3 border border-[#E3E3D9] bg-white px-3 py-3">
                    <div className="h-9 w-9 animate-pulse bg-[#E8F0E9]" />

                    <div className="flex-1 space-y-2">
                        <div className="h-3 w-24 animate-pulse bg-[#E3E3D9]" />
                        <div className="h-2 w-32 animate-pulse bg-[#E3E3D9]" />
                    </div>
                </div>
            </div>

            <div className="px-4">
                <div className="mb-5 h-3 w-20 animate-pulse bg-[#F1E7D9]" />

                <div className="space-y-2">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                        <div
                            key={item}
                            className="flex items-center gap-3 px-3 py-3"
                        >
                            <div className="h-[18px] w-[18px] animate-pulse bg-[#E3E3D9]" />
                            <div
                                className="h-3 animate-pulse bg-[#E3E3D9]"
                                style={{
                                    width: `${90 + (item % 3) * 22}px`,
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-auto border-t border-[#E3E3D9] p-4">
                <div className="h-12 animate-pulse bg-[#E8F0E9]" />
                <div className="mt-5 h-2 w-28 animate-pulse bg-[#E3E3D9]" />
            </div>
        </aside>
    );
}
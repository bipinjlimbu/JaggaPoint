export default function ProfileSkeleton() {
    return (
        <main className="min-h-screen animate-pulse bg-[#F5F3EC]">
            <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
                <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#DCDDD2] pb-7 sm:flex-row sm:items-end">
                    <div>
                        <div className="h-3 w-32 rounded bg-[#E3E3D9]" />
                        <div className="mt-4 h-10 w-56 rounded bg-[#E3E3D9]" />
                        <div className="mt-3 h-4 w-72 max-w-full rounded bg-[#E3E3D9]" />
                    </div>

                    <div className="h-3 w-28 rounded bg-[#E3E3D9]" />
                </div>

                <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.5fr]">
                    <section className="overflow-hidden bg-[#193629]">
                        <div className="px-6 pb-8 pt-8 sm:px-8 sm:pt-10">
                            <div className="h-3 w-28 rounded bg-white/20" />
                            <div className="mt-8 h-24 w-24 rounded-full bg-white/20" />
                            <div className="mt-6 h-7 w-44 rounded bg-white/20" />
                            <div className="mt-2 h-4 w-28 rounded bg-white/20" />
                            <div className="mt-6 h-8 w-32 rounded bg-white/20" />
                        </div>

                        <div className="border-t border-white/10 px-6 py-6 sm:px-8">
                            <div className="h-3 w-32 rounded bg-white/20" />
                            <div className="mt-4 h-14 w-full bg-white/20" />
                            <div className="mt-4 h-3 w-full max-w-xs rounded bg-white/20" />
                        </div>
                    </section>

                    <div className="min-w-0">
                        <section className="border-b border-[#DCDDD2] pb-5">
                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                <div>
                                    <div className="h-3 w-40 rounded bg-[#E3E3D9]" />
                                    <div className="mt-3 h-7 w-48 rounded bg-[#E3E3D9]" />
                                </div>

                                <div className="h-11 w-32 bg-[#E3E3D9]" />
                            </div>

                            <div className="mt-5 grid gap-x-10 sm:grid-cols-2">
                                {Array.from({ length: 4 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-4 border-b border-[#DCDDD2] py-5"
                                    >
                                        <div className="h-10 w-10 shrink-0 rounded-xl bg-[#E8F0E9]" />

                                        <div className="flex-1">
                                            <div className="h-3 w-24 rounded bg-[#E3E3D9]" />
                                            <div className="mt-2 h-4 w-36 max-w-full rounded bg-[#E3E3D9]" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="border-b border-[#DCDDD2] py-7">
                            <div className="h-3 w-24 rounded bg-[#E3E3D9]" />

                            <div className="mt-5 flex items-center gap-4">
                                <div className="h-11 w-11 shrink-0 bg-[#E8F0E9]" />

                                <div className="flex-1">
                                    <div className="h-4 w-36 rounded bg-[#E3E3D9]" />
                                    <div className="mt-2 h-3 w-full max-w-sm rounded bg-[#E3E3D9]" />
                                </div>
                            </div>
                        </section>

                        <section className="pt-7">
                            <div className="h-3 w-40 rounded bg-[#E3E3D9]" />

                            <div className="mt-5 flex items-center gap-4">
                                <div className="flex-1">
                                    <div className="h-4 w-32 rounded bg-[#E3E3D9]" />
                                    <div className="mt-2 h-3 w-full max-w-sm rounded bg-[#E3E3D9]" />
                                </div>

                                <div className="h-11 w-32 bg-[#E3E3D9]" />
                            </div>
                        </section>
                    </div>
                </div>

                <div className="mt-12 border-t border-[#DCDDD2] pt-5">
                    <div className="h-3 w-52 rounded bg-[#E3E3D9]" />
                </div>
            </div>
        </main>
    );
}
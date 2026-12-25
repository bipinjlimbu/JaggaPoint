export default function RegisterSkeleton() {
    return (
        <main className="relative overflow-hidden bg-[#F5F3EC] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full border border-[#E3E3D9] opacity-70" />
            <div className="pointer-events-none absolute -right-20 top-32 h-[300px] w-[300px] rounded-full border border-[#E3E3D9] opacity-70" />

            <div className="relative mx-auto max-w-7xl animate-pulse">
                <header className="mb-12 flex items-center justify-between border-b border-[#DCDDD1] pb-6 sm:mb-16">
                    <div className="h-10 w-32 rounded-md bg-[#E3E3D9] sm:w-40" />

                    <div className="hidden h-4 w-56 rounded bg-[#E3E3D9] sm:block" />

                    <div className="h-4 w-16 rounded bg-[#E3E3D9]" />
                </header>

                <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    <section>
                        <div className="h-4 w-44 rounded bg-[#D8DFD6]" />

                        <div className="mt-8 space-y-3">
                            <div className="h-12 w-4/5 rounded bg-[#D8DFD6] sm:h-14" />
                            <div className="h-12 w-full rounded bg-[#D8DFD6] sm:h-14" />
                            <div className="h-12 w-3/4 rounded bg-[#E6D7C5] sm:h-14" />
                        </div>

                        <div className="mt-8 max-w-md space-y-3">
                            <div className="h-4 w-full rounded bg-[#E3E3D9]" />
                            <div className="h-4 w-11/12 rounded bg-[#E3E3D9]" />
                            <div className="h-4 w-4/5 rounded bg-[#E3E3D9]" />
                        </div>

                        <div className="mt-12 flex max-w-md items-start gap-4 border-t border-[#DCDDD1] pt-7">
                            <div className="h-10 w-10 shrink-0 rounded-full bg-[#D8DFD6]" />

                            <div className="flex-1 space-y-3 pt-1">
                                <div className="h-4 w-3/4 rounded bg-[#D8DFD6]" />
                                <div className="h-3 w-full rounded bg-[#E3E3D9]" />
                                <div className="h-3 w-4/5 rounded bg-[#E3E3D9]" />
                            </div>
                        </div>

                        <div className="mt-14 hidden max-w-md rounded-2xl bg-[#244638] p-7 sm:block">
                            <div className="h-3 w-24 rounded bg-white/20" />
                            <div className="mt-5 h-6 w-4/5 rounded bg-white/20" />
                            <div className="mt-3 h-6 w-3/5 rounded bg-white/20" />
                            <div className="mt-7 h-3 w-40 rounded bg-white/20" />
                        </div>
                    </section>

                    <section className="min-w-0">
                        <div className="border border-[#E3E3D9] bg-white shadow-[0_12px_45px_rgba(25,54,41,0.045)]">
                            <div className="border-b border-[#EAEAE3] px-6 py-7 sm:px-9 sm:py-8">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="h-3 w-24 rounded bg-[#E6D7C5]" />
                                        <div className="mt-4 h-8 w-3/4 rounded bg-[#D8DFD6]" />
                                        <div className="mt-3 h-3 w-4/5 rounded bg-[#E3E3D9]" />
                                    </div>

                                    <div className="hidden h-12 w-12 rounded-full bg-[#F1E7D9] sm:block" />
                                </div>
                            </div>

                            <div className="px-6 py-8 sm:px-9 sm:py-9">
                                <div className="mb-6 flex items-center gap-3">
                                    <div className="h-7 w-7 rounded-full bg-[#D8DFD6]" />
                                    <div className="h-4 w-36 rounded bg-[#D8DFD6]" />
                                    <div className="h-px flex-1 bg-[#EAEAE3]" />
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div className="space-y-3">
                                        <div className="h-3 w-20 rounded bg-[#E3E3D9]" />
                                        <div className="h-12 rounded-lg bg-[#F0F0EA]" />
                                    </div>

                                    <div className="space-y-3">
                                        <div className="h-3 w-20 rounded bg-[#E3E3D9]" />
                                        <div className="h-12 rounded-lg bg-[#F0F0EA]" />
                                    </div>
                                </div>

                                <div className="mt-5 space-y-3">
                                    <div className="h-3 w-20 rounded bg-[#E3E3D9]" />
                                    <div className="h-12 rounded-lg bg-[#F0F0EA]" />
                                </div>

                                <div className="mt-9 border-t border-[#EAEAE3] pt-8">
                                    <div className="mb-6 flex items-center gap-3">
                                        <div className="h-7 w-7 rounded-full bg-[#F1E7D9]" />
                                        <div className="h-4 w-32 rounded bg-[#D8DFD6]" />
                                        <div className="h-px flex-1 bg-[#EAEAE3]" />
                                    </div>

                                    {[1, 2, 3].map((item) => (
                                        <div className="mb-5 space-y-3" key={item}>
                                            <div className="h-3 w-24 rounded bg-[#E3E3D9]" />
                                            <div className="h-12 rounded-lg bg-[#F0F0EA]" />
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-9 border-t border-[#EAEAE3] pt-8">
                                    <div className="mb-6 flex items-center gap-3">
                                        <div className="h-7 w-7 rounded-full bg-[#D8DFD6]" />
                                        <div className="h-4 w-32 rounded bg-[#D8DFD6]" />
                                        <div className="h-px flex-1 bg-[#EAEAE3]" />
                                    </div>

                                    <div className="space-y-5">
                                        <div className="space-y-3">
                                            <div className="h-3 w-20 rounded bg-[#E3E3D9]" />
                                            <div className="h-12 rounded-lg bg-[#F0F0EA]" />
                                        </div>

                                        <div className="space-y-3">
                                            <div className="h-3 w-28 rounded bg-[#E3E3D9]" />
                                            <div className="h-12 rounded-lg bg-[#F0F0EA]" />
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-9">
                                    <div className="h-14 w-full bg-[#244638]" />
                                    <div className="mx-auto mt-6 h-3 w-52 rounded bg-[#E3E3D9]" />
                                </div>

                                <div className="mt-7 border-t border-[#EAEAE3] pt-5">
                                    <div className="mx-auto h-3 w-4/5 rounded bg-[#E3E3D9]" />
                                    <div className="mx-auto mt-2 h-3 w-3/5 rounded bg-[#E3E3D9]" />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

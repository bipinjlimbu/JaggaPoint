export default function RegisterSkeleton() {
    return (
        <main className="animate-pulse bg-[#F5F3EC] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-[#E3E3D9] bg-white shadow-xl shadow-[#193629]/5 lg:grid-cols-2">
                <section className="flex min-h-[500px] flex-col justify-between bg-[#193629] p-8 sm:p-12 lg:min-h-[760px] lg:p-14">
                    <div>
                        <div className="h-12 w-40 rounded-lg bg-white/15" />

                        <div className="mt-20 space-y-5">
                            <div className="h-9 w-64 rounded-full bg-white/15" />

                            <div className="space-y-3">
                                <div className="h-12 w-full max-w-sm rounded-lg bg-white/15" />
                                <div className="h-12 w-4/5 max-w-xs rounded-lg bg-white/15" />
                            </div>

                            <div className="space-y-2 pt-3">
                                <div className="h-4 w-full max-w-md rounded-full bg-white/10" />
                                <div className="h-4 w-11/12 max-w-md rounded-full bg-white/10" />
                                <div className="h-4 w-3/4 max-w-md rounded-full bg-white/10" />
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 rounded-2xl border border-white/15 bg-white/10 p-5">
                        <div className="flex items-center gap-3">
                            <div className="h-11 w-11 shrink-0 rounded-xl bg-white/15" />

                            <div className="flex-1 space-y-3">
                                <div className="h-4 w-3/4 rounded-full bg-white/15" />
                                <div className="h-3 w-full rounded-full bg-white/10" />
                                <div className="h-3 w-4/5 rounded-full bg-white/10" />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="p-6 sm:p-10 lg:p-12">
                    <div className="mx-auto max-w-md">
                        <div className="mb-8 space-y-3">
                            <div className="h-4 w-24 rounded-full bg-[#E8F0E9]" />
                            <div className="h-9 w-64 rounded-lg bg-[#E8F0E9]" />
                            <div className="h-4 w-full rounded-full bg-[#F1E7D9]" />
                            <div className="h-4 w-4/5 rounded-full bg-[#F1E7D9]" />
                        </div>

                        <div className="space-y-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <div className="h-4 w-24 rounded-full bg-[#E8F0E9]" />
                                    <div className="h-12 rounded-xl bg-[#F5F3EC]" />
                                </div>

                                <div className="space-y-2">
                                    <div className="h-4 w-24 rounded-full bg-[#E8F0E9]" />
                                    <div className="h-12 rounded-xl bg-[#F5F3EC]" />
                                </div>
                            </div>

                            {Array.from({ length: 4 }).map((_, index) => (
                                <div key={index} className="space-y-2">
                                    <div className="h-4 w-28 rounded-full bg-[#E8F0E9]" />
                                    <div className="h-12 rounded-xl bg-[#F5F3EC]" />
                                </div>
                            ))}

                            <div className="space-y-2">
                                <div className="h-4 w-32 rounded-full bg-[#E8F0E9]" />
                                <div className="h-12 rounded-xl bg-[#F5F3EC]" />
                            </div>

                            <div className="space-y-2">
                                <div className="h-4 w-24 rounded-full bg-[#E8F0E9]" />
                                <div className="h-12 rounded-xl bg-[#F5F3EC]" />
                            </div>

                            <div className="space-y-2">
                                <div className="h-4 w-36 rounded-full bg-[#E8F0E9]" />
                                <div className="h-12 rounded-xl bg-[#F5F3EC]" />
                            </div>

                            <div className="h-12 w-full rounded-full bg-[#244638]" />
                        </div>

                        <div className="mt-7 flex justify-center gap-2">
                            <div className="h-4 w-36 rounded-full bg-[#F1E7D9]" />
                            <div className="h-4 w-12 rounded-full bg-[#E8F0E9]" />
                        </div>

                        <div className="mx-auto mt-5 h-3 w-4/5 rounded-full bg-[#F1E7D9]" />
                    </div>
                </section>
            </div>
        </main>
    );
}
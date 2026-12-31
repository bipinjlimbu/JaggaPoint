export default function ContactLoading() {
    return (
        <main className="animate-pulse overflow-hidden bg-[#F5F3EC] text-[#244638]">
            {/* Hero skeleton */}
            <section className="border-b border-[#E3E3D9]">
                <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[1fr_0.9fr]">
                    <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                        <div className="h-3 w-40 rounded bg-[#F1E7D9]" />

                        <div className="mt-9 h-12 w-full max-w-lg rounded bg-[#E8F0E9] sm:h-16" />
                        <div className="mt-3 h-12 w-3/4 max-w-md rounded bg-[#E8F0E9] sm:h-16" />

                        <div className="mt-8 h-3 w-full max-w-md rounded bg-[#E3E3D9]" />
                        <div className="mt-3 h-3 w-4/5 max-w-sm rounded bg-[#E3E3D9]" />

                        <div className="mt-12 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-xl bg-[#E8F0E9]" />
                            <div className="flex-1">
                                <div className="h-3 w-40 rounded bg-[#E8F0E9]" />
                                <div className="mt-3 h-3 w-52 rounded bg-[#E3E3D9]" />
                            </div>
                        </div>
                    </div>

                    <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#193629] px-8 py-10 sm:px-12 lg:min-h-[620px] lg:px-16 lg:py-16">
                        <div className="flex items-center gap-3">
                            <div className="h-11 w-11 rounded-xl bg-white/10" />
                            <div>
                                <div className="h-3 w-28 rounded bg-white/20" />
                                <div className="mt-2 h-2.5 w-40 rounded bg-white/10" />
                            </div>
                        </div>

                        <div>
                            <div className="h-3 w-40 rounded bg-[#CBA477]/40" />
                            <div className="mt-6 h-8 w-full max-w-lg rounded bg-white/15 sm:h-10" />
                            <div className="mt-3 h-8 w-4/5 max-w-md rounded bg-white/15 sm:h-10" />
                            <div className="mt-8 h-px w-16 bg-white/20" />
                            <div className="mt-5 h-3 w-32 rounded bg-white/15" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact section skeleton */}
            <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                    <aside>
                        <div className="h-3 w-28 rounded bg-[#F1E7D9]" />
                        <div className="mt-6 h-9 w-full max-w-xs rounded bg-[#E8F0E9]" />

                        <div className="mt-6 h-3 w-full max-w-sm rounded bg-[#E3E3D9]" />
                        <div className="mt-3 h-3 w-4/5 max-w-sm rounded bg-[#E3E3D9]" />

                        <div className="mt-12 space-y-8">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="flex gap-4">
                                    <div className="h-11 w-11 shrink-0 rounded-xl bg-[#E8F0E9]" />
                                    <div className="flex-1 pt-1">
                                        <div className="h-3 w-20 rounded bg-[#E3E3D9]" />
                                        <div className="mt-3 h-3 w-40 rounded bg-[#E8F0E9]" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-14 border-l-2 border-[#CBA477] pl-5">
                            <div className="h-3 w-36 rounded bg-[#E8F0E9]" />
                            <div className="mt-4 h-3 w-44 rounded bg-[#F1E7D9]" />
                        </div>
                    </aside>

                    <div className="rounded-2xl border border-[#E3E3D9] bg-white p-6 sm:p-10 lg:p-12">
                        <div className="mb-9">
                            <div className="h-3 w-28 rounded bg-[#F1E7D9]" />
                            <div className="mt-5 h-8 w-3/4 rounded bg-[#E8F0E9]" />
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

                        <div className="mt-8">
                            <div className="mb-3 h-3 w-32 rounded bg-[#E3E3D9]" />
                            <div className="h-28 rounded-lg bg-[#F5F3EC]" />
                        </div>

                        <div className="mt-6 h-12 w-40 rounded-lg bg-[#E8F0E9]" />
                    </div>
                </div>
            </section>

            {/* FAQ skeleton */}
            <section className="border-t border-[#E3E3D9] bg-[#E8F0E9]/50">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.65fr_1.35fr] lg:px-16 lg:py-24">
                    <div>
                        <div className="h-3 w-32 rounded bg-[#F1E7D9]" />
                        <div className="mt-6 h-9 w-full max-w-xs rounded bg-[#E8F0E9]" />
                        <div className="mt-6 h-3 w-full max-w-sm rounded bg-[#E3E3D9]" />
                    </div>

                    <div className="divide-y divide-[#D5DFD5] border-y border-[#D5DFD5]">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="flex items-center justify-between gap-6 py-7">
                                <div className="flex flex-1 items-center gap-5">
                                    <div className="h-5 w-5 rounded bg-[#F1E7D9]" />
                                    <div className="h-4 w-full max-w-lg rounded bg-[#E8F0E9]" />
                                </div>
                                <div className="h-8 w-8 shrink-0 rounded-full border border-[#CBA477]" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA skeleton */}
            <section className="flex flex-col items-center bg-[#193629] px-6 py-20 text-center">
                <div className="h-12 w-12 rounded-xl bg-white/10" />
                <div className="mt-7 h-3 w-36 rounded bg-[#CBA477]/40" />
                <div className="mt-6 h-8 w-full max-w-xl rounded bg-white/15 sm:h-10" />
                <div className="mt-3 h-8 w-4/5 max-w-lg rounded bg-white/15 sm:h-10" />
                <div className="mt-6 h-3 w-full max-w-md rounded bg-white/10" />
                <div className="mt-9 h-12 w-40 rounded-lg bg-[#CBA477]/50" />
            </section>
        </main>
    );
}

export default function ContactLoading() {
    return (
        <main className="animate-pulse min-h-screen overflow-hidden bg-[#F5F3EC] text-[#193629]">
            {/* Hero Section */}
            <section className="relative border-b border-[#E3E3D9]">
                <div className="pointer-events-none absolute -right-40 -top-32 h-[540px] w-[540px] rounded-full border border-[#DCDDD1]" />
                <div className="pointer-events-none absolute -right-20 -top-12 h-[360px] w-[360px] rounded-full border border-[#DCDDD1]" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-12 lg:py-32">
                    <div>
                        <div className="h-3 w-40 bg-[#F1E7D9]" />

                        <div className="mt-9 h-12 w-full max-w-lg bg-[#E8F0E9] sm:h-16" />
                        <div className="mt-3 h-12 w-3/4 max-w-md bg-[#E8F0E9] sm:h-16" />

                        <div className="mt-8 h-3 w-full max-w-md bg-[#E3E3D9]" />
                        <div className="mt-3 h-3 w-4/5 max-w-sm bg-[#E3E3D9]" />

                        <div className="mt-10 flex flex-wrap gap-4">
                            <div className="h-14 w-40 bg-[#244638]/15" />
                            <div className="h-14 w-40 border border-[#DCDDD1] bg-white" />
                        </div>
                    </div>

                    <div className="border border-[#DCDDD1] bg-white p-5 shadow-[0_20px_60px_rgba(25,54,41,0.06)] sm:p-8">
                        <div className="flex items-center justify-between border-b border-[#EAEAE3] pb-5">
                            <div>
                                <div className="h-3 w-28 bg-[#F1E7D9]" />
                                <div className="mt-3 h-5 w-40 bg-[#E8F0E9]" />
                            </div>

                            <div className="h-12 w-12 bg-[#E8F0E9]" />
                        </div>

                        <div className="relative mt-7 flex min-h-[250px] items-center justify-center overflow-hidden bg-[#E8F0E9] p-6 sm:min-h-[290px]">
                            <div className="h-36 w-36 rounded-full border border-[#568568]/30 bg-white/70">
                                <div className="m-auto mt-6 h-24 w-24 rounded-full bg-[#244638]/20" />
                            </div>

                            <div className="absolute bottom-5 left-5 bg-white px-4 py-3">
                                <div className="h-2.5 w-20 bg-[#E3E3D9]" />
                                <div className="mt-2 h-3 w-28 bg-[#E8F0E9]" />
                            </div>

                            <div className="absolute right-5 top-5 h-3 w-3 rounded-full bg-[#B88755]/40" />
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <div className="border-l-2 border-[#B88755] pl-4">
                                <div className="h-3 w-16 bg-[#E8F0E9]" />
                                <div className="mt-2 h-3 w-full bg-[#E3E3D9]" />
                            </div>

                            <div className="border-l-2 border-[#568568] pl-4">
                                <div className="h-3 w-16 bg-[#E8F0E9]" />
                                <div className="mt-2 h-3 w-full bg-[#E3E3D9]" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
                <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
                    <aside>
                        <div className="h-3 w-28 bg-[#F1E7D9]" />
                        <div className="mt-6 h-9 w-full max-w-xs bg-[#E8F0E9]" />

                        <div className="mt-6 h-3 w-full max-w-sm bg-[#E3E3D9]" />
                        <div className="mt-3 h-3 w-4/5 max-w-sm bg-[#E3E3D9]" />

                        <div className="mt-12 space-y-8">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="flex gap-4">
                                    <div className="h-11 w-11 shrink-0 bg-[#E8F0E9]" />
                                    <div className="flex-1 pt-1">
                                        <div className="h-3 w-24 bg-[#E3E3D9]" />
                                        <div className="mt-3 h-3 w-40 bg-[#E8F0E9]" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-14 border-l-2 border-[#B88755] pl-5">
                            <div className="h-3 w-36 bg-[#E8F0E9]" />
                            <div className="mt-4 h-3 w-44 bg-[#F1E7D9]" />
                        </div>
                    </aside>

                    <div className="border border-[#DCDDD1] bg-white p-6 shadow-[0_20px_60px_rgba(25,54,41,0.04)] sm:p-10 lg:p-12">
                        <div className="mb-9">
                            <div className="h-3 w-32 bg-[#F1E7D9]" />
                            <div className="mt-5 h-8 w-3/4 bg-[#E8F0E9]" />
                            <div className="mt-4 h-3 w-full max-w-md bg-[#E3E3D9]" />
                            <div className="mt-2 h-3 w-2/3 bg-[#E3E3D9]" />
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div>
                                <div className="mb-3 h-3 w-20 bg-[#E8F0E9]" />
                                <div className="h-12 bg-[#F5F3EC]" />
                            </div>

                            <div>
                                <div className="mb-3 h-3 w-24 bg-[#E8F0E9]" />
                                <div className="h-12 bg-[#F5F3EC]" />
                            </div>
                        </div>

                        <div className="mt-7 border-t border-[#E3E3D9] pt-6">
                            <div className="flex items-start gap-3">
                                <div className="h-10 w-10 shrink-0 bg-[#E8F0E9]" />

                                <div className="flex-1">
                                    <div className="h-4 w-48 bg-[#E8F0E9]" />
                                    <div className="mt-3 h-3 w-full max-w-sm bg-[#E3E3D9]" />
                                    <div className="mt-2 h-3 w-2/3 bg-[#E3E3D9]" />
                                </div>
                            </div>

                            <div className="mt-6 h-12 w-56 bg-[#E8F0E9]" />
                        </div>

                        <div className="mt-8">
                            <div className="mb-3 h-3 w-32 bg-[#E3E3D9]" />
                            <div className="h-28 bg-[#F5F3EC]" />
                        </div>

                        <div className="mt-6 h-12 w-40 bg-[#E8F0E9]" />
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="border-y border-[#E3E3D9] bg-[#E8F0E9]/55">
                <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-12">
                    <div>
                        <div className="h-3 w-32 bg-[#F1E7D9]" />
                        <div className="mt-6 h-9 w-full max-w-xs bg-[#E8F0E9]" />
                        <div className="mt-6 h-3 w-full max-w-sm bg-[#E3E3D9]" />
                    </div>

                    <div className="divide-y divide-[#DCDDD1] border-y border-[#DCDDD1]">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="flex items-center justify-between gap-6 py-7"
                            >
                                <div className="flex flex-1 items-center gap-5">
                                    <div className="h-5 w-5 bg-[#F1E7D9]" />
                                    <div className="h-4 w-full max-w-lg bg-[#E8F0E9]" />
                                </div>

                                <div className="h-8 w-8 shrink-0 rounded-full border border-[#CBA477]" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-[#193629]">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:px-12">
                    <div>
                        <div className="h-3 w-36 bg-[#CBA477]/40" />
                        <div className="mt-6 h-9 w-full max-w-2xl bg-white/15 sm:h-12" />
                        <div className="mt-3 h-9 w-4/5 max-w-xl bg-white/15 sm:h-12" />
                        <div className="mt-6 h-3 w-full max-w-xl bg-white/10" />
                    </div>

                    <div className="h-14 w-44 bg-[#CBA477]/50" />
                </div>
            </section>
        </main>
    );
}
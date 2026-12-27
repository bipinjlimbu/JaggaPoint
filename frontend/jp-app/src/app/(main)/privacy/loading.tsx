export default function PrivacyLoading() {
    return (
        <main className="min-h-screen animate-pulse bg-[#F5F3EC]">
            {/* Hero */}
            <section className="border-b border-[#E3E3D9]">
                <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-16 lg:py-28">
                    <div>
                        <div className="mb-8 h-3 w-32 rounded-full bg-[#E3E3D9]" />
                        <div className="h-14 max-w-xl rounded-xl bg-[#E3E3D9]" />
                        <div className="mt-4 h-14 max-w-sm rounded-xl bg-[#E3E3D9]" />
                        <div className="mt-8 h-4 max-w-lg rounded-full bg-[#E3E3D9]" />
                        <div className="mt-3 h-4 max-w-md rounded-full bg-[#E3E3D9]" />

                        <div className="mt-10 flex flex-wrap gap-4">
                            <div className="h-14 w-44 rounded-full bg-[#D9E4D9]" />
                            <div className="h-14 w-36 rounded-full bg-[#E3E3D9]" />
                        </div>
                    </div>

                    <div className="rounded-[2rem] border border-[#E3E3D9] bg-white p-8 sm:p-10">
                        <div className="h-14 w-14 rounded-2xl bg-[#E8F0E9]" />
                        <div className="mt-10 h-3 w-32 rounded-full bg-[#E3E3D9]" />
                        <div className="mt-5 h-9 max-w-sm rounded-lg bg-[#E3E3D9]" />
                        <div className="mt-4 h-4 w-full rounded-full bg-[#E3E3D9]" />
                        <div className="mt-3 h-4 w-4/5 rounded-full bg-[#E3E3D9]" />

                        <div className="mt-8 border-t border-[#E3E3D9] pt-6">
                            <div className="h-10 w-full rounded-xl bg-[#F1E7D9]" />
                            <div className="mt-4 h-10 w-full rounded-xl bg-[#E8F0E9]" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
                <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
                    <div>
                        <div className="h-3 w-28 rounded-full bg-[#E3E3D9]" />
                        <div className="mt-5 h-9 max-w-xs rounded-lg bg-[#E3E3D9]" />
                    </div>

                    <div>
                        <div className="h-4 w-full rounded-full bg-[#E3E3D9]" />
                        <div className="mt-3 h-4 w-11/12 rounded-full bg-[#E3E3D9]" />
                        <div className="mt-3 h-4 w-4/5 rounded-full bg-[#E3E3D9]" />
                        <div className="mt-7 h-4 w-full rounded-full bg-[#E3E3D9]" />
                        <div className="mt-3 h-4 w-3/4 rounded-full bg-[#E3E3D9]" />
                    </div>
                </div>
            </section>

            {/* Policy sections */}
            <section className="border-y border-[#E3E3D9] bg-white">
                <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
                    <div className="mb-14">
                        <div className="h-3 w-32 rounded-full bg-[#E3E3D9]" />
                        <div className="mt-5 h-9 max-w-lg rounded-lg bg-[#E3E3D9]" />
                        <div className="mt-5 h-4 max-w-xl rounded-full bg-[#E3E3D9]" />
                    </div>

                    <div className="space-y-6">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="grid gap-8 rounded-2xl border border-[#E3E3D9] p-7 sm:p-9 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12"
                            >
                                <div>
                                    <div className="flex justify-between">
                                        <div className="h-12 w-12 rounded-xl bg-[#E8F0E9]" />
                                        <div className="h-4 w-8 rounded-full bg-[#F1E7D9]" />
                                    </div>
                                    <div className="mt-8 h-6 max-w-56 rounded-lg bg-[#E3E3D9]" />
                                </div>

                                <div className="divide-y divide-[#E3E3D9]">
                                    {Array.from({ length: 3 }).map((_, itemIndex) => (
                                        <div key={itemIndex} className="py-5 first:pt-0">
                                            <div className="h-4 w-40 rounded-full bg-[#E8F0E9]" />
                                            <div className="mt-4 h-4 w-full rounded-full bg-[#E3E3D9]" />
                                            <div className="mt-3 h-4 w-4/5 rounded-full bg-[#E3E3D9]" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Responsibility */}
            <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-16">
                <div>
                    <div className="h-3 w-36 rounded-full bg-[#E3E3D9]" />
                    <div className="mt-5 h-9 max-w-sm rounded-lg bg-[#E3E3D9]" />
                    <div className="mt-6 h-4 w-full rounded-full bg-[#E3E3D9]" />
                    <div className="mt-3 h-4 w-4/5 rounded-full bg-[#E3E3D9]" />
                </div>

                <div className="rounded-[2rem] border border-[#E3E3D9] bg-white p-8 sm:p-10">
                    <div className="h-12 w-12 rounded-xl bg-[#F1E7D9]" />
                    <div className="mt-7 h-6 w-52 rounded-lg bg-[#E3E3D9]" />
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="mt-5 h-4 w-full rounded-full bg-[#E3E3D9]" />
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 lg:px-16">
                <div className="rounded-[2rem] bg-[#193629] px-8 py-12 sm:px-12 sm:py-16 lg:px-16">
                    <div className="h-3 w-36 rounded-full bg-white/20" />
                    <div className="mt-6 h-9 max-w-xl rounded-lg bg-white/20" />
                    <div className="mt-4 h-4 max-w-lg rounded-full bg-white/15" />
                    <div className="mt-3 h-4 max-w-sm rounded-full bg-white/15" />
                    <div className="mt-9 h-14 w-44 rounded-full bg-[#CBA477]/50" />
                </div>
            </section>
        </main>
    );
}

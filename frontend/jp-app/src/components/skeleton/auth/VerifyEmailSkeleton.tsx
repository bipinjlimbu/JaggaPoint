export default function VerifyEmailSkeleton() {
    return (
        <main className="relative overflow-hidden bg-[#F5F3EC] px-5 py-14 sm:px-8 sm:py-20">
            <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border border-[#B88755]/15" />
            <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-[#244638]/10" />

            <div className="relative mx-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#E3E3D9] bg-white shadow-[0_24px_80px_rgba(25,54,41,0.08)] lg:grid-cols-[0.9fr_1.1fr]">
                <aside className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#193629] p-8 sm:p-10 lg:min-h-[620px] lg:p-12">
                    <div className="pointer-events-none absolute -right-28 -top-20 h-80 w-80 rounded-full border border-white/10" />

                    <div>
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 animate-pulse rounded-xl bg-white/10" />
                            <div className="h-5 w-32 animate-pulse rounded-md bg-white/15" />
                        </div>

                        <div className="mt-14 space-y-5 lg:mt-24">
                            <div className="h-3 w-36 animate-pulse rounded bg-[#CBA477]/30" />
                            <div className="space-y-3">
                                <div className="h-8 w-full max-w-xs animate-pulse rounded-lg bg-white/15" />
                                <div className="h-8 w-4/5 max-w-xs animate-pulse rounded-lg bg-white/15" />
                            </div>
                            <div className="space-y-2 pt-2">
                                <div className="h-3 w-full max-w-sm animate-pulse rounded bg-white/10" />
                                <div className="h-3 w-5/6 max-w-sm animate-pulse rounded bg-white/10" />
                                <div className="h-3 w-2/3 max-w-sm animate-pulse rounded bg-white/10" />
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 border-t border-white/15 pt-6">
                        <div className="flex items-center gap-3">
                            <div className="h-9 w-9 animate-pulse rounded-full bg-white/10" />
                            <div className="space-y-2">
                                <div className="h-3 w-36 animate-pulse rounded bg-white/15" />
                                <div className="h-2.5 w-44 animate-pulse rounded bg-white/10" />
                            </div>
                        </div>
                    </div>
                </aside>

                <section className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
                    <div className="mx-auto w-full max-w-md">
                        <div className="h-14 w-14 animate-pulse rounded-2xl bg-[#E8F0E9]" />

                        <div className="mt-7 space-y-4">
                            <div className="h-3 w-36 animate-pulse rounded bg-[#B88755]/30" />
                            <div className="h-9 w-64 max-w-full animate-pulse rounded-lg bg-[#E8F0E9]" />
                            <div className="space-y-2 pt-1">
                                <div className="h-3 w-full animate-pulse rounded bg-[#E3E3D9]" />
                                <div className="h-3 w-5/6 animate-pulse rounded bg-[#E3E3D9]" />
                                <div className="h-3 w-2/3 animate-pulse rounded bg-[#E3E3D9]" />
                            </div>
                        </div>

                        <div className="mt-9">
                            <div className="mb-3 h-4 w-32 animate-pulse rounded bg-[#E8F0E9]" />

                            <div className="flex justify-between gap-2 sm:gap-3">
                                {Array.from({ length: 6 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="h-12 min-w-0 flex-1 animate-pulse rounded-xl border border-[#E3E3D9] bg-[#F5F3EC] sm:h-14 sm:max-w-12"
                                    />
                                ))}
                            </div>

                            <div className="mt-8 h-12 w-full animate-pulse rounded-full bg-[#244638]/15" />
                        </div>

                        <div className="mt-7 rounded-2xl border border-[#E3E3D9] bg-[#F5F3EC]/70 px-4 py-5">
                            <div className="mx-auto h-3 w-64 max-w-full animate-pulse rounded bg-[#E3E3D9]" />
                        </div>

                        <div className="mt-8 border-t border-[#E3E3D9] pt-6">
                            <div className="h-3 w-28 animate-pulse rounded bg-[#E8F0E9]" />
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
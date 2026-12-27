export default function AboutLoading() {
    return (
        <main className="min-h-screen overflow-hidden bg-[#F5F3EC]">
            {/* Hero skeleton */}
            <section className="border-b border-[#E3E3D9]">
                <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-12 lg:py-32">
                    <div>
                        <div className="h-3 w-36 animate-pulse bg-[#B88755]/25" />

                        <div className="mt-8 space-y-3">
                            <div className="h-12 w-full max-w-md animate-pulse bg-[#E3E3D9]" />
                            <div className="h-12 w-4/5 max-w-md animate-pulse bg-[#E3E3D9]" />
                        </div>

                        <div className="mt-8 space-y-3">
                            <div className="h-3 w-full max-w-lg animate-pulse bg-[#E3E3D9]" />
                            <div className="h-3 w-5/6 max-w-lg animate-pulse bg-[#E3E3D9]" />
                            <div className="h-3 w-4/6 max-w-lg animate-pulse bg-[#E3E3D9]" />
                        </div>

                        <div className="mt-10 flex gap-4">
                            <div className="h-14 w-40 animate-pulse bg-[#244638]/15" />
                            <div className="h-14 w-36 animate-pulse border border-[#E3E3D9] bg-white" />
                        </div>
                    </div>

                    <div className="border border-[#E3E3D9] bg-white p-5 sm:p-8">
                        <div className="flex items-center justify-between border-b border-[#EAEAE3] pb-5">
                            <div className="space-y-3">
                                <div className="h-3 w-24 animate-pulse bg-[#B88755]/20" />
                                <div className="h-6 w-48 animate-pulse bg-[#E3E3D9]" />
                            </div>

                            <div className="h-12 w-12 animate-pulse bg-[#E8F0E9]" />
                        </div>

                        <div className="mt-7 flex min-h-[250px] items-center justify-center bg-[#E8F0E9] sm:min-h-[290px]">
                            <div className="flex h-36 w-36 animate-pulse items-center justify-center rounded-full border border-[#568568]/20">
                                <div className="h-24 w-24 rounded-full bg-[#244638]/10" />
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <div className="space-y-3 border-l-2 border-[#B88755]/30 pl-4">
                                <div className="h-4 w-20 animate-pulse bg-[#E3E3D9]" />
                                <div className="h-3 w-full animate-pulse bg-[#E3E3D9]" />
                            </div>

                            <div className="space-y-3 border-l-2 border-[#568568]/30 pl-4">
                                <div className="h-4 w-20 animate-pulse bg-[#E3E3D9]" />
                                <div className="h-3 w-full animate-pulse bg-[#E3E3D9]" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Introduction skeleton */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
                <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
                    <div className="space-y-5">
                        <div className="h-3 w-28 animate-pulse bg-[#B88755]/25" />
                        <div className="h-9 w-full max-w-sm animate-pulse bg-[#E3E3D9]" />
                        <div className="h-9 w-4/5 max-w-sm animate-pulse bg-[#E3E3D9]" />
                    </div>

                    <div className="space-y-4">
                        {Array.from({ length: 7 }).map((_, index) => (
                            <div
                                key={index}
                                className={`h-3 animate-pulse bg-[#E3E3D9] ${index % 3 === 2 ? "w-4/6" : "w-full"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission and vision skeleton */}
            <section className="border-y border-[#E3E3D9] bg-[#E8F0E9]/55">
                <div className="mx-auto grid max-w-7xl gap-0 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
                    {Array.from({ length: 2 }).map((_, index) => (
                        <div
                            key={index}
                            className={`py-16 lg:py-24 ${index === 0
                                ? "lg:border-r lg:border-[#DCDDD1] lg:pr-16"
                                : "border-t border-[#DCDDD1] lg:border-t-0 lg:pl-16"
                                }`}
                        >
                            <div className="h-12 w-12 animate-pulse bg-white" />

                            <div className="mt-8 h-3 w-28 animate-pulse bg-[#B88755]/20" />

                            <div className="mt-5 h-9 w-full max-w-sm animate-pulse bg-[#E3E3D9]" />
                            <div className="mt-3 h-9 w-4/5 max-w-sm animate-pulse bg-[#E3E3D9]" />

                            <div className="mt-7 space-y-3">
                                <div className="h-3 w-full max-w-lg animate-pulse bg-[#E3E3D9]" />
                                <div className="h-3 w-5/6 max-w-lg animate-pulse bg-[#E3E3D9]" />
                                <div className="h-3 w-4/6 max-w-lg animate-pulse bg-[#E3E3D9]" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* How it works skeleton */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
                <div className="h-3 w-28 animate-pulse bg-[#B88755]/25" />
                <div className="mt-5 h-10 w-full max-w-xl animate-pulse bg-[#E3E3D9]" />
                <div className="mt-6 h-3 w-full max-w-lg animate-pulse bg-[#E3E3D9]" />

                <div className="mt-14 grid gap-0 border-y border-[#DCDDD1] md:grid-cols-3 md:divide-x md:divide-[#DCDDD1]">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <div
                            key={index}
                            className="py-9 md:px-8 md:py-10"
                        >
                            <div className="h-3 w-8 animate-pulse bg-[#B88755]/25" />
                            <div className="mt-6 h-6 w-40 animate-pulse bg-[#E3E3D9]" />

                            <div className="mt-5 space-y-3">
                                <div className="h-3 w-full animate-pulse bg-[#E3E3D9]" />
                                <div className="h-3 w-5/6 animate-pulse bg-[#E3E3D9]" />
                                <div className="h-3 w-4/6 animate-pulse bg-[#E3E3D9]" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Values skeleton */}
            <section className="border-t border-[#E3E3D9] bg-white">
                <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-12">
                    <div>
                        <div className="h-3 w-32 animate-pulse bg-[#B88755]/25" />
                        <div className="mt-5 h-10 w-full max-w-sm animate-pulse bg-[#E3E3D9]" />
                        <div className="mt-3 h-10 w-4/5 max-w-sm animate-pulse bg-[#E3E3D9]" />
                        <div className="mt-7 h-3 w-full max-w-sm animate-pulse bg-[#E3E3D9]" />
                        <div className="mt-3 h-3 w-4/5 max-w-sm animate-pulse bg-[#E3E3D9]" />
                    </div>

                    <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <div
                                key={index}
                                className="border-t border-[#E3E3D9] pt-6"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="h-3 w-7 animate-pulse bg-[#B88755]/25" />
                                    <div className="h-6 w-6 animate-pulse bg-[#E8F0E9]" />
                                </div>

                                <div className="mt-6 h-6 w-32 animate-pulse bg-[#E3E3D9]" />

                                <div className="mt-4 space-y-3">
                                    <div className="h-3 w-full animate-pulse bg-[#E3E3D9]" />
                                    <div className="h-3 w-5/6 animate-pulse bg-[#E3E3D9]" />
                                    <div className="h-3 w-4/6 animate-pulse bg-[#E3E3D9]" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA skeleton */}
            <section className="bg-[#193629]">
                <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:justify-between lg:px-12">
                    <div className="w-full max-w-2xl">
                        <div className="h-3 w-28 animate-pulse bg-white/20" />
                        <div className="mt-6 h-10 w-full max-w-xl animate-pulse bg-white/15" />
                        <div className="mt-3 h-10 w-4/5 max-w-xl animate-pulse bg-white/15" />
                        <div className="mt-6 h-3 w-full max-w-lg animate-pulse bg-white/15" />
                    </div>

                    <div className="h-14 w-40 animate-pulse bg-[#CBA477]/30" />
                </div>
            </section>
        </main>
    );
}

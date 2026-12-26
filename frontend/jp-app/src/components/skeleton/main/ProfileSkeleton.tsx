export default function ProfileSkeleton() {
    return (
        <main className="min-h-screen animate-pulse bg-[#F5F3EC] px-5 py-10 sm:px-8 sm:py-14">
            <div className="mx-auto max-w-6xl">
                <div className="mb-9">
                    <div className="h-4 w-28 rounded bg-[#E3E3D9]" />
                    <div className="mt-3 h-10 w-52 rounded-lg bg-[#E3E3D9]" />
                    <div className="mt-3 h-4 w-full max-w-md rounded bg-[#E3E3D9]" />
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
                    <aside className="rounded-3xl border border-[#E3E3D9] bg-white p-6 sm:p-7">
                        <div className="flex flex-col items-center">
                            <div className="h-28 w-28 rounded-full bg-[#E8F0E9]" />
                            <div className="mt-5 h-6 w-36 rounded bg-[#E3E3D9]" />
                            <div className="mt-2 h-4 w-24 rounded bg-[#E3E3D9]" />
                            <div className="mt-4 h-7 w-32 rounded-full bg-[#E8F0E9]" />
                        </div>

                        <div className="my-7 border-t border-[#E3E3D9]" />

                        <div className="space-y-3">
                            <div className="h-12 w-full rounded-full bg-[#E8F0E9]" />
                            <div className="h-12 w-full rounded-full bg-[#F1E7D9]" />
                            <div className="h-12 w-full rounded-full bg-[#F5F3EC]" />
                        </div>
                    </aside>

                    <div className="min-w-0 space-y-6">
                        <section className="rounded-3xl border border-[#E3E3D9] bg-white p-5 sm:p-7">
                            <div className="h-3 w-32 rounded bg-[#E3E3D9]" />
                            <div className="mt-3 h-7 w-48 rounded bg-[#E3E3D9]" />
                            <div className="mt-3 h-4 w-full max-w-sm rounded bg-[#E3E3D9]" />

                            <div className="mt-7 grid gap-4 sm:grid-cols-2">
                                {Array.from({ length: 4 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-4 rounded-2xl border border-[#E3E3D9] p-4 sm:p-5"
                                    >
                                        <div className="h-11 w-11 shrink-0 rounded-xl bg-[#E8F0E9]" />
                                        <div className="min-w-0 flex-1">
                                            <div className="h-3 w-20 rounded bg-[#E3E3D9]" />
                                            <div className="mt-2 h-4 w-32 max-w-full rounded bg-[#E3E3D9]" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="rounded-3xl border border-[#E3E3D9] bg-white p-5 sm:p-7">
                            <div className="flex items-start gap-4">
                                <div className="h-11 w-11 shrink-0 rounded-xl bg-[#E8F0E9]" />
                                <div className="flex-1">
                                    <div className="h-4 w-32 rounded bg-[#E3E3D9]" />
                                    <div className="mt-3 h-3 w-full rounded bg-[#E3E3D9]" />
                                    <div className="mt-2 h-3 w-4/5 rounded bg-[#E3E3D9]" />
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    );
}
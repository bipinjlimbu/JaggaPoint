import Link from "next/link";
import { ArrowLeft, Home, MapPin } from "lucide-react";

export default function NotFound() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-[#F5F3EC] px-4 py-12">
            <div className="w-full max-w-xl text-center">
                <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E8F0E9]">
                    <MapPin className="h-10 w-10 text-[#244638]" />
                </div>

                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#B88755]">
                    Error 404
                </p>

                <h1 className="mb-4 text-4xl font-bold tracking-tight text-[#244638] sm:text-5xl">
                    Page Not Found
                </h1>

                <p className="mx-auto mb-8 max-w-md text-base leading-relaxed text-[#78847C]">
                    Sorry, we couldn't find the page you're looking for.
                    It may have been moved, deleted, or the link might be incorrect.
                </p>

                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#244638] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#193629]"
                    >
                        <Home size={18} />
                        Back to Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E3E3D9] bg-white px-6 py-3 text-sm font-semibold text-[#34443B] transition-colors hover:bg-[#F1E7D9]"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </div>

                <div className="mt-12 border-t border-[#E3E3D9] pt-6">
                    <p className="text-sm text-[#78847C]">
                        Looking for land?
                        <Link
                            href="/properties"
                            className="ml-1 font-semibold text-[#94683D] hover:underline"
                        >
                            Explore listings
                        </Link>
                    </p>

                    <p className="mt-4 text-xs font-medium tracking-wide text-[#244638]">
                        JaggaPoint
                    </p>
                </div>
            </div>
        </main>
    );
}

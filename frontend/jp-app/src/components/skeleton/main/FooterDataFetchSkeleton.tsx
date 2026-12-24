export default function FooterDataFetchSkeleton() {
    return (
        <div className="mt-5 animate-pulse">
            <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-white/15" />

                <div className="flex-1 space-y-2">
                    <div className="h-3 w-20 rounded bg-white/15" />
                    <div className="h-3 w-32 rounded bg-white/15" />
                </div>
            </div>

            <div className="mt-6 space-y-4">
                <div className="h-3 w-24 rounded bg-white/15" />
                <div className="h-3 w-28 rounded bg-white/15" />
                <div className="h-3 w-20 rounded bg-white/15" />
            </div>
        </div>
    );
}
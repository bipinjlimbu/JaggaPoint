interface NavbarDataFetchSkeletonProps {
    mobile?: boolean;
}

export default function NavbarDataFetchSkeleton({
    mobile = false,
}: NavbarDataFetchSkeletonProps) {
    if (mobile) {
        return (
            <div className="mt-3 animate-pulse rounded-xl border border-[#E3E3D9] bg-white p-3">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 rounded-full bg-[#E8F0E9]" />

                    <div className="flex-1 space-y-2">
                        <div className="h-3 w-20 rounded-full bg-[#E3E3D9]" />
                        <div className="h-3 w-32 rounded-full bg-[#E3E3D9]" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex animate-pulse items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[#E8F0E9]" />

            <div className="h-11 w-24 rounded-full border border-[#E3E3D9] bg-[#E8F0E9]/60" />

            <div className="h-11 w-24 rounded-full bg-[#E8F0E9]" />
        </div>
    );
}

"use client";

import { ArrowLeft } from "lucide-react";

export default function GoBackButton() {
    return (
        <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E3E3D9] bg-white px-6 py-3 text-sm font-semibold text-[#34443B] transition-colors hover:bg-[#F1E7D9]"
        >
            <ArrowLeft size={18} />
            Go Back
        </button>
    );
}

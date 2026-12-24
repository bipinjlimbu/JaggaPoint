"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { logoutUser } from "@/services/authService";
import ConfirmationModal from "@/components/common/ConfirmationModal";

interface LogoutButtonProps {
    className?: string;
    onLoggedOut?: () => void;
}

export default function LogoutButton({
    className = "",
    onLoggedOut,
}: LogoutButtonProps) {
    const [loading, setLoading] = useState(false);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    async function handleLogout() {
        if (loading) {
            return;
        }

        setLoading(true);

        try {
            await logoutUser();

            localStorage.removeItem("user");
            window.dispatchEvent(new Event("auth-change"));
            onLoggedOut?.();
            window.location.assign("/");
        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Unable to log out. Please try again.";

            window.alert(message);
        } finally {
            setLoading(false);
            setIsConfirmOpen(false);
        }
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setIsConfirmOpen(true)}
                disabled={loading}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#94683D] transition-colors hover:bg-[#F1E7D9] hover:text-[#244638] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
            >
                <LogOut size={17} />
                {loading ? "Logging out..." : "Log out"}
            </button>

            <ConfirmationModal
                isOpen={isConfirmOpen}
                title="Log out of JaggaPoint?"
                description="Are you sure you want to log out of your account?"
                confirmText="Log out"
                isDeleting={loading}
                buttonColor="bg-[#244638]"
                buttonHoverColor="hover:bg-[#193629]"
                iconBackgroundColor="bg-[#E8F0E9]"
                iconColor="text-[#244638]"
                onConfirm={() => void handleLogout()}
                onCancel={() => {
                    if (!loading) {
                        setIsConfirmOpen(false);
                    }
                }}
            />
        </>
    );
}
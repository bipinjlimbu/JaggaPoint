"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowUpRight,
    BadgeCheck,
    CircleUserRound,
    LayoutDashboard,
    Mail,
    MapPin,
    Phone,
    RefreshCw,
    ShieldAlert,
    ShieldCheck,
    Trash2,
    Pencil,
} from "lucide-react";

import type { ProfileUser } from "@/types/profile";

import {
    deleteProfile,
    getProfile,
    requestEmailVerification,
} from "@/services/profileService";

import ProfileSkeleton from "@/components/skeleton/main/ProfileSkeleton";
import ProfileForm from "@/components/form/ProfileForm";
import { useToast } from "@/components/toast/ToastProvider";
import { getAuthStatus, setAuthStatus } from "@/lib/authStatus";
import ConfirmationModal from "@/components/common/ConfirmationModal";

function getErrorMessage(error: unknown): string {
    if (typeof error === "object" && error !== null) {
        const response = error as Record<string, unknown>;

        if (typeof response.message === "string") return response.message;
        if (typeof response.detail === "string") return response.detail;
        if (typeof response.error === "string") return response.error;
        if (typeof response.email === "string") return response.email;
    }

    return "Something went wrong. Please try again.";
}

type ProfileFieldProps = {
    label: string;
    value?: string | null;
    icon: React.ReactNode;
};

function ProfileField({ label, value, icon }: ProfileFieldProps) {
    return (
        <div className="flex items-start gap-4 border-b border-[#E3E3D9] py-5 last:border-b-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F0E9] text-[#355D49]">
                {icon}
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#78847C]">
                    {label}
                </p>

                <p className="mt-1.5 break-words text-sm font-semibold text-[#193629]">
                    {value?.trim() || "Not provided"}
                </p>
            </div>
        </div>
    );
}

export default function ProfilePage() {
    const router = useRouter();
    const { showToast } = useToast();

    const [user, setUser] = useState<ProfileUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthChecked, setIsAuthChecked] = useState(false);
    const [profileError, setProfileError] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isSendingOtp, setIsSendingOtp] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);

    const redirectingRef = useRef(false);

    const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "");

    useEffect(() => {
        const checkAuthStatus = () => {
            if (!getAuthStatus()) {
                if (!redirectingRef.current) {
                    redirectingRef.current = true;

                    showToast(
                        "You must be logged in to access your profile.",
                        "error"
                    );

                    router.replace("/login");
                }

                return;
            }

            redirectingRef.current = false;
            setIsAuthChecked(true);
        };

        checkAuthStatus();

        window.addEventListener("auth-change", checkAuthStatus);

        return () => {
            window.removeEventListener("auth-change", checkAuthStatus);
        };
    }, [router, showToast]);

    const loadProfile = useCallback(async () => {
        setIsLoading(true);
        setProfileError(false);

        try {
            const response = await getProfile();
            setUser(response.user);
        } catch (error: unknown) {
            setProfileError(true);
            showToast(getErrorMessage(error), "error");
        } finally {
            setIsLoading(false);
        }
    }, [showToast]);

    useEffect(() => {
        if (!isAuthChecked) return;

        void loadProfile();
    }, [isAuthChecked, loadProfile]);

    async function handleRequestEmailVerification() {
        if (isSendingOtp || user?.is_verified) return;

        setIsSendingOtp(true);

        try {
            await requestEmailVerification();

            showToast("Verification code sent successfully.", "success");
            router.push("/profile/verify-email");
        } catch (error: unknown) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setIsSendingOtp(false);
        }
    }

    async function handleDeleteProfile() {
        if (isDeleting) return;

        setIsDeleting(true);

        try {
            await deleteProfile();

            setUser(null);
            setIsDeleteOpen(false);
            setAuthStatus(false);

            showToast("Your account has been deleted successfully.", "success");

            router.replace("/");
            router.refresh();
        } catch (error: unknown) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setIsDeleting(false);
        }
    }

    function handleProfileUpdated(updatedUser: ProfileUser) {
        setUser(updatedUser);
        setIsEditOpen(false);

        showToast("Your profile has been updated successfully.", "success");
    }

    if (!isAuthChecked || isLoading || redirectingRef.current) {
        return <ProfileSkeleton />;
    }

    if (profileError) {
        return (
            <main className="flex min-h-[75vh] items-center justify-center bg-[#F5F3EC] px-5 py-16">
                <div className="w-full max-w-lg border border-[#E3E3D9] bg-white p-8 text-center sm:p-12">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#F1E7D9] text-[#94683D]">
                        <CircleUserRound size={27} />
                    </div>

                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#B88755]">
                        Account workspace
                    </p>

                    <h1 className="mt-3 text-2xl font-semibold text-[#193629]">
                        We couldn't load your profile
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-[#78847C]">
                        Something interrupted the request for your account
                        information. Please try again.
                    </p>

                    <button
                        type="button"
                        onClick={() => void loadProfile()}
                        className="mt-7 inline-flex items-center gap-2 bg-[#244638] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#193629]"
                    >
                        <RefreshCw size={16} />
                        Retry
                    </button>
                </div>
            </main>
        );
    }

    if (!user) {
        return (
            <main className="flex min-h-[75vh] items-center justify-center bg-[#F5F3EC] px-5 py-16">
                <div className="w-full max-w-lg border border-[#E3E3D9] bg-white p-8 text-center sm:p-12">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#E8F0E9] text-[#355D49]">
                        <CircleUserRound size={27} />
                    </div>

                    <h1 className="mt-6 text-2xl font-semibold text-[#193629]">
                        Your account starts here
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-[#78847C]">
                        Sign in to access your JaggaPoint profile and account
                        information.
                    </p>

                    <Link
                        href="/login"
                        className="mt-7 inline-flex items-center gap-2 bg-[#244638] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#193629]"
                    >
                        Sign in
                        <ArrowUpRight size={16} />
                    </Link>
                </div>
            </main>
        );
    }

    const username = user.username;

    const fullName = [user.first_name, user.last_name]
        .filter((name) => name?.trim())
        .join(" ");

    const profilePicture =
        typeof user.profile_picture === "string"
            ? user.profile_picture.startsWith("http")
                ? user.profile_picture
                : `${API_URL ?? ""}${user.profile_picture}`
            : null;

    const isAdmin = Boolean(user.is_superuser);

    const dashboardLink = isAdmin
        ? "/dashboard/admin"
        : "/dashboard/user";

    return (
        <>
            <main className="min-h-screen bg-[#F5F3EC]">
                <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
                    <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#DCDDD2] pb-7 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B88755]">
                                JaggaPoint / Account
                            </p>

                            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#193629] sm:text-4xl">
                                Your account
                            </h1>

                            <p className="mt-2 text-sm text-[#78847C]">
                                Your personal details and account preferences.
                            </p>
                        </div>

                        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#78847C]">
                            Account overview
                        </p>
                    </div>

                    <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.5fr]">
                        <section className="overflow-hidden bg-[#193629] text-white">
                            <div className="relative px-6 pb-8 pt-8 sm:px-8 sm:pt-10">
                                <div className="absolute right-0 top-0 h-44 w-44 translate-x-1/3 -translate-y-1/3 rounded-full border border-white/10" />
                                <div className="absolute right-7 top-7 h-28 w-28 rounded-full border border-white/10" />

                                <div className="relative">
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CBA477]">
                                        Profile identity
                                    </p>

                                    <div className="mt-8 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-white/15 bg-[#355D49] text-3xl font-semibold text-[#F1E7D9]">
                                        {profilePicture ? (
                                            <img
                                                src={profilePicture}
                                                alt={`${fullName || username}'s profile`}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            (fullName || username).charAt(0).toUpperCase() || "U"
                                        )}
                                    </div>

                                    <h2 className="mt-6 break-words text-2xl font-semibold tracking-tight">
                                        {fullName || "Name not provided"}
                                    </h2>

                                    <p className="mt-1 text-sm text-white/60">
                                        @{username}
                                    </p>

                                    <div className="mt-6 flex flex-wrap gap-2">
                                        <span
                                            className={`inline-flex items-center gap-2 border px-3 py-2 text-xs font-medium ${user.is_verified
                                                ? "border-white/15 bg-white/10 text-white/90"
                                                : "border-[#CBA477]/40 bg-[#CBA477]/15 text-[#E6C69D]"
                                                }`}
                                        >
                                            {user.is_verified ? (
                                                <BadgeCheck size={14} className="text-[#CBA477]" />
                                            ) : (
                                                <ShieldAlert size={14} className="text-[#CBA477]" />
                                            )}

                                            {user.is_verified
                                                ? "Email verified"
                                                : "Email unverified"}
                                        </span>

                                        {isAdmin && (
                                            <span className="border border-[#CBA477]/40 bg-[#CBA477]/15 px-3 py-2 text-xs font-medium text-[#E6C69D]">
                                                Administrator
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-white/10 px-6 py-6 sm:px-8">
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
                                    Account destination
                                </p>

                                {user.is_verified ? (
                                    <Link
                                        href={dashboardLink}
                                        className="mt-4 flex items-center justify-between gap-3 bg-[#CBA477] px-5 py-4 text-sm font-semibold text-[#193629] transition hover:bg-[#D9B88E]"
                                    >
                                        <span className="flex items-center gap-3">
                                            <LayoutDashboard size={18} />
                                            {isAdmin
                                                ? "Admin dashboard"
                                                : "User dashboard"}
                                        </span>

                                        <ArrowUpRight size={18} />
                                    </Link>
                                ) : (
                                    <div
                                        aria-disabled="true"
                                        className="mt-4 cursor-not-allowed bg-white/10 px-5 py-4 opacity-60"
                                    >
                                        <div className="flex items-center gap-3 text-sm font-semibold text-white/70">
                                            <LayoutDashboard size={18} />
                                            Dashboard locked
                                        </div>

                                        <p className="mt-2 text-xs leading-5 text-white/50">
                                            Verify your email address to access
                                            your dashboard.
                                        </p>
                                    </div>
                                )}

                                <p className="mt-4 text-xs leading-5 text-white/50">
                                    {user.is_verified
                                        ? "Access your JaggaPoint workspace and manage your account activity."
                                        : "Dashboard access becomes available after email verification."}
                                </p>
                            </div>
                        </section>

                        <div className="min-w-0">
                            <section className="border-b border-[#DCDDD2] pb-5">
                                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B88755]">
                                            01 / Personal information
                                        </p>

                                        <h2 className="mt-2 text-xl font-semibold text-[#193629] sm:text-2xl">
                                            Account details
                                        </h2>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setIsEditOpen(true)}
                                        className="inline-flex items-center justify-center gap-2 self-start border border-[#244638] px-5 py-3 text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9] sm:self-auto"
                                    >
                                        <Pencil size={16} />
                                        Edit profile
                                    </button>
                                </div>

                                <div className="mt-5 grid gap-x-10 sm:grid-cols-2">
                                    <ProfileField
                                        label="Username"
                                        value={user.username}
                                        icon={<CircleUserRound size={18} />}
                                    />

                                    <ProfileField
                                        label="Email address"
                                        value={user.email}
                                        icon={<Mail size={18} />}
                                    />

                                    <ProfileField
                                        label="Phone number"
                                        value={user.phone}
                                        icon={<Phone size={18} />}
                                    />

                                    <ProfileField
                                        label="Account type"
                                        value={isAdmin ? "Administrator" : "User"}
                                        icon={<ShieldCheck size={18} />}
                                    />
                                </div>
                            </section>

                            <section className="border-b border-[#DCDDD2] py-7">
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B88755]">
                                    02 / Security
                                </p>

                                <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#E8F0E9] text-[#355D49]">
                                            <ShieldCheck size={20} />
                                        </div>

                                        <div>
                                            <h3 className="text-base font-semibold text-[#193629]">
                                                Email verification
                                            </h3>

                                            <p className="mt-1 max-w-lg text-sm leading-6 text-[#78847C]">
                                                {user.is_verified
                                                    ? "Your email address has been successfully verified."
                                                    : "Verify your email address to help secure your account."}
                                            </p>
                                        </div>
                                    </div>

                                    {user.is_verified ? (
                                        <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#355D49]">
                                            <BadgeCheck size={17} />
                                            Verified
                                        </span>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handleRequestEmailVerification}
                                            disabled={isSendingOtp}
                                            className="inline-flex shrink-0 items-center justify-center gap-2 border border-[#B88755] px-5 py-3 text-sm font-semibold text-[#94683D] transition hover:bg-[#F1E7D9] disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {isSendingOtp
                                                ? "Sending code..."
                                                : "Verify email"}
                                            <ArrowUpRight size={16} />
                                        </button>
                                    )}
                                </div>
                            </section>

                            <section className="pt-7">
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B88755]">
                                    03 / Account management
                                </p>

                                <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                                    <div>
                                        <h3 className="text-base font-semibold text-[#193629]">
                                            Delete account
                                        </h3>

                                        <p className="mt-1 max-w-lg text-sm leading-6 text-[#78847C]">
                                            Permanently remove your JaggaPoint
                                            account and associated access.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setIsDeleteOpen(true)}
                                        disabled={isDeleting}
                                        className="inline-flex shrink-0 items-center justify-center gap-2 border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <Trash2 size={16} />
                                        Delete account
                                    </button>
                                </div>
                            </section>
                        </div>
                    </div>

                    <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#DCDDD2] pt-5 sm:flex-row sm:items-center">
                        <p className="text-xs text-[#78847C]">
                            Your JaggaPoint account, all in one place.
                        </p>

                        <div className="flex items-center gap-2 text-xs font-medium text-[#355D49]">
                            <MapPin size={14} />
                            Built for land opportunities in Nepal
                        </div>
                    </div>
                </div>
            </main>

            {isEditOpen && user && (
                <ProfileForm
                    user={user}
                    apiBaseUrl={API_URL ?? ""}
                    onClose={() => setIsEditOpen(false)}
                    onUpdated={handleProfileUpdated}
                />
            )}

            <ConfirmationModal
                isOpen={isDeleteOpen}
                title="Delete your account?"
                description="This will permanently delete your JaggaPoint account and remove your access. This action cannot be undone."
                itemName={username}
                confirmText="Delete account"
                isDeleting={isDeleting}
                buttonColor="bg-red-600"
                buttonHoverColor="hover:bg-red-700"
                iconBackgroundColor="bg-red-100"
                iconColor="text-red-600"
                onConfirm={() => void handleDeleteProfile()}
                onCancel={() => {
                    if (!isDeleting) {
                        setIsDeleteOpen(false);
                    }
                }}
            />
        </>
    );
}
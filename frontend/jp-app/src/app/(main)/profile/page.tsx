"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    UserRound,
    Mail,
    Phone,
    ShieldCheck,
    ShieldAlert,
    Trash2,
    LayoutDashboard,
    RefreshCw,
    BadgeCheck,
    ArrowRight,
} from "lucide-react";

import type { ProfileUser, ProfileFieldProps } from "@/types/profile";

import {
    deleteProfile,
    getProfile,
    requestEmailVerification,
} from "@/services/profileService";

import ProfileSkeleton from "@/components/skeleton/main/ProfileSkeleton";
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

function ProfileField({ label, value, icon }: ProfileFieldProps) {
    return (
        <div className="flex min-w-0 items-start gap-4 rounded-2xl border border-[#E3E3D9] bg-white p-4 transition hover:border-[#CBA477] sm:p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F0E9] text-[#355D49]">
                {icon}
            </div>

            <div className="min-w-0 flex-1 pt-0.5">
                <p className="text-xs font-medium text-[#78847C]">
                    {label}
                </p>

                <p className="mt-1.5 break-words text-sm font-semibold text-[#244638]">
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

    if (!isAuthChecked || isLoading || redirectingRef.current) {
        return <ProfileSkeleton />;
    }

    if (profileError) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center bg-[#F5F3EC] px-5 py-16 sm:px-8">
                <div className="w-full max-w-md rounded-3xl border border-[#E3E3D9] bg-white p-8 text-center shadow-sm sm:p-10">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F1E7D9] text-[#94683D]">
                        <UserRound size={28} />
                    </div>

                    <h1 className="mt-5 text-2xl font-semibold tracking-tight text-[#193629]">
                        Unable to load profile
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-[#78847C]">
                        We couldn't retrieve your account information.
                        Please try again.
                    </p>

                    <button
                        type="button"
                        onClick={() => void loadProfile()}
                        className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#244638] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#193629]"
                    >
                        <RefreshCw size={16} />
                        Try again
                    </button>
                </div>
            </main>
        );
    }

    if (!user) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center bg-[#F5F3EC] px-5 py-16">
                <div className="w-full max-w-md rounded-3xl border border-[#E3E3D9] bg-white p-8 text-center shadow-sm">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8F0E9] text-[#355D49]">
                        <UserRound size={28} />
                    </div>

                    <h1 className="mt-5 text-2xl font-semibold text-[#193629]">
                        Sign in to view your profile
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-[#78847C]">
                        Log in to see your account information and profile details.
                    </p>

                    <Link
                        href="/login"
                        className="mt-7 inline-flex items-center justify-center rounded-full bg-[#244638] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#193629]"
                    >
                        Sign in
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
            <main className="min-h-screen bg-[#F5F3EC] px-5 py-10 sm:px-8 sm:py-14">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-9">
                        <p className="text-sm font-semibold text-[#B88755]">
                            Account settings
                        </p>

                        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#193629] sm:text-4xl">
                            My Profile
                        </h1>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#78847C] sm:text-base">
                            Manage your personal details, account security,
                            and JaggaPoint account preferences.
                        </p>
                    </div>

                    <div className="grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
                        <aside className="rounded-3xl border border-[#E3E3D9] bg-white p-6 shadow-sm sm:p-7">
                            <div className="flex flex-col items-center text-center">
                                {profilePicture ? (
                                    <img
                                        src={profilePicture}
                                        alt={`${fullName || username}'s profile`}
                                        className="h-28 w-28 rounded-full border-4 border-[#E8F0E9] bg-[#F5F3EC] object-cover"
                                    />
                                ) : (
                                    <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#E8F0E9] bg-[#F1E7D9] text-3xl font-semibold uppercase text-[#94683D]">
                                        {(fullName || username).charAt(0) || "U"}
                                    </div>
                                )}

                                <h2 className="mt-5 max-w-full break-words text-xl font-semibold text-[#193629]">
                                    {fullName || "Name not provided"}
                                </h2>

                                <p className="mt-1 text-sm text-[#78847C]">
                                    @{username}
                                </p>

                                <span
                                    className={`mt-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold ${user.is_verified
                                        ? "border-[#C8DCCB] bg-[#E8F0E9] text-[#355D49]"
                                        : "border-[#E8D8BF] bg-[#F1E7D9] text-[#94683D]"
                                        }`}
                                >
                                    {user.is_verified ? (
                                        <BadgeCheck size={14} />
                                    ) : (
                                        <ShieldAlert size={14} />
                                    )}

                                    {user.is_verified
                                        ? "Verified account"
                                        : "Email not verified"}
                                </span>

                                {isAdmin && (
                                    <span className="mt-2 inline-flex items-center rounded-full bg-[#193629] px-3.5 py-1.5 text-xs font-semibold text-white">
                                        Administrator
                                    </span>
                                )}
                            </div>

                            <div className="my-7 border-t border-[#E3E3D9]" />

                            <div className="space-y-3">
                                <Link
                                    href={dashboardLink}
                                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#244638] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193629]"
                                >
                                    <LayoutDashboard size={17} />
                                    Access Dashboard
                                    <ArrowRight size={16} />
                                </Link>

                                {!user.is_verified && (
                                    <button
                                        type="button"
                                        onClick={handleRequestEmailVerification}
                                        disabled={isSendingOtp}
                                        className="flex w-full items-center justify-center gap-2 rounded-full border border-[#CBA477] bg-[#F1E7D9] px-4 py-3.5 text-sm font-semibold text-[#94683D] transition hover:bg-[#E8D9C4] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <ShieldCheck size={17} />
                                        {isSendingOtp
                                            ? "Sending verification code..."
                                            : "Verify Email"}
                                    </button>
                                )}

                                <button
                                    type="button"
                                    onClick={() => setIsDeleteOpen(true)}
                                    disabled={isDeleting}
                                    className="flex w-full items-center justify-center gap-2 rounded-full border border-red-200 bg-white px-4 py-3.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    <Trash2 size={17} />
                                    Delete Account
                                </button>
                            </div>

                            <p className="mt-5 text-center text-xs leading-5 text-[#78847C]">
                                Keep your account information accurate and up to date.
                            </p>
                        </aside>

                        <div className="min-w-0 space-y-6">
                            <section className="rounded-3xl border border-[#E3E3D9] bg-white p-5 shadow-sm sm:p-7">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B88755]">
                                        Account information
                                    </p>

                                    <h2 className="mt-2 text-xl font-semibold text-[#193629] sm:text-2xl">
                                        Personal details
                                    </h2>

                                    <p className="mt-2 text-sm leading-6 text-[#78847C]">
                                        Your personal information associated
                                        with your JaggaPoint account.
                                    </p>
                                </div>

                                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                                    <ProfileField
                                        label="Username"
                                        value={user.username}
                                        icon={<UserRound size={19} />}
                                    />

                                    <ProfileField
                                        label="Email address"
                                        value={user.email}
                                        icon={<Mail size={19} />}
                                    />

                                    <ProfileField
                                        label="Phone number"
                                        value={user.phone}
                                        icon={<Phone size={19} />}
                                    />

                                    <ProfileField
                                        label="Account type"
                                        value={isAdmin ? "Administrator" : "User"}
                                        icon={<ShieldCheck size={19} />}
                                    />
                                </div>
                            </section>

                            <section className="rounded-3xl border border-[#E3E3D9] bg-white p-5 shadow-sm sm:p-7">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F0E9] text-[#355D49]">
                                        <ShieldCheck size={21} />
                                    </div>

                                    <div className="min-w-0">
                                        <h2 className="text-base font-semibold text-[#193629]">
                                            Account security
                                        </h2>

                                        <p className="mt-2 text-sm leading-6 text-[#78847C]">
                                            {user.is_verified
                                                ? "Your email address is verified. Your account can use the available JaggaPoint features."
                                                : "Your email address has not been verified. Verify it to help secure your account and access verified-account features."}
                                        </p>

                                        {!user.is_verified && (
                                            <button
                                                type="button"
                                                onClick={handleRequestEmailVerification}
                                                disabled={isSendingOtp}
                                                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#355D49] transition hover:text-[#193629] disabled:opacity-60"
                                            >
                                                {isSendingOtp
                                                    ? "Sending code..."
                                                    : "Verify your email"}

                                                <ArrowRight size={15} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>

                    <p className="mt-7 text-center text-xs text-[#78847C]">
                        JaggaPoint — Find your place, make your move.
                    </p>
                </div>
            </main>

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

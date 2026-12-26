"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowLeft,
    Eye,
    EyeOff,
    LockKeyhole,
    ShieldCheck,
} from "lucide-react";

import { resetPassword } from "@/services/authService";
import { useToast } from "@/components/toast/ToastProvider";
import type { ResetPasswordPayload } from "@/types/auth";
import ResetPasswordSkeleton from "@/components/skeleton/auth/ResetPasswordSkeleton";
import NavLogo from "@/images/NavLogo.png";
import { getAuthStatus } from "@/lib/authStatus";

function getErrorMessage(error: unknown): string {
    if (typeof error === "string" && error.trim()) {
        return error;
    }

    if (error instanceof Error && error.message.trim()) {
        return error.message;
    }

    if (typeof error === "object" && error !== null) {
        const responseError = error as {
            error?: unknown;
            detail?: unknown;
            message?: unknown;
            non_field_errors?: unknown;
        };

        if (
            typeof responseError.error === "string" &&
            responseError.error.trim()
        ) {
            return responseError.error;
        }

        if (
            typeof responseError.detail === "string" &&
            responseError.detail.trim()
        ) {
            return responseError.detail;
        }

        if (
            typeof responseError.message === "string" &&
            responseError.message.trim()
        ) {
            return responseError.message;
        }

        if (Array.isArray(responseError.non_field_errors)) {
            const firstError = responseError.non_field_errors.find(
                (item): item is string =>
                    typeof item === "string" && item.trim().length > 0
            );

            if (firstError) {
                return firstError;
            }
        }

        if (
            typeof responseError.non_field_errors === "string" &&
            responseError.non_field_errors.trim()
        ) {
            return responseError.non_field_errors;
        }
    }

    return "We couldn't reset your password. Please try again.";
}

function getFieldErrors(error: unknown): Record<string, string> {
    if (typeof error !== "object" || error === null) {
        return {};
    }

    const responseError = error as Record<string, unknown>;
    const fieldErrors: Record<string, string> = {};

    const fields = ["new_password", "confirm_password"] as const;

    for (const field of fields) {
        const value = responseError[field];

        if (typeof value === "string" && value.trim()) {
            fieldErrors[field] = value;
        } else if (Array.isArray(value)) {
            const messages = value.filter(
                (item): item is string =>
                    typeof item === "string" && item.trim().length > 0
            );

            if (messages.length > 0) {
                fieldErrors[field] = messages.join(" ");
            }
        }
    }

    return fieldErrors;
}

export default function ResetPasswordPage() {
    const router = useRouter();
    const { showToast } = useToast();

    const [isPageLoading, setIsPageLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const redirectingRef = useRef(false);

    useEffect(() => {
        const checkAuthStatus = () => {
            if (getAuthStatus()) {
                if (!redirectingRef.current) {
                    redirectingRef.current = true;

                    showToast(
                        "You are already logged in, so you are not allowed to access this page.",
                        "error"
                    );

                    router.replace("/");
                }

                return;
            }

            setIsPageLoading(false);
        };

        checkAuthStatus();

        window.addEventListener("auth-change", checkAuthStatus);

        return () => {
            window.removeEventListener("auth-change", checkAuthStatus);
        };
    }, [router, showToast]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isSubmitting || redirectingRef.current) {
            return;
        }

        setErrors({});
        setIsSubmitting(true);

        const payload: ResetPasswordPayload = {
            new_password: newPassword,
            confirm_password: confirmPassword,
        };

        try {
            const response = await resetPassword(payload);

            setNewPassword("");
            setConfirmPassword("");

            showToast(
                response?.message ||
                "Your password has been reset successfully.",
                "success"
            );

            router.push("/login");
        } catch (error: unknown) {
            const fieldErrors = getFieldErrors(error);

            if (Object.keys(fieldErrors).length > 0) {
                setErrors(fieldErrors);

                const hasGlobalError =
                    typeof error === "object" &&
                    error !== null &&
                    ("error" in error ||
                        "detail" in error ||
                        "message" in error ||
                        "non_field_errors" in error);

                if (hasGlobalError) {
                    showToast(getErrorMessage(error), "error");
                }
            } else {
                showToast(getErrorMessage(error), "error");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isPageLoading || redirectingRef.current) {
        return <ResetPasswordSkeleton />;
    }

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#F5F3EC] px-4 py-10 text-[#244638] sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full border border-[#E3E3D9] opacity-70" />
            <div className="pointer-events-none absolute -right-20 top-32 h-[300px] w-[300px] rounded-full border border-[#E3E3D9] opacity-70" />

            <div className="relative mx-auto max-w-7xl">
                <header className="mb-12 flex items-center justify-between border-b border-[#DCDDD1] pb-6 sm:mb-16">
                    <Link href="/" aria-label="JaggaPoint home">
                        <Image
                            src={NavLogo}
                            alt="JaggaPoint"
                            priority
                            className="h-auto w-[130px] object-contain sm:w-[150px]"
                        />
                    </Link>

                    <p className="hidden text-sm text-[#78847C] sm:block">
                        Land opportunities across Nepal
                    </p>

                    <Link
                        href="/login"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#244638] transition hover:text-[#568568]"
                    >
                        <ArrowLeft size={16} />
                        Sign in
                    </Link>
                </header>

                <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    <section>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                            Account recovery
                        </p>

                        <h1 className="mt-8 max-w-lg text-4xl font-semibold leading-tight tracking-tight text-[#193629] sm:text-5xl">
                            A stronger password. A fresh start.
                        </h1>

                        <p className="mt-8 max-w-md text-base leading-8 text-[#78847C]">
                            You're almost there. Create a new password
                            to secure your JaggaPoint account and get
                            back to discovering land opportunities.
                        </p>

                        <div className="mt-12 flex max-w-md items-start gap-4 border-t border-[#DCDDD1] pt-7">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F0E9] text-[#244638]">
                                <LockKeyhole size={19} />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-[#193629]">
                                    Choose a strong password
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#78847C]">
                                    Use a password that is difficult to
                                    guess and that you haven't used
                                    elsewhere.
                                </p>
                            </div>
                        </div>

                        <div className="mt-14 hidden max-w-md rounded-2xl bg-[#244638] p-7 text-white sm:block">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CBA477]">
                                Your account security
                            </p>

                            <h3 className="mt-5 text-xl font-semibold leading-8">
                                Keep your JaggaPoint account protected.
                            </h3>

                            <p className="mt-7 text-sm leading-6 text-[#D6E4D9]">
                                Your password helps protect your account
                                and personal information.
                            </p>
                        </div>
                    </section>

                    <section className="min-w-0">
                        <div className="border border-[#E3E3D9] bg-white shadow-[0_12px_45px_rgba(25,54,41,0.045)]">
                            <div className="border-b border-[#EAEAE3] px-6 py-7 sm:px-9 sm:py-8">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#94683D]">
                                            New credentials
                                        </p>

                                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#193629]">
                                            Set a new password
                                        </h2>

                                        <p className="mt-3 max-w-md text-sm leading-6 text-[#78847C]">
                                            Create and confirm your new
                                            password to complete account
                                            recovery.
                                        </p>
                                    </div>

                                    <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F1E7D9] text-[#94683D] sm:flex">
                                        <ShieldCheck size={23} />
                                    </div>
                                </div>
                            </div>

                            <div className="px-6 py-8 sm:px-9 sm:py-10">
                                <form
                                    onSubmit={handleSubmit}
                                    noValidate
                                    className="space-y-8"
                                >
                                    <div>
                                        <div className="mb-6 flex items-center gap-3">
                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8F0E9] text-xs font-bold text-[#244638]">
                                                01
                                            </span>

                                            <h3 className="text-sm font-semibold text-[#193629]">
                                                Create new password
                                            </h3>

                                            <div className="h-px flex-1 bg-[#EAEAE3]" />
                                        </div>

                                        <label
                                            htmlFor="new_password"
                                            className="mb-2 block text-sm font-medium text-[#34443B]"
                                        >
                                            New password
                                        </label>

                                        <div className="relative">
                                            <input
                                                id="new_password"
                                                name="new_password"
                                                type={showNewPassword ? "text" : "password"}
                                                autoComplete="new-password"
                                                value={newPassword}
                                                disabled={isSubmitting}
                                                onChange={(event) => {
                                                    setNewPassword(event.target.value);
                                                    setErrors((previous) => ({
                                                        ...previous,
                                                        new_password: "",
                                                    }));
                                                }}
                                                placeholder="Enter your new password"
                                                aria-invalid={Boolean(errors.new_password)}
                                                aria-describedby={
                                                    errors.new_password
                                                        ? "new-password-error"
                                                        : "password-requirements"
                                                }
                                                className={`w-full rounded-lg border bg-white px-4 py-3.5 pr-14 text-sm text-[#244638] outline-none transition placeholder:text-[#A0A9A1] focus:ring-4 disabled:cursor-not-allowed disabled:bg-[#F5F3EC] ${errors.new_password
                                                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                                                    : "border-[#E3E3D9] focus:border-[#568568] focus:ring-[#E8F0E9]"
                                                    }`}
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowNewPassword((previous) => !previous)
                                                }
                                                disabled={isSubmitting}
                                                className="absolute inset-y-0 right-4 flex items-center text-[#78847C] transition hover:text-[#244638] disabled:cursor-not-allowed disabled:opacity-60"
                                                aria-label={
                                                    showNewPassword
                                                        ? "Hide new password"
                                                        : "Show new password"
                                                }
                                            >
                                                {showNewPassword ? (
                                                    <EyeOff size={18} />
                                                ) : (
                                                    <Eye size={18} />
                                                )}
                                            </button>
                                        </div>

                                        {errors.new_password && (
                                            <p
                                                id="new-password-error"
                                                role="alert"
                                                className="mt-2 text-xs leading-5 text-red-600"
                                            >
                                                {errors.new_password}
                                            </p>
                                        )}

                                        <p
                                            id="password-requirements"
                                            className="mt-2 text-xs leading-5 text-[#78847C]"
                                        >
                                            Follow the password requirements
                                            provided by the application.
                                        </p>
                                    </div>

                                    <div className="border-t border-[#EAEAE3] pt-7">
                                        <div className="mb-6 flex items-center gap-3">
                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F1E7D9] text-xs font-bold text-[#94683D]">
                                                02
                                            </span>

                                            <h3 className="text-sm font-semibold text-[#193629]">
                                                Confirm new password
                                            </h3>

                                            <div className="h-px flex-1 bg-[#EAEAE3]" />
                                        </div>

                                        <label
                                            htmlFor="confirm_password"
                                            className="mb-2 block text-sm font-medium text-[#34443B]"
                                        >
                                            Confirm new password
                                        </label>

                                        <div className="relative">
                                            <input
                                                id="confirm_password"
                                                name="confirm_password"
                                                type={showConfirmPassword ? "text" : "password"}
                                                autoComplete="new-password"
                                                value={confirmPassword}
                                                disabled={isSubmitting}
                                                onChange={(event) => {
                                                    setConfirmPassword(event.target.value);
                                                    setErrors((previous) => ({
                                                        ...previous,
                                                        confirm_password: "",
                                                    }));
                                                }}
                                                placeholder="Re-enter your new password"
                                                aria-invalid={Boolean(errors.confirm_password)}
                                                aria-describedby={
                                                    errors.confirm_password
                                                        ? "confirm-password-error"
                                                        : undefined
                                                }
                                                className={`w-full rounded-lg border bg-white px-4 py-3.5 pr-14 text-sm text-[#244638] outline-none transition placeholder:text-[#A0A9A1] focus:ring-4 disabled:cursor-not-allowed disabled:bg-[#F5F3EC] ${errors.confirm_password
                                                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                                                    : "border-[#E3E3D9] focus:border-[#568568] focus:ring-[#E8F0E9]"
                                                    }`}
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowConfirmPassword((previous) => !previous)
                                                }
                                                disabled={isSubmitting}
                                                className="absolute inset-y-0 right-4 flex items-center text-[#78847C] transition hover:text-[#244638] disabled:cursor-not-allowed disabled:opacity-60"
                                                aria-label={
                                                    showConfirmPassword
                                                        ? "Hide confirmation password"
                                                        : "Show confirmation password"
                                                }
                                            >
                                                {showConfirmPassword ? (
                                                    <EyeOff size={18} />
                                                ) : (
                                                    <Eye size={18} />
                                                )}
                                            </button>
                                        </div>

                                        {errors.confirm_password && (
                                            <p
                                                id="confirm-password-error"
                                                role="alert"
                                                className="mt-2 text-xs leading-5 text-red-600"
                                            >
                                                {errors.confirm_password}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex items-start gap-3 rounded-lg bg-[#F5F3EC] p-4">
                                        <ShieldCheck
                                            size={19}
                                            className="mt-0.5 shrink-0 text-[#568568]"
                                        />

                                        <p className="text-xs leading-6 text-[#78847C]">
                                            Make sure both password fields
                                            contain the same password before
                                            submitting.
                                        </p>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex w-full items-center justify-center gap-2 bg-[#244638] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-4 focus:ring-[#E8F0E9] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {isSubmitting && (
                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                        )}

                                        {isSubmitting
                                            ? "Resetting password..."
                                            : "Reset password"}
                                    </button>
                                </form>

                                <div className="mt-8 border-t border-[#EAEAE3] pt-6 text-center">
                                    <Link
                                        href="/login"
                                        className="inline-flex items-center gap-2 text-sm font-medium text-[#78847C] transition hover:text-[#244638]"
                                    >
                                        <ArrowLeft size={15} />
                                        Back to sign in
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

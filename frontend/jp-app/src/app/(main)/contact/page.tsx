"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type FormEvent,
    type ClipboardEvent,
    type KeyboardEvent,
} from "react";
import Link from "next/link";
import {
    ArrowRight,
    Clock3,
    Mail,
    MapPin,
    MessageCircle,
    Send,
    ShieldCheck,
    LayoutDashboard,
    Map,
    Building2,
} from "lucide-react";

import { getAuthStatus } from "@/lib/authStatus";
import { getProfile } from "@/services/profileService";
import {
    sendContactMessage,
    sendContactVerificationOTP,
    verifyContactEmailOTP,
    resendContactVerificationOTP,
} from "@/services/contactService";
import { useToast } from "@/components/toast/ToastProvider";
import type {
    ContactErrors,
    ContactEmailVerificationErrors,
} from "@/types/contact";
import ContactSkeleton from "@/components/skeleton/main/ContactSkeleton";

const contactDetails = [
    {
        icon: Mail,
        label: "Contact",
        value: "Use the contact form",
    },
    {
        icon: MapPin,
        label: "Location",
        value: "Nepal",
    },
    {
        icon: Clock3,
        label: "Response time",
        value: "Usually within 1–2 business days",
    },
];

const faqs = [
    {
        question: "How can I get help finding land?",
        answer:
            "Tell us what you are looking for, including your preferred location or any questions about a listing. Our team will help guide you.",
    },
    {
        question: "How can I list my land on JaggaPoint?",
        answer:
            "Create an account and use the land listing section in your dashboard to submit your property details for review.",
    },
    {
        question: "I found an issue with a land listing. What should I do?",
        answer:
            "Send us a message describing the listing and the issue you encountered. Include relevant details so our team can investigate.",
    },
];

export default function ContactPage() {
    const { showToast } = useToast();

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isProfileLoading, setIsProfileLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [isEmailVerified, setIsEmailVerified] = useState(false);
    const [isSendingOTP, setIsSendingOTP] = useState(false);
    const [isResendingOTP, setIsResendingOTP] = useState(false);
    const [isVerifyingOTP, setIsVerifyingOTP] = useState(false);
    const [isOTPSent, setIsOTPSent] = useState(false);
    const [otp, setOtp] = useState("");

    const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [errors, setErrors] = useState<ContactErrors>({});

    const loadProfile = useCallback(async () => {
        if (!getAuthStatus()) {
            setIsAuthenticated(false);
            setIsAdmin(false);
            setIsEmailVerified(false);
            setIsOTPSent(false);
            setOtp("");

            setFormData({
                name: "",
                email: "",
                message: "",
            });

            setIsProfileLoading(false);
            return;
        }

        setIsAuthenticated(true);
        setIsProfileLoading(true);

        try {
            const response = await getProfile();
            const user = response.user;

            setIsAdmin(user.role === "ADMIN");

            const fullName = [user.first_name, user.last_name]
                .filter(Boolean)
                .join(" ")
                .trim();

            const userEmail = user.email || "";

            setFormData((previous) => ({
                ...previous,
                name: fullName || user.username || "",
                email: userEmail,
            }));

            setIsEmailVerified(
                user.is_verified === true && !!userEmail
            );

            setIsOTPSent(false);
            setOtp("");
        } catch {
            setIsAdmin(false);
            setIsEmailVerified(false);
        } finally {
            setIsProfileLoading(false);
        }
    }, []);

    useEffect(() => {
        loadProfile();

        const handleAuthChange = () => {
            loadProfile();
        };

        window.addEventListener("auth-change", handleAuthChange);

        return () => {
            window.removeEventListener("auth-change", handleAuthChange);
        };
    }, [loadProfile]);

    useEffect(() => {
        if (isOTPSent && !isEmailVerified) {
            otpRefs.current[0]?.focus();
        }
    }, [isOTPSent, isEmailVerified]);

    const handleChange = (
        field: keyof typeof formData,
        value: string
    ) => {
        setFormData((previous) => ({
            ...previous,
            [field]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [field]: undefined,
        }));

        if (field === "email") {
            setIsEmailVerified(false);
            setIsOTPSent(false);
            setOtp("");
        }
    };

    const handleOTPChange = (index: number, value: string) => {
        const digit = value.replace(/\D/g, "").slice(-1);

        const updatedOTP = otp.split("");
        updatedOTP[index] = digit;

        const nextOTP = Array.from({ length: 6 }, (_, i) =>
            updatedOTP[i] || ""
        ).join("");

        setOtp(nextOTP);

        if (digit && index < 5) {
            otpRefs.current[index + 1]?.focus();
        }
    };

    const handleOTPPaste = (
        event: ClipboardEvent<HTMLInputElement>
    ) => {
        event.preventDefault();

        const pastedOTP = event.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 6);

        setOtp(pastedOTP);

        const nextIndex = Math.min(pastedOTP.length, 5);
        otpRefs.current[nextIndex]?.focus();
    };

    const handleOTPKeyDown = (
        index: number,
        event: KeyboardEvent<HTMLInputElement>
    ) => {
        if (
            event.key === "Backspace" &&
            !otp[index] &&
            index > 0
        ) {
            otpRefs.current[index - 1]?.focus();
        }

        if (event.key === "ArrowLeft" && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }

        if (event.key === "ArrowRight" && index < 5) {
            otpRefs.current[index + 1]?.focus();
        }
    };

    const handleSendOTP = async () => {
        if (!formData.email) {
            setErrors((previous) => ({
                ...previous,
                email: "Email is required.",
            }));
            return;
        }

        setIsSendingOTP(true);

        try {
            const response = await sendContactVerificationOTP({
                email: formData.email,
            });

            if (response.message === "Email is already verified.") {
                setIsEmailVerified(true);
                setIsOTPSent(false);
                setOtp("");

                showToast(response.message, "success");
            } else {
                setIsOTPSent(true);
                setOtp("");

                showToast(
                    response.message || "OTP has been sent to your email.",
                    "success"
                );
            }
        } catch (error: unknown) {
            const response = error as ContactEmailVerificationErrors;

            const errorMessage =
                response.email ||
                response.error ||
                response.general ||
                "Unable to send OTP. Please try again.";

            if (
                /already\s+(been\s+)?sent|active\s+otp|otp.*already\s+exists/i.test(
                    errorMessage
                )
            ) {
                setIsOTPSent(true);
                setOtp("");

                showToast(
                    "An OTP has already been sent. Please check your email and enter the verification code.",
                    "success"
                );
            } else {
                showToast(errorMessage, "error");
            }
        } finally {
            setIsSendingOTP(false);
        }
    };

    const handleResendOTP = async () => {
        if (!formData.email) {
            setErrors((previous) => ({
                ...previous,
                email: "Email is required.",
            }));
            return;
        }

        setIsResendingOTP(true);

        try {
            const response = await resendContactVerificationOTP({
                email: formData.email,
            });

            setOtp("");

            showToast(
                response.message || "A new OTP has been sent to your email.",
                "success"
            );
        } catch (error: unknown) {
            const response = error as ContactEmailVerificationErrors;

            showToast(
                response.email ||
                response.error ||
                response.general ||
                "Unable to resend OTP. Please try again.",
                "error"
            );
        } finally {
            setIsResendingOTP(false);
        }
    };

    const handleVerifyOTP = async () => {
        if (otp.length !== 6) {
            showToast("Please enter the complete 6-digit OTP.", "error");
            return;
        }

        setIsVerifyingOTP(true);

        try {
            const response = await verifyContactEmailOTP({
                email: formData.email,
                otp,
            });

            setIsEmailVerified(true);
            setIsOTPSent(false);
            setOtp("");

            showToast(
                response.message || "Email verified successfully.",
                "success"
            );
        } catch (error: unknown) {
            const response = error as ContactEmailVerificationErrors;

            showToast(
                response.error ||
                response.general ||
                "Invalid OTP. Please try again.",
                "error"
            );
        } finally {
            setIsVerifyingOTP(false);
        }
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!isEmailVerified) {
            showToast(
                "Please verify your email before submitting the contact form.",
                "error"
            );
            return;
        }

        setIsSubmitting(true);
        setErrors({});

        try {
            const response = await sendContactMessage(formData);

            showToast(
                response.message || "Your message has been sent successfully.",
                "success"
            );

            setFormData((previous) => ({
                ...previous,
                message: "",
            }));

            setIsEmailVerified(false);
            setIsOTPSent(false);
            setOtp("");
        } catch (error: unknown) {
            const response = error as ContactErrors;
            const fieldErrors: ContactErrors = {};

            if (response && typeof response === "object") {
                if (typeof response.name === "string") {
                    fieldErrors.name = response.name;
                }

                if (typeof response.email === "string") {
                    fieldErrors.email = response.email;
                }

                if (typeof response.message === "string") {
                    fieldErrors.message = response.message;
                }

                const otherErrors = Object.entries(response).filter(
                    ([key]) =>
                        !["name", "email", "message", "general"].includes(key)
                );

                if (otherErrors.length > 0) {
                    fieldErrors.general = otherErrors
                        .map(([, value]) =>
                            Array.isArray(value) ? value.join(" ") : String(value)
                        )
                        .join(" ");
                }

                if (response.general) {
                    fieldErrors.general = response.general;
                }
            }

            setErrors(fieldErrors);

            if (fieldErrors.general) {
                showToast(fieldErrors.general, "error");
            } else if (Object.keys(fieldErrors).length === 0) {
                showToast(
                    "Something went wrong while sending your message. Please try again.",
                    "error"
                );
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClassName =
        "w-full rounded-lg border border-[#E3E3D9] bg-[#F5F3EC] px-4 py-3.5 text-sm text-[#244638] outline-none transition placeholder:text-[#9AA49B] focus:border-[#568568] focus:ring-2 focus:ring-[#568568]/10";

    return (
        <main className="overflow-hidden bg-[#F5F3EC] text-[#244638]">
            {/* Hero */}
            <section className="relative border-b border-[#E3E3D9]">
                <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[1fr_0.9fr]">
                    <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                        <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#568568]">
                            <span className="h-px w-8 bg-[#B88755]" />
                            Contact JaggaPoint
                        </p>

                        <h1 className="max-w-xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                            Let's make your
                            <span className="block font-serif font-normal italic text-[#B88755]">
                                next move clear.
                            </span>
                        </h1>

                        <p className="mt-8 max-w-md text-base leading-8 text-[#78847C]">
                            Have a question about finding land, listing a property,
                            or using JaggaPoint? We are here to help.
                        </p>

                        <div className="mt-12 flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F0E9] text-[#355D49]">
                                <MessageCircle size={21} />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-[#244638]">
                                    Let's talk about land.
                                </p>
                                <p className="mt-1 text-sm text-[#78847C]">
                                    Your questions deserve clear answers.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#193629] px-8 py-10 sm:px-12 lg:min-h-[620px] lg:px-16 lg:py-16">
                        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10" />
                        <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full border border-white/10" />
                        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#568568]/20 blur-3xl" />

                        <div className="relative flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#CBA477]">
                                <Map size={22} />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-white">
                                    JaggaPoint
                                </p>
                                <p className="text-xs text-white/50">
                                    Land discovery, made clearer.
                                </p>
                            </div>
                        </div>

                        <div className="relative z-10 max-w-lg text-white">
                            <span className="mb-5 block text-xs font-bold uppercase tracking-[0.2em] text-[#CBA477]">
                                Find your place
                            </span>

                            <p className="font-serif text-3xl leading-snug sm:text-4xl">
                                "Every meaningful opportunity begins with the right
                                information and a conversation."
                            </p>

                            <div className="mt-7 h-px w-16 bg-[#CBA477]" />

                            <p className="mt-5 text-sm tracking-wide text-white/60">
                                The JaggaPoint Team
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact details and form */}
            <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                    <aside>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
                            Get in touch
                        </p>

                        <h2 className="mt-5 max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                            We're ready to listen.
                        </h2>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-[#78847C]">
                            Whether you are exploring land, preparing a listing, or
                            need assistance with your account, feel free to reach out.
                        </p>

                        <div className="mt-12 space-y-8">
                            {contactDetails.map((detail) => {
                                const Icon = detail.icon;

                                return (
                                    <div key={detail.label} className="flex gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F0E9] text-[#355D49]">
                                            <Icon size={19} />
                                        </div>

                                        <div className="min-w-0 pt-0.5">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-[#78847C]">
                                                {detail.label}
                                            </p>
                                            <p className="mt-1 break-words text-sm font-semibold leading-6 text-[#244638]">
                                                {detail.value}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-14 border-l-2 border-[#B88755] pl-5">
                            <p className="text-sm font-semibold text-[#244638]">
                                Prefer exploring first?
                            </p>

                            <Link
                                href="/properties"
                                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#568568] transition hover:gap-3 hover:text-[#193629]"
                            >
                                Explore available land
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                    </aside>

                    {isProfileLoading ? (
                        <ContactSkeleton />
                    ) : isAdmin ? (
                        <div className="relative flex min-h-[480px] flex-col justify-between overflow-hidden rounded-2xl bg-[#193629] p-8 text-white sm:p-12">
                            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
                            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-white/10" />
                            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#568568]/20 blur-3xl" />

                            <div className="relative">
                                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-[#CBA477]">
                                    <ShieldCheck size={26} />
                                </div>

                                <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-[#CBA477]">
                                    Administrator workspace
                                </p>

                                <h2 className="mt-4 max-w-md font-serif text-4xl leading-tight sm:text-5xl">
                                    Building a better land marketplace.
                                </h2>

                                <p className="mt-6 max-w-md text-sm leading-7 text-white/65">
                                    Manage the platform, review land listings, and
                                    oversee marketplace activities through your
                                    administrator workspace.
                                </p>
                            </div>

                            <div className="relative mt-12 border-t border-white/15 pt-8">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#CBA477]">
                                    Your workspace
                                </p>

                                <p className="mt-3 max-w-md text-sm leading-7 text-white/65">
                                    Continue managing users, property listings, and
                                    platform activities from your dashboard.
                                </p>

                                <Link
                                    href="/dashboard/admin/"
                                    className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#CBA477] px-6 py-4 text-sm font-semibold text-[#193629] transition hover:bg-[#E0C39C]"
                                >
                                    <LayoutDashboard size={17} />
                                    Go to Admin Dashboard
                                    <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-[#E3E3D9] bg-white p-6 shadow-[0_12px_50px_rgba(36,70,56,0.05)] sm:p-10 lg:p-12">
                            <div className="mb-9">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
                                    Send an enquiry
                                </p>

                                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#244638] sm:text-3xl">
                                    How can we help?
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-[#78847C]">
                                    Share your question with us and our team will get
                                    back to you.
                                </p>
                            </div>

                            <form
                                onSubmit={handleSubmit}
                                noValidate
                                className="space-y-6"
                            >
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="mb-2 block text-sm font-semibold text-[#34443B]"
                                        >
                                            Full name
                                        </label>

                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            value={formData.name}
                                            onChange={(event) =>
                                                handleChange("name", event.target.value)
                                            }
                                            placeholder="Your full name"
                                            aria-invalid={!!errors.name}
                                            aria-describedby={
                                                errors.name ? "name-error" : undefined
                                            }
                                            className={inputClassName}
                                        />

                                        {errors.name && (
                                            <p
                                                id="name-error"
                                                className="mt-2 text-xs text-red-600"
                                            >
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="mb-2 block text-sm font-semibold text-[#34443B]"
                                        >
                                            Email address
                                        </label>

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={(event) =>
                                                handleChange("email", event.target.value)
                                            }
                                            placeholder="you@example.com"
                                            aria-invalid={!!errors.email}
                                            aria-describedby={
                                                errors.email ? "email-error" : undefined
                                            }
                                            className={inputClassName}
                                        />

                                        {errors.email && (
                                            <p
                                                id="email-error"
                                                className="mt-2 text-xs text-red-600"
                                            >
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {!isEmailVerified && (
                                    <div className="border-t border-[#E3E3D9] pt-6">
                                        <div className="mb-5 flex items-start gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F0E9] text-[#355D49]">
                                                <Mail size={19} />
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold text-[#244638]">
                                                    Verify your email address
                                                </p>
                                                <p className="mt-1 text-xs leading-6 text-[#78847C]">
                                                    Verify your email to unlock the
                                                    message field and submit your enquiry.
                                                </p>
                                            </div>
                                        </div>

                                        {!isOTPSent ? (
                                            <button
                                                type="button"
                                                onClick={handleSendOTP}
                                                disabled={isSendingOTP || !formData.email}
                                                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#244638] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#193629] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                                            >
                                                {isSendingOTP
                                                    ? "Sending OTP..."
                                                    : "Send verification code"}
                                                <ArrowRight size={17} />
                                            </button>
                                        ) : (
                                            <div className="space-y-5">
                                                <div>
                                                    <label className="mb-3 block text-sm font-semibold text-[#34443B]">
                                                        Enter 6-digit verification code
                                                    </label>

                                                    <div className="flex max-w-[360px] gap-2 sm:gap-3">
                                                        {Array.from(
                                                            { length: 6 },
                                                            (_, index) => (
                                                                <input
                                                                    key={index}
                                                                    ref={(element) => {
                                                                        otpRefs.current[index] =
                                                                            element;
                                                                    }}
                                                                    type="text"
                                                                    inputMode="numeric"
                                                                    autoComplete={
                                                                        index === 0
                                                                            ? "one-time-code"
                                                                            : "off"
                                                                    }
                                                                    maxLength={1}
                                                                    value={otp[index] || ""}
                                                                    onChange={(event) =>
                                                                        handleOTPChange(
                                                                            index,
                                                                            event.target.value
                                                                        )
                                                                    }
                                                                    onKeyDown={(event) =>
                                                                        handleOTPKeyDown(
                                                                            index,
                                                                            event
                                                                        )
                                                                    }
                                                                    onPaste={handleOTPPaste}
                                                                    aria-label={`OTP digit ${index + 1}`}
                                                                    className="h-12 min-w-0 flex-1 rounded-lg border border-[#E3E3D9] bg-[#F5F3EC] text-center text-lg font-semibold text-[#244638] outline-none transition focus:border-[#568568] focus:ring-2 focus:ring-[#568568]/10 sm:h-14"
                                                                />
                                                            )
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap gap-3">
                                                    <button
                                                        type="button"
                                                        onClick={handleVerifyOTP}
                                                        disabled={
                                                            isVerifyingOTP ||
                                                            isResendingOTP ||
                                                            otp.length !== 6
                                                        }
                                                        className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#244638] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#193629] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                                                    >
                                                        {isVerifyingOTP
                                                            ? "Verifying..."
                                                            : "Verify email"}
                                                        <ShieldCheck size={17} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={handleResendOTP}
                                                        disabled={
                                                            isResendingOTP ||
                                                            isVerifyingOTP ||
                                                            isSendingOTP ||
                                                            !formData.email
                                                        }
                                                        className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-[#568568] px-7 py-4 text-sm font-semibold text-[#355D49] transition hover:bg-[#E8F0E9] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                                                    >
                                                        {isResendingOTP
                                                            ? "Resending..."
                                                            : "Resend OTP"}
                                                        <Mail size={17} />
                                                    </button>
                                                </div>

                                                <p className="text-xs leading-6 text-[#929B93]">
                                                    The verification code expires after
                                                    10 minutes.
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {isEmailVerified && (
                                    <>
                                        <div className="rounded-lg border border-[#DCE8DD] bg-[#F4F8F3] px-4 py-3">
                                            <div className="flex items-center gap-2 text-sm font-semibold text-[#355D49]">
                                                <ShieldCheck size={17} />
                                                Email address verified
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="message"
                                                className="mb-2 block text-sm font-semibold text-[#34443B]"
                                            >
                                                Your message
                                            </label>

                                            <textarea
                                                id="message"
                                                name="message"
                                                rows={6}
                                                value={formData.message}
                                                onChange={(event) =>
                                                    handleChange(
                                                        "message",
                                                        event.target.value
                                                    )
                                                }
                                                placeholder="Tell us how we can help..."
                                                aria-invalid={!!errors.message}
                                                aria-describedby={
                                                    errors.message
                                                        ? "message-error"
                                                        : undefined
                                                }
                                                className={`${inputClassName} resize-y`}
                                            />

                                            {errors.message && (
                                                <p
                                                    id="message-error"
                                                    className="mt-2 text-xs text-red-600"
                                                >
                                                    {errors.message}
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#244638] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#193629] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                                        >
                                            {isSubmitting
                                                ? "Sending..."
                                                : "Send message"}
                                            <Send size={16} />
                                        </button>

                                        <p className="text-xs leading-6 text-[#929B93]">
                                            Your message will be sent to the
                                            JaggaPoint support team.
                                        </p>
                                    </>
                                )}
                            </form>
                        </div>
                    )}
                </div>
            </section>

            {/* FAQs */}
            <section className="border-t border-[#E3E3D9] bg-[#E8F0E9]/50">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.65fr_1.35fr] lg:px-16 lg:py-24">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
                            Common questions
                        </p>

                        <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                            Before you reach out.
                        </h2>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-[#78847C]">
                            You might find the information you need right here.
                        </p>
                    </div>

                    <div className="divide-y divide-[#D5DFD5] border-y border-[#D5DFD5]">
                        {faqs.map((faq, index) => (
                            <details key={faq.question} className="group py-6">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left [&::-webkit-details-marker]:hidden">
                                    <span className="flex gap-5 text-sm font-semibold leading-6 text-[#244638] sm:text-base">
                                        <span className="font-serif text-lg italic text-[#B88755]">
                                            0{index + 1}
                                        </span>
                                        {faq.question}
                                    </span>

                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#CBA477] text-[#355D49] transition group-open:rotate-45">
                                        <span className="text-xl font-light">+</span>
                                    </span>
                                </summary>

                                <p className="ml-10 mt-5 max-w-2xl text-sm leading-7 text-[#78847C]">
                                    {faq.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-[#193629] px-6 py-20 text-center text-white sm:px-10">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#CBA477]">
                    <Building2 size={23} />
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#CBA477]">
                    Your next opportunity
                </p>

                <h2 className="mx-auto mt-5 max-w-2xl font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
                    The right land could be closer than you think.
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60">
                    Explore land listings and take the next step with greater
                    clarity.
                </p>

                <Link
                    href="/properties"
                    className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#CBA477] px-7 py-3.5 text-sm font-semibold text-[#193629] transition hover:bg-[#E0C39C]"
                >
                    Explore land
                    <ArrowRight size={16} />
                </Link>
            </section>
        </main>
    );
}

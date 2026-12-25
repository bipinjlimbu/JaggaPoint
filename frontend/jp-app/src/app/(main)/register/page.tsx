"use client";

import {
    useState,
    useEffect,
    type ChangeEvent,
    type FormEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, MapPin, ShieldCheck } from "lucide-react";
import { registerUser } from "@/services/authService";
import RegisterSkeleton from "@/components/skeleton/auth/RegisterSkeleton";
import { useToast } from "@/components/toast/ToastProvider";
import type { RegisterPayload, RegisterErrors } from "@/types/auth";
import FooterLogo from "@/images/FooterLogo.png";
import { getAuthStatus } from "@/lib/authStatus";

const initialForm: RegisterPayload = {
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirm_password: "",
    phone: "",
    profile_picture: null,
};

export default function RegisterPage() {
    const router = useRouter();
    const { showToast } = useToast();

    const [pageReady, setPageReady] = useState(false);
    const [form, setForm] = useState<RegisterPayload>({ ...initialForm });
    const [errors, setErrors] = useState<RegisterErrors>({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        if (getAuthStatus()) {
            showToast(
                "You are already logged in, so you are not allowed to access this page.",
                "error"
            );

            router.replace("/");
            return;
        }

        setPageReady(true);
    }, [router, showToast]);

    const inputClass =
        "w-full rounded-xl border border-[#E3E3D9] bg-white px-4 py-3 text-sm text-[#244638] outline-none transition placeholder:text-[#A0A9A2] focus:border-[#568568] focus:ring-2 focus:ring-[#E8F0E9]";

    const labelClass =
        "mb-2 block text-sm font-semibold text-[#34443B]";

    const handleChange = (
        event: ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: undefined,
        }));
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] ?? null;

        setForm((previous) => ({
            ...previous,
            profile_picture: file,
        }));

        setErrors((previous) => ({
            ...previous,
            profile_picture: undefined,
        }));
    };

    const fieldError = (field: string) => {
        const error = errors[field];

        if (!error) return null;

        const message = Array.isArray(error) ? error.join(" ") : error;

        return (
            <p className="mt-1.5 text-xs text-red-600" role="alert">
                {message}
            </p>
        );
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setErrors({});
        setLoading(true);

        try {
            const response = await registerUser(form);

            const successMessage =
                response.message ||
                "Your account has been created successfully.";

            showToast(successMessage, "success");

            setForm({ ...initialForm });

            window.setTimeout(() => {
                router.push("/login");
            }, 1500);
        } catch (error: unknown) {
            const response =
                error && typeof error === "object"
                    ? (error as Record<string, unknown>)
                    : {};

            const backendErrors: RegisterErrors = {};
            const reservedKeys = [
                "status",
                "detail",
                "message",
                "error",
                "non_field_errors",
            ];

            Object.entries(response).forEach(([key, value]) => {
                if (reservedKeys.includes(key)) return;

                if (typeof value === "string") {
                    backendErrors[key] = value;
                } else if (
                    Array.isArray(value) &&
                    value.every((item) => typeof item === "string")
                ) {
                    backendErrors[key] = value;
                }
            });

            setErrors(backendErrors);

            const nonFieldErrors = response.non_field_errors;
            let globalError = "";

            if (Array.isArray(nonFieldErrors)) {
                globalError = nonFieldErrors.join(" ");
            } else if (typeof nonFieldErrors === "string") {
                globalError = nonFieldErrors;
            } else if (typeof response.detail === "string") {
                globalError = response.detail;
            } else if (typeof response.message === "string") {
                globalError = response.message;
            } else if (typeof response.error === "string") {
                globalError = response.error;
            }

            if (globalError) {
                showToast(globalError, "error");
            } else if (Object.keys(backendErrors).length === 0) {
                showToast(
                    "Unable to create your account. Please try again.",
                    "error"
                );
            }
        } finally {
            setLoading(false);
        }
    };

    if (!pageReady) {
        return <RegisterSkeleton />;
    }

    return (
        <main className="bg-[#F5F3EC] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-[#E3E3D9] bg-white shadow-xl shadow-[#193629]/5 lg:grid-cols-2">
                <section className="relative flex flex-col justify-between overflow-hidden bg-[#193629] p-8 text-white sm:p-12 lg:p-14">
                    <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#568568]/20" />
                    <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#B88755]/15" />

                    <div className="relative">
                        <Link
                            href="/"
                            aria-label="JaggaPoint home"
                            className="inline-flex w-fit items-center"
                        >
                            <Image
                                src={FooterLogo}
                                alt="JaggaPoint"
                                priority
                                className="h-auto w-[150px] object-contain sm:w-[170px]"
                            />
                        </Link>

                        <div className="mt-16 sm:mt-20">
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-[#E8F0E9]">
                                <MapPin size={16} />
                                Your land journey starts here
                            </div>

                            <h1 className="max-w-md text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                                Find your land.
                                <br />
                                Build your future.
                            </h1>

                            <p className="mt-6 max-w-md text-sm leading-7 text-[#D5E2D8] sm:text-base">
                                Discover land opportunities across Nepal.
                                Connect with sellers and take your next step
                                towards owning a piece of your future.
                            </p>
                        </div>
                    </div>

                    <div className="relative mt-16 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B88755]/20 text-[#E3BD91]">
                                <ShieldCheck size={23} />
                            </div>

                            <div>
                                <p className="text-base font-semibold">
                                    A better way to discover land.
                                </p>

                                <p className="mt-1 text-sm leading-6 text-[#D5E2D8]">
                                    Create your account to explore listings,
                                    save properties, and connect with sellers.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="p-6 sm:p-10 lg:p-12">
                    <div className="mx-auto max-w-md">
                        <div className="mb-8">
                            <p className="text-sm font-bold tracking-[0.15em] text-[#568568]">
                                GET STARTED
                            </p>

                            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#193629]">
                                Create your account
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-[#78847C]">
                                Enter your details to join JaggaPoint and
                                explore land opportunities across Nepal.
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                            noValidate
                        >
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="first_name"
                                        className={labelClass}
                                    >
                                        First name
                                    </label>

                                    <input
                                        id="first_name"
                                        name="first_name"
                                        type="text"
                                        autoComplete="given-name"
                                        value={form.first_name}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="First name"
                                    />

                                    {fieldError("first_name")}
                                </div>

                                <div>
                                    <label
                                        htmlFor="last_name"
                                        className={labelClass}
                                    >
                                        Last name
                                    </label>

                                    <input
                                        id="last_name"
                                        name="last_name"
                                        type="text"
                                        autoComplete="family-name"
                                        value={form.last_name}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="Last name"
                                    />

                                    {fieldError("last_name")}
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="username"
                                    className={labelClass}
                                >
                                    Username
                                </label>

                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    autoComplete="username"
                                    value={form.username}
                                    onChange={handleChange}
                                    className={inputClass}
                                    placeholder="Choose a username"
                                />

                                {fieldError("username")}
                            </div>

                            <div>
                                <label htmlFor="email" className={labelClass}>
                                    Email address
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className={inputClass}
                                    placeholder="you@example.com"
                                />

                                {fieldError("email")}
                            </div>

                            <div>
                                <label htmlFor="phone" className={labelClass}>
                                    Phone number
                                </label>

                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    value={form.phone ?? ""}
                                    onChange={handleChange}
                                    className={inputClass}
                                    placeholder="Enter your phone number"
                                />

                                {fieldError("phone")}
                            </div>

                            <div>
                                <label
                                    htmlFor="profile_picture"
                                    className={labelClass}
                                >
                                    Profile picture{" "}
                                    <span className="font-normal text-[#A0A9A2]">
                                        (optional)
                                    </span>
                                </label>

                                <input
                                    id="profile_picture"
                                    name="profile_picture"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="block w-full rounded-xl border border-[#E3E3D9] bg-white text-sm text-[#78847C] file:mr-4 file:border-0 file:bg-[#E8F0E9] file:px-4 file:py-3 file:font-semibold file:text-[#244638] hover:file:bg-[#DCE9DE]"
                                />

                                {form.profile_picture && (
                                    <p className="mt-2 text-xs text-[#78847C]">
                                        Selected: {form.profile_picture.name}
                                    </p>
                                )}

                                {fieldError("profile_picture")}
                            </div>

                            <div>
                                <label
                                    htmlFor="password"
                                    className={labelClass}
                                >
                                    Password
                                </label>

                                <div className="relative">
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="new-password"
                                        value={form.password}
                                        onChange={handleChange}
                                        className={`${inputClass} pr-20`}
                                        placeholder="Create a password"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword((previous) => !previous)
                                        }
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                        className="absolute inset-y-0 right-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#568568] transition hover:text-[#244638]"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={16} />
                                        ) : (
                                            <Eye size={16} />
                                        )}
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>

                                {fieldError("password")}
                            </div>

                            <div>
                                <label
                                    htmlFor="confirm_password"
                                    className={labelClass}
                                >
                                    Confirm password
                                </label>

                                <div className="relative">
                                    <input
                                        id="confirm_password"
                                        name="confirm_password"
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        autoComplete="new-password"
                                        value={form.confirm_password}
                                        onChange={handleChange}
                                        className={`${inputClass} pr-20`}
                                        placeholder="Enter your password again"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                (previous) => !previous
                                            )
                                        }
                                        aria-label={
                                            showConfirmPassword
                                                ? "Hide confirm password"
                                                : "Show confirm password"
                                        }
                                        className="absolute inset-y-0 right-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#568568] transition hover:text-[#244638]"
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff size={16} />
                                        ) : (
                                            <Eye size={16} />
                                        )}
                                        {showConfirmPassword ? "Hide" : "Show"}
                                    </button>
                                </div>

                                {fieldError("confirm_password")}
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-full bg-[#244638] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#193629] focus:outline-none focus:ring-2 focus:ring-[#568568] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading
                                    ? "Creating account..."
                                    : "Create account"}
                            </button>
                        </form>

                        <p className="mt-7 text-center text-sm text-[#78847C]">
                            Already have an account?{" "}
                            <Link
                                href="/login"
                                className="font-semibold text-[#244638] transition hover:text-[#568568]"
                            >
                                Sign in
                            </Link>
                        </p>

                        <p className="mt-5 text-center text-xs leading-5 text-[#A0A9A2]">
                            By creating an account, you agree to use
                            JaggaPoint responsibly and provide accurate
                            information.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Camera, X, UserRound, Mail, Phone, AtSign } from "lucide-react";

import type {
    ProfileFormErrors,
    ProfileUpdatePayload,
    ProfileUser,
} from "@/types/profile";

import { updateProfile } from "@/services/profileService";

type ProfileFormProps = {
    user: ProfileUser;
    apiBaseUrl: string;
    onClose: () => void;
    onUpdated: (user: ProfileUser) => void;
};

function getFieldError(
    errors: ProfileFormErrors,
    field: string,
): string | undefined {
    const error = errors[field];

    if (Array.isArray(error)) return error.join(" ");
    if (typeof error === "string" && error.trim()) return error;

    return undefined;
}

function parseServerErrors(error: unknown): {
    errors: ProfileFormErrors;
    message: string;
} {
    if (typeof error !== "object" || error === null) {
        return {
            errors: {},
            message: "Something went wrong. Please try again.",
        };
    }

    const response = error as Record<string, unknown>;
    const errors: ProfileFormErrors = {};

    for (const [key, value] of Object.entries(response)) {
        if (key === "status") continue;

        if (
            typeof value === "string" ||
            (Array.isArray(value) &&
                value.every((item) => typeof item === "string"))
        ) {
            errors[key] = value as string | string[];
        }
    }

    const message =
        (typeof response.detail === "string" && response.detail) ||
        (typeof response.message === "string" && response.message) ||
        "Unable to update your profile.";

    return { errors, message };
}

export default function ProfileForm({
    user,
    apiBaseUrl,
    onClose,
    onUpdated,
}: ProfileFormProps) {
    const [username, setUsername] = useState(user.username ?? "");
    const [firstName, setFirstName] = useState(user.first_name ?? "");
    const [lastName, setLastName] = useState(user.last_name ?? "");
    const [email, setEmail] = useState(user.email ?? "");
    const [phone, setPhone] = useState(user.phone ?? "");
    const [profilePicture, setProfilePicture] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [errors, setErrors] = useState<ProfileFormErrors>({});
    const [generalError, setGeneralError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (!profilePicture) {
            setPreviewUrl(null);
            return;
        }

        const objectUrl = URL.createObjectURL(profilePicture);
        setPreviewUrl(objectUrl);

        return () => URL.revokeObjectURL(objectUrl);
    }, [profilePicture]);

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape" && !isSaving) {
                onClose();
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isSaving, onClose]);

    const currentPicture =
        typeof user.profile_picture === "string"
            ? user.profile_picture.startsWith("http")
                ? user.profile_picture
                : `${apiBaseUrl}${user.profile_picture}`
            : null;

    const displayedPicture = previewUrl || currentPicture;

    const inputClassName =
        "mt-2 w-full border border-[#E3E3D9] bg-white px-4 py-3 text-sm text-[#193629] outline-none transition placeholder:text-[#A0A99F] focus:border-[#568568] focus:ring-2 focus:ring-[#568568]/15 disabled:cursor-not-allowed disabled:bg-[#F5F3EC]";

    const fieldErrorClassName = "mt-1.5 text-xs font-medium text-red-600";

    function clearFieldError(field: string) {
        setErrors((previous) => ({
            ...previous,
            [field]: "",
        }));

        setGeneralError("");
    }

    function fieldError(field: string) {
        const message = getFieldError(errors, field);

        return message ? (
            <p className={fieldErrorClassName} role="alert">
                {message}
            </p>
        ) : null;
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setErrors({});
        setGeneralError("");

        const payload: ProfileUpdatePayload = {
            username: username.trim(),
            first_name: firstName.trim(),
            last_name: lastName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            profile_picture: profilePicture,
        };

        setIsSaving(true);

        try {
            const response = await updateProfile(payload);
            onUpdated(response.user);
        } catch (error: unknown) {
            const parsed = parseServerErrors(error);

            setErrors(parsed.errors);

            const hasFieldErrors = Object.keys(parsed.errors).some(
                (key) =>
                    key !== "detail" &&
                    key !== "message" &&
                    Boolean(getFieldError(parsed.errors, key)),
            );

            if (!hasFieldErrors) {
                setGeneralError(parsed.message);
            }
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#193629]/55 p-4 backdrop-blur-sm sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !isSaving) {
                    onClose();
                }
            }}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="edit-profile-title"
                className="my-auto w-full max-w-2xl overflow-hidden border border-[#E3E3D9] bg-[#F5F3EC] shadow-2xl"
            >
                <div className="flex items-start justify-between gap-4 border-b border-[#E3E3D9] bg-white px-5 py-5 sm:px-7">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88755]">
                            Account settings / 01
                        </p>

                        <h2
                            id="edit-profile-title"
                            className="mt-2 text-2xl font-semibold tracking-tight text-[#193629]"
                        >
                            Edit your profile
                        </h2>

                        <p className="mt-1 text-sm text-[#78847C]">
                            Keep your personal information up to date.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isSaving}
                        aria-label="Close edit profile form"
                        className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E3E3D9] text-[#78847C] transition hover:bg-[#F5F3EC] hover:text-[#193629] disabled:opacity-50"
                    >
                        <X size={19} />
                    </button>
                </div>

                <form noValidate onSubmit={handleSubmit}>
                    <div className="max-h-[70vh] space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
                        {generalError && (
                            <div
                                role="alert"
                                className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                            >
                                {generalError}
                            </div>
                        )}

                        <div className="flex flex-col items-center border border-[#E3E3D9] bg-white p-6">
                            <div className="relative">
                                {displayedPicture ? (
                                    <img
                                        src={displayedPicture}
                                        alt="Profile preview"
                                        className="h-24 w-24 rounded-full border-4 border-[#E8F0E9] bg-[#E8F0E9] object-cover"
                                    />
                                ) : (
                                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#E8F0E9] bg-[#E8F0E9] text-3xl font-semibold uppercase text-[#244638]">
                                        {(firstName || username).charAt(0) || "U"}
                                    </div>
                                )}

                                <div className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#244638] text-white">
                                    <Camera size={14} />
                                </div>
                            </div>

                            <label
                                htmlFor="profile_picture"
                                className="mt-4 cursor-pointer border border-[#244638] px-5 py-2.5 text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9]"
                            >
                                Change profile picture
                            </label>

                            <input
                                id="profile_picture"
                                name="profile_picture"
                                type="file"
                                accept="image/*"
                                disabled={isSaving}
                                onChange={(event) => {
                                    const file = event.target.files?.[0] ?? null;
                                    setProfilePicture(file);
                                    clearFieldError("profile_picture");
                                }}
                                className="sr-only"
                            />

                            <p className="mt-2 text-xs text-[#78847C]">
                                Choose an image from your device.
                            </p>

                            {fieldError("profile_picture")}
                        </div>

                        <div>
                            <div className="mb-5">
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B88755]">
                                    01 / Personal information
                                </p>

                                <h3 className="mt-1 text-lg font-semibold text-[#193629]">
                                    Your details
                                </h3>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="first_name"
                                        className="text-sm font-semibold text-[#34443B]"
                                    >
                                        First name
                                    </label>

                                    <input
                                        id="first_name"
                                        name="first_name"
                                        type="text"
                                        autoComplete="given-name"
                                        value={firstName}
                                        onChange={(event) => {
                                            setFirstName(event.target.value);
                                            clearFieldError("first_name");
                                        }}
                                        disabled={isSaving}
                                        className={inputClassName}
                                        placeholder="Enter first name"
                                        aria-invalid={Boolean(getFieldError(errors, "first_name"))}
                                    />

                                    {fieldError("first_name")}
                                </div>

                                <div>
                                    <label
                                        htmlFor="last_name"
                                        className="text-sm font-semibold text-[#34443B]"
                                    >
                                        Last name
                                    </label>

                                    <input
                                        id="last_name"
                                        name="last_name"
                                        type="text"
                                        autoComplete="family-name"
                                        value={lastName}
                                        onChange={(event) => {
                                            setLastName(event.target.value);
                                            clearFieldError("last_name");
                                        }}
                                        disabled={isSaving}
                                        className={inputClassName}
                                        placeholder="Enter last name"
                                        aria-invalid={Boolean(getFieldError(errors, "last_name"))}
                                    />

                                    {fieldError("last_name")}
                                </div>

                                <div>
                                    <label
                                        htmlFor="username"
                                        className="text-sm font-semibold text-[#34443B]"
                                    >
                                        Username
                                    </label>

                                    <div className="relative">
                                        <AtSign
                                            size={16}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#78847C]"
                                        />

                                        <input
                                            id="username"
                                            name="username"
                                            type="text"
                                            autoComplete="username"
                                            value={username}
                                            onChange={(event) => {
                                                setUsername(event.target.value);
                                                clearFieldError("username");
                                            }}
                                            disabled={isSaving}
                                            className={`${inputClassName} pl-10`}
                                            placeholder="Enter username"
                                            aria-invalid={Boolean(getFieldError(errors, "username"))}
                                        />
                                    </div>

                                    {fieldError("username")}
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="text-sm font-semibold text-[#34443B]"
                                    >
                                        Email address
                                    </label>

                                    <div className="relative">
                                        <Mail
                                            size={16}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#78847C]"
                                        />

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            value={email}
                                            onChange={(event) => {
                                                setEmail(event.target.value);
                                                clearFieldError("email");
                                            }}
                                            disabled={isSaving}
                                            className={`${inputClassName} pl-10`}
                                            placeholder="Enter email address"
                                            aria-invalid={Boolean(getFieldError(errors, "email"))}
                                        />
                                    </div>

                                    {fieldError("email")}
                                </div>

                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="phone"
                                        className="text-sm font-semibold text-[#34443B]"
                                    >
                                        Phone number
                                    </label>

                                    <div className="relative">
                                        <Phone
                                            size={16}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#78847C]"
                                        />

                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            autoComplete="tel"
                                            value={phone}
                                            onChange={(event) => {
                                                setPhone(event.target.value);
                                                clearFieldError("phone");
                                            }}
                                            disabled={isSaving}
                                            className={`${inputClassName} pl-10`}
                                            placeholder="Enter phone number"
                                            aria-invalid={Boolean(getFieldError(errors, "phone"))}
                                        />
                                    </div>

                                    {fieldError("phone")}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col-reverse gap-3 border-t border-[#E3E3D9] bg-white px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSaving}
                            className="border border-[#DCDDD2] bg-white px-6 py-3 text-sm font-semibold text-[#526157] transition hover:bg-[#F5F3EC] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isSaving}
                            className="inline-flex items-center justify-center gap-2 bg-[#244638] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#193629] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSaving && (
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                            )}

                            {isSaving ? "Saving changes..." : "Save changes"}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}

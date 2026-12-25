"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
    AlertTriangle,
    LoaderCircle,
    Trash2,
    X,
} from "lucide-react";

interface ConfirmationModalProps {
    isOpen: boolean;
    title?: string;
    description?: string;
    itemName?: string;
    confirmText?: string;
    isDeleting?: boolean;
    buttonColor?: string;
    buttonHoverColor?: string;
    iconBackgroundColor?: string;
    iconColor?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ConfirmationModal({
    isOpen,
    title = "Are you sure?",
    description = "Please confirm that you want to continue.",
    itemName,
    confirmText = "Confirm",
    isDeleting = false,
    buttonColor = "bg-[#244638]",
    buttonHoverColor = "hover:bg-[#193629]",
    iconBackgroundColor = "bg-[#F1E7D9]",
    iconColor = "text-[#94683D]",
    onConfirm,
    onCancel,
}: ConfirmationModalProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape" && !isDeleting) {
                onCancel();
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, isDeleting, onCancel]);

    if (!mounted || !isOpen) {
        return null;
    }

    return createPortal(
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#193629]/50 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (
                    event.target === event.currentTarget &&
                    !isDeleting
                ) {
                    onCancel();
                }
            }}
        >
            <section
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirmation-modal-title"
                aria-describedby="confirmation-modal-description"
                className="w-full max-w-md rounded-3xl border border-[#E3E3D9] bg-white p-6 shadow-2xl sm:p-7"
            >
                <div className="flex items-start justify-between gap-4">
                    <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconBackgroundColor} ${iconColor}`}
                    >
                        <AlertTriangle size={23} strokeWidth={2} />
                    </div>

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={isDeleting}
                        aria-label="Close confirmation"
                        className="rounded-full p-2 text-[#78847C] transition hover:bg-[#E8F0E9] hover:text-[#244638] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <X size={19} />
                    </button>
                </div>

                <h2
                    id="confirmation-modal-title"
                    className="mt-5 text-xl font-bold tracking-tight text-[#193629]"
                >
                    {title}
                </h2>

                <p
                    id="confirmation-modal-description"
                    className="mt-2 text-sm leading-6 text-[#78847C]"
                >
                    {description}
                </p>

                {itemName && (
                    <div className="mt-4 rounded-2xl border border-[#E3E3D9] bg-[#F5F3EC] px-4 py-3">
                        <p className="break-words text-sm font-semibold text-[#34443B]">
                            {itemName}
                        </p>
                    </div>
                )}

                <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={isDeleting}
                        className="rounded-full border border-[#244638] bg-white px-6 py-3 text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isDeleting}
                        className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${buttonColor} ${buttonHoverColor}`}
                    >
                        {isDeleting ? (
                            <>
                                <LoaderCircle
                                    size={16}
                                    className="animate-spin"
                                />
                                Processing...
                            </>
                        ) : (
                            <>
                                <Trash2 size={16} />
                                {confirmText}
                            </>
                        )}
                    </button>
                </div>
            </section>
        </div>,
        document.body
    );
}
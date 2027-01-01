import type {
    DashboardRole,
    DashboardNavItem,
} from "@/types/dashboard";

export const dashboardNavigation: Record<
    DashboardRole,
    DashboardNavItem[]
> = {
    ADMIN: [
        {
            label: "Overview",
            href: "/dashboard/admin",
            icon: "layout-dashboard",
        },
        {
            label: "User Management",
            href: "/dashboard/admin/users",
            icon: "users",
        },
        {
            label: "Land Listings",
            href: "/dashboard/admin/properties",
            icon: "map",
        },
        {
            label: "Pending Listings",
            href: "/dashboard/admin/pending-properties",
            icon: "clock",
        },
        {
            label: "Reports & Analytics",
            href: "/dashboard/admin/reports",
            icon: "chart-no-axes-combined",
        },
        {
            label: "Reported Listings",
            href: "/dashboard/admin/reported-properties",
            icon: "alert-triangle",
        },
    ],

    USER: [
        {
            label: "Overview",
            href: "/dashboard/user",
            icon: "layout-dashboard",
        },
        {
            label: "My Listings",
            href: "/dashboard/user/my-properties",
            icon: "map",
        },
        {
            label: "Saved Properties",
            href: "/dashboard/user/saved-properties",
            icon: "bookmark",
        },
        {
            label: "Profile Settings",
            href: "/dashboard/user/profile",
            icon: "user-round",
        },
    ],
};
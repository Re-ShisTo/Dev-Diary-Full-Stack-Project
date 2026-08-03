import {
    Users,
    MessageSquare,
    FileCode2,
} from "lucide-react";

export const STATS = [
    {
        title: "Total Posts",
        value: "1,284",
        percentage: "+12%",
        badgeColor: "bg-emerald-100 text-emerald-600",
        icon: FileCode2,
    },
    {
        title: "Total Users",
        value: "8,432",
        percentage: "+5%",
        badgeColor: "bg-emerald-100 text-emerald-600",
        icon: Users,
    },
    {
        title: "Total Comments",
        value: "42,910",
        percentage: "0%",
        badgeColor: "bg-gray-100 text-gray-500",
        icon: MessageSquare,
    },
];

export const RECENT_POSTS = [
    {
        id: 1,
        title: "Optimizing React for Sc...",
        author: "Jane Doe",
        initials: "JD",
        avatarBg: "bg-sky-100 text-sky-600",
        date: "Oct 24, 2023",
        status: "PUBLISHED",
        statusBg: "bg-emerald-100 text-emerald-600",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=100&auto=format&fit=crop&q=60",
    },
    {
        id: 2,
        title: "Next.js 14 Server Action...",
        author: "Mark Smith",
        initials: "MS",
        avatarBg: "bg-sky-100 text-sky-600",
        date: "Oct 23, 2023",
        status: "DRAFT",
        statusBg: "bg-amber-100 text-amber-600",
        image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=100&auto=format&fit=crop&q=60",
    },
    {
        id: 3,
        title: "Mastering Tailwind CSS ...",
        author: "Alex Rivera",
        initials: "AR",
        avatarBg: "bg-sky-100 text-sky-600",
        date: "Oct 22, 2023",
        status: "PUBLISHED",
        statusBg: "bg-emerald-100 text-emerald-600",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=100&auto=format&fit=crop&q=60",
    },
    {
        id: 4,
        title: "Securing Your API Endpoints...",
        author: "Sarah Bloom",
        initials: "SB",
        avatarBg: "bg-sky-100 text-sky-600",
        date: "Oct 21, 2023",
        status: "PUBLISHED",
        statusBg: "bg-emerald-100 text-emerald-600",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=100&auto=format&fit=crop&q=60",
    },
];
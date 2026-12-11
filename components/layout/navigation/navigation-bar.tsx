"use client";

import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const navigationItems = [
    {
        name: "Services",
        href: "/services",
    },
    {
        name: "About",
        href: "/about",
    },
    { name: "Products", href: "/products" },
];
const docsItem = { name: "Docs", href: "/docs" };

export default function Navbar() {
    const pathname = usePathname();

    function navigationLink(item: (typeof navigationItems)[number], display: string) {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
            <Link
                key={item.name}
                href={item.href}
                aria-current={pathname === item.href ? "page" : isActive ? "location" : undefined}
                className={`${display} min-h-11 items-center rounded-lg px-2 text-xs font-medium outline-none transition focus-visible:ring-2
                    focus-visible:ring-green-500 sm:px-3 sm:text-sm
                    ${isActive ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/5 hover:text-white"}`}
            >
                {item.name}
            </Link>
        );
    }

    return (
        <header className="fixed inset-x-3 top-3 z-50 sm:inset-x-6">
            <nav
                aria-label="Primary navigation"
                className="
                    mx-auto flex h-14 w-full max-w-5xl
                    items-center justify-between
                    rounded-2xl border border-white/10
                    bg-gray-950/80 px-3
                    shadow-lg shadow-black/10
                    backdrop-blur-xl
                    sm:h-16 sm:px-5
                "
            >
                <Link
                    href="/"
                    aria-label="Third Generation Studios home"
                    className="
                        flex shrink-0 items-center gap-2
                        rounded-lg outline-none transition
                        hover:opacity-80
                        focus-visible:ring-2
                        focus-visible:ring-green-500
                        focus-visible:ring-offset-2
                        focus-visible:ring-offset-gray-950
                    "
                >
                    <Image
                        src="/tgs/tgs_asset.png"
                        alt=""
                        width={2156}
                        height={729}
                        priority
                        className="h-auto w-[5.5rem] object-contain min-[380px]:w-32 sm:w-36 md:w-48"
                    />
                </Link>

                <div className="flex items-center gap-1 sm:gap-2">
                    <DropdownMenu modal={false}>
                        <DropdownMenuTrigger
                            aria-label="More pages"
                            className="grid size-11 place-items-center rounded-lg text-gray-300 outline-none hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-green-500 sm:hidden"
                        >
                            <Menu aria-hidden="true" className="size-5" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent aria-label="More pages" align="end" sideOffset={10}>
                            {navigationItems.map(({ name, href }) => (
                                <DropdownMenuItem key={href} asChild className="min-h-11">
                                    <Link href={href} aria-current={pathname === href ? "page" : undefined}>{name}</Link>
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                    {navigationItems.map((item) => navigationLink(item, "hidden sm:inline-flex"))}
                    {navigationLink(docsItem, "inline-flex")}

                    <Link
                        href="/contact-us"
                        className="
                            ml-1 inline-flex min-h-11 items-center
                            justify-center rounded-xl
                            bg-green-600 px-3 py-2
                            text-xs font-semibold text-white
                            shadow-sm outline-none transition
                            hover:bg-green-500
                            focus-visible:ring-2
                            focus-visible:ring-green-400
                            focus-visible:ring-offset-2
                            focus-visible:ring-offset-gray-950
                            sm:ml-2 sm:px-5 sm:text-sm
                        "
                    >
                        <span className="sm:hidden">Contact</span>

                        <span className="hidden sm:inline">Get in touch</span>
                    </Link>
                </div>
            </nav>
        </header>
    );
}

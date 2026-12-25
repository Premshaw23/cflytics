"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
    ArrowRight,
    BarChart2,
    GitCompare,
    Search,
    Target,
    Trophy,
    User,
    LogOut,
    LayoutDashboard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { MobileNav } from "@/components/shared/MobileNav";
import { siteConfig } from "@/config/site";
import { useAuth } from "@/lib/store/useAuth";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const features = [
    {
        title: "Performance analytics",
        description: "Review rating history, submission results, streaks, and contest performance.",
        icon: BarChart2,
    },
    {
        title: "Problem recommendations",
        description: "Find problems suited to your rating and identify topics that need more practice.",
        icon: Target,
    },
    {
        title: "Contest tracking",
        description: "Monitor upcoming contests and review your past Codeforces results.",
        icon: Trophy,
    },
    {
        title: "Profile comparison",
        description: "Compare ratings, activity, and solved problems for two Codeforces profiles.",
        icon: GitCompare,
    },
];

export default function LandingPage() {
    const [handle, setHandle] = useState("");
    const router = useRouter();
    const { status: authStatus, user: authUser, logout } = useAuth();
    const isConnected = authStatus === "connected" && !!authUser;

    const submitSearch = (event: React.FormEvent) => {
        event.preventDefault();
        const value = handle.trim();
        if (value) router.push(`/profile/${encodeURIComponent(value)}`);
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="flex items-center gap-2.5" aria-label="CFlytics home">
                        <Image src="/brand-icon.png" alt="" width={36} height={36} className="rounded-lg" priority />
                        <span className="font-semibold tracking-tight">CFlytics</span>
                    </Link>

                    <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
                        <Link href="/problems" className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                            Problems
                        </Link>
                        <Link href="/contests" className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                            Contests
                        </Link>
                        <Link href="/compare" className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                            Compare
                        </Link>
                        <Link href="/dashboard" className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                            Dashboard
                        </Link>
                    </nav>

                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        {authStatus === "loading" ? (
                            <div className="h-9 w-20 animate-pulse rounded-md bg-muted" />
                        ) : isConnected ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="sm" className="max-w-36 gap-2">
                                        <User className="h-4 w-4" />
                                        <span className="truncate">{authUser.handle}</span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56">
                                    <DropdownMenuLabel>
                                        <div className="text-xs text-muted-foreground">Connected account</div>
                                        <div className="truncate">@{authUser.handle}</div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href="/dashboard"><LayoutDashboard className="mr-2 h-4 w-4" />Dashboard</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`/profile/${authUser.handle}`}><User className="mr-2 h-4 w-4" />Profile</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="text-red-600" onClick={() => logout()}>
                                        <LogOut className="mr-2 h-4 w-4" />Log out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <>
                                <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
                                    <Link href="/dashboard">Guest mode</Link>
                                </Button>
                                <Button size="sm" asChild>
                                    <Link href="/connect">Connect</Link>
                                </Button>
                            </>
                        )}
                        <MobileNav items={[
                            { title: "Problems", href: "/problems" },
                            { title: "Contests", href: "/contests" },
                            { title: "Dashboard", href: "/dashboard" },
                            { title: "Compare", href: "/compare" },
                            { title: "About", href: "/about" },
                        ]} />
                    </div>
                </div>
            </header>

            <main>
                <section className="relative overflow-hidden border-b border-border/70">
                    <div className="pointer-events-none absolute -right-40 top-8 h-120 w-120 rounded-full bg-primary/5 blur-3xl" />
                    <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 lg:px-8 lg:py-24">
                        <div className="max-w-2xl">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                Codeforces performance workspace
                            </div>
                            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-[3.65rem]">
                                Practice with purpose.
                                <span className="mt-1 block text-primary">Improve with clarity.</span>
                            </h1>
                            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                                Make sense of your Codeforces history, spot the topics to work on, and choose your next problem with confidence.
                            </p>

                            <form onSubmit={submitSearch} className="mt-8 max-w-xl" role="search">
                                <label htmlFor="landing-profile-search" className="mb-2 block text-sm font-medium">
                                    Start with a Codeforces handle
                                </label>
                                <div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-2 shadow-sm sm:flex-row">
                                    <div className="relative flex-1">
                                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                        <input
                                            id="landing-profile-search"
                                            value={handle}
                                            onChange={(event) => setHandle(event.target.value)}
                                            placeholder="Enter handle"
                                            className="h-11 w-full bg-transparent pl-9 pr-3 text-sm outline-none"
                                        />
                                    </div>
                                    <Button type="submit" className="h-11 rounded-lg px-5">
                                        View profile
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </form>

                            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                                <span>Rating history</span>
                                <span aria-hidden="true" className="text-primary/60">/</span>
                                <span>Submission patterns</span>
                                <span aria-hidden="true" className="text-primary/60">/</span>
                                <span>Topic focus</span>
                            </div>
                        </div>

                        <div className="mx-auto w-full max-w-2xl rounded-2xl border border-border/80 bg-card p-2.5 shadow-2xl shadow-primary/10 sm:p-3">
                            <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                                <Image
                                    src="/dashboard-preview.png"
                                    alt="Preview of the CFlytics analytics dashboard"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 600px"
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex items-center gap-3 px-2 py-3 sm:px-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <BarChart2 className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">Your practice, in perspective</p>
                                    <p className="mt-0.5 text-xs text-muted-foreground">A focused view of progress and activity</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border-b border-border/70 bg-muted/30">
                    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                        <div className="max-w-2xl">
                            <p className="text-sm font-medium text-primary">Built for deliberate practice</p>
                            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">A clearer picture of how you compete</h2>
                            <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
                                Bring the most useful parts of your Codeforces activity together, then use them to guide what comes next.
                            </p>
                        </div>
                        <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                            {features.map((feature, index) => (
                                <Card key={feature.title} className="group rounded-xl border-border/80 bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md">
                                    <CardContent className="p-5 sm:p-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                                <feature.icon className="h-5 w-5" />
                                            </div>
                                            <span className="font-mono text-xs text-muted-foreground/70">0{index + 1}</span>
                                        </div>
                                        <h3 className="mt-6 font-semibold">{feature.title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                    <div className="relative overflow-hidden rounded-2xl bg-[#172624] px-6 py-10 text-white sm:px-10 sm:py-12">
                        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
                        <div className="pointer-events-none absolute -right-8 -top-20 h-56 w-56 rounded-full border border-teal-300/15" />
                        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                            <div className="max-w-2xl">
                                <p className="text-sm font-medium text-teal-300">Make your next session count</p>
                                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Turn insight into your next practice step.</h2>
                                <p className="mt-3 text-sm leading-6 text-white/70">Explore your dashboard or find a problem to work on.</p>
                            </div>
                            <div className="flex shrink-0 flex-wrap gap-3">
                                <Button variant="secondary" asChild>
                                    <Link href="/dashboard">Open dashboard</Link>
                                </Button>
                                <Button className="border border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white" asChild>
                                    <Link href="/problems">Browse problems<ArrowRight className="ml-2 h-4 w-4" /></Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Link href="/" className="font-semibold">CFlytics</Link>
                        <p className="mt-1 text-xs text-muted-foreground">Codeforces analytics and practice tools.</p>
                    </div>
                    <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground" aria-label="Footer navigation">
                        <Link href="/about" className="hover:text-foreground">About</Link>
                        <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
                        <Link href="/contact" className="hover:text-foreground">Contact</Link>
                        <Link href={siteConfig.links.github} target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</Link>
                    </nav>
                </div>
                <p className="mt-8 text-xs text-muted-foreground">© {new Date().getFullYear()} CFlytics</p>
            </footer>
        </div>
    );
}

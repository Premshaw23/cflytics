"use client";

import React, { useState } from 'react';
import { useContests } from '@/lib/hooks/useContests';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatIST } from '@/lib/utils/date-utils';
import { ExternalLink, Search, Trophy, Timer, Calendar, Eye } from 'lucide-react';
import Link from 'next/link';
import { formatContestName } from '@/lib/utils/contest-utils';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { ErrorState } from '@/components/shared/ErrorState';
import { ContestCard } from '@/components/contests/ContestCard';

export default function ContestsClient() {
    const { upcoming, past, isLoading, isError, refetch } = useContests();
    const [searchTerm, setSearchTerm] = useState('');

    if (isError) {
        return <ErrorState onRetry={() => refetch()} />;
    }

    const filteredPast = past.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 50);

    return (
        <div className="space-y-8 pb-12 animate-in fade-in duration-300">
            {/* Header Section */}
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div className="space-y-2">
                    <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Contests</h1>
                    <p className="max-w-2xl text-sm md:text-base leading-relaxed text-muted-foreground">
                        Keep track of upcoming Codeforces rounds and revisit past contests.
                    </p>
                </div>
                <div className="flex flex-wrap gap-2 md:flex-nowrap md:shrink-0">
                    <Button variant="outline" className="h-10 whitespace-nowrap" asChild>
                        <a href="https://calendar.google.com/calendar/embed?src=br1o1n70oe45bd713028362628%40group.calendar.google.com" target="_blank" rel="noopener noreferrer" className="gap-3">
                            <Calendar className="h-4 w-4" /> Add to Calendar
                        </a>
                    </Button>
                    <Button className="h-10 whitespace-nowrap" asChild>
                        <a href="https://codeforces.com/contests" target="_blank" rel="noopener noreferrer" className="gap-3">
                            Official Schedule <ExternalLink className="h-4 w-4" />
                        </a>
                    </Button>
                </div>
            </div>

            <Tabs defaultValue="upcoming" className="space-y-6">
                <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <TabsList className="h-10 w-full justify-start rounded-lg border border-border bg-muted/50 p-1 sm:w-auto">
                        <TabsTrigger value="upcoming" className="h-8 gap-2 rounded-md px-3 text-sm font-medium data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">
                            <Timer className="h-4 w-4" />
                            Upcoming Rounds
                            <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                                {upcoming.length}
                            </span>
                        </TabsTrigger>
                        <TabsTrigger value="past" className="h-8 gap-2 rounded-md px-3 text-sm font-medium data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">
                            <Trophy className="h-4 w-4" />
                            Past Archive
                        </TabsTrigger>
                    </TabsList>

                    <div className="group relative w-full sm:w-72">
                        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
                        <Input
                            placeholder="Search archive..."
                            aria-label="Search contest archive"
                            className="h-10 w-full rounded-lg pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <TabsContent value="upcoming" className="space-y-6 outline-none">
                    {isLoading ? (
                        <div className="flex min-h-[280px] items-center justify-center">
                            <LoadingSpinner label="SYNCING SCHEDULE" />
                        </div>
                    ) : upcoming.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-16 text-center">
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Calendar className="h-7 w-7" />
                            </div>
                            <p className="mb-1 text-lg font-semibold text-foreground">No upcoming contests</p>
                            <p className="text-sm text-muted-foreground">Check the archive for past rounds while you wait.</p>
                        </div>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                            {upcoming.map(contest => (
                                <ContestCard key={contest.id} contest={contest} />
                            ))}
                        </div>
                    )}
                </TabsContent>

                <TabsContent value="past" className="outline-none">
                    <Card className="overflow-hidden rounded-xl border-border bg-card shadow-sm">
                        <div className="overflow-x-auto">
                            <Table className="w-full table-fixed">
                                <TableHeader className="bg-muted/40">
                                    <TableRow className="border-border hover:bg-transparent">
                                        <TableHead className="h-11 w-20 pl-5 text-xs font-medium text-muted-foreground">ID</TableHead>
                                        <TableHead className="h-11 text-xs font-medium text-muted-foreground">Contest</TableHead>
                                        <TableHead className="hidden h-11 w-32 text-xs font-medium text-muted-foreground md:table-cell">Date</TableHead>
                                        <TableHead className="hidden h-11 w-24 text-xs font-medium text-muted-foreground lg:table-cell">Duration</TableHead>
                                        <TableHead className="h-11 w-20 pr-5 text-right text-xs font-medium text-muted-foreground">Details</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {isLoading ? (
                                        Array.from({ length: 8 }).map((_, i) => (
                                            <TableRow key={i} className="border-border">
                                                <TableCell className="pl-5"><div className="h-4 w-12 animate-pulse rounded bg-muted" /></TableCell>
                                                <TableCell><div className="h-4 w-48 max-w-full animate-pulse rounded bg-muted" /></TableCell>
                                                <TableCell className="hidden md:table-cell"><div className="h-4 w-24 animate-pulse rounded bg-muted" /></TableCell>
                                                <TableCell className="hidden lg:table-cell"><div className="h-4 w-16 animate-pulse rounded bg-muted" /></TableCell>
                                                <TableCell className="pr-5"><div className="ml-auto h-8 w-16 animate-pulse rounded bg-muted" /></TableCell>
                                            </TableRow>
                                        ))
                                    ) : filteredPast.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={5} className="h-64 text-center">
                                                <p className="text-sm text-muted-foreground">No contests found. Try a different search.</p>
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        filteredPast.map(contest => (
                                            <TableRow key={contest.id} className="border-border transition-colors hover:bg-muted/40 group">
                                                <TableCell className="pl-5 font-mono text-xs text-muted-foreground">#{contest.id}</TableCell>
                                                <TableCell>
                                                    <Link
                                                        href={`/contests/${contest.id}`}
                                                        className="block truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary"
                                                        title={formatContestName(contest.name, contest.id)}
                                                    >
                                                        {formatContestName(contest.name, contest.id)}
                                                    </Link>
                                                </TableCell>
                                                <TableCell className="hidden whitespace-nowrap text-sm text-muted-foreground md:table-cell">
                                                    {formatIST(contest.startTimeSeconds! * 1000, "MMM dd, yyyy")}
                                                </TableCell>
                                                <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                                                    {Math.floor(contest.durationSeconds / 3600)}h {(contest.durationSeconds % 3600) / 60 > 0 ? `${(contest.durationSeconds % 3600) / 60}m` : ""}
                                                </TableCell>
                                                <TableCell className="pr-5 text-right">
                                                    <Button variant="ghost" size="sm" asChild className="h-8 gap-1.5 px-2 text-xs text-muted-foreground hover:text-primary">
                                                        <Link href={`/contests/${contest.id}`}>
                                                            View <Eye className="h-3.5 w-3.5" />
                                                        </Link>
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}

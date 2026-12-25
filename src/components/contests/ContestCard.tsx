"use client";

import React from "react";
import { formatDistanceToNow } from "date-fns";
import { formatIST } from "@/lib/utils/date-utils";
import { Calendar, Clock, Timer, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ContestCountdown } from "./ContestCountdown";
import { CFContest } from "@/types";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { formatContestName } from "@/lib/utils/contest-utils";
import { motion } from "framer-motion";

interface ContestCardProps {
    contest: CFContest;
    showCountdown?: boolean;
}

export function ContestCard({ contest, showCountdown = true }: ContestCardProps) {
    const startTime = new Date(contest.startTimeSeconds! * 1000);
    const endTime = new Date((contest.startTimeSeconds! + contest.durationSeconds) * 1000);
    const isCoding = contest.phase === "CODING";
    const isBefore = contest.phase === "BEFORE";
    const isFinished = contest.phase === "FINISHED";

    const durationHours = Math.floor(contest.durationSeconds / 3600);
    const durationMinutes = (contest.durationSeconds % 3600) / 60;

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
        >
            <Card className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-xl border-border bg-card transition-all duration-200 hover:border-primary/30 hover:shadow-md",
                isCoding && "border-emerald-500/30"
            )}>
                <div className={cn(
                    "absolute inset-x-0 top-0 h-0.5",
                    isCoding ? "bg-emerald-500" : isBefore ? "bg-primary/50" : "bg-muted"
                )} />

                <CardHeader className="space-y-4 p-5 pb-4">
                    <div className="flex items-center justify-between gap-3">
                        <Badge
                            className={cn(
                                "rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide",
                                isCoding ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" :
                                    isBefore ? "border-primary/20 bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground"
                            )}
                        >
                            {isCoding ? "LIVE" : isBefore ? "UPCOMING" : "FINISHED"}
                        </Badge>
                        <span className="rounded-md border border-border bg-muted/50 px-2 py-1 font-mono text-xs text-muted-foreground">
                            #{contest.id}
                        </span>
                    </div>

                    <Link href={`/contests/${contest.id}`} className="block group/title">
                        <CardTitle className="min-h-[2.75rem] line-clamp-2 text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover/title:text-primary">
                            {formatContestName(contest.name, contest.id)}
                        </CardTitle>
                    </Link>
                </CardHeader>

                <CardContent className="flex-grow space-y-5 px-5 pb-5 pt-0">
                    {isBefore && showCountdown && (
                        <div className="relative flex items-center justify-center overflow-hidden rounded-lg border border-border bg-muted/40 py-3">
                            <ContestCountdown targetTimeSeconds={contest.startTimeSeconds!} />
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-4">
                        <div className="group/item flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover/item:text-primary">
                                <Calendar className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                                <span className="mb-1 block text-xs text-muted-foreground">Starts</span>
                                <span className="text-sm font-medium text-foreground">
                                    {formatIST(startTime, "MMM d, yyyy")} <span className="font-normal text-muted-foreground">at {formatIST(startTime, "HH:mm")} IST</span>
                                </span>
                            </div>
                        </div>

                        <div className="group/item flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover/item:text-primary">
                                <Clock className="h-4 w-4" />
                            </div>
                            <div>
                                <span className="mb-1 block text-xs text-muted-foreground">Duration</span>
                                <span className="text-sm font-medium text-foreground">
                                    {durationHours}h {durationMinutes > 0 && `${durationMinutes}m`}
                                </span>
                            </div>
                        </div>

                        {isCoding && (
                            <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-emerald-700 dark:text-emerald-400">
                                <Timer className="h-4 w-4" />
                                <span className="text-sm font-medium">
                                    Ends in {formatDistanceToNow(endTime, { addSuffix: false })}
                                </span>
                            </div>
                        )}
                    </div>
                </CardContent>

                <CardFooter className="border-t border-border p-0">
                    <Button
                        className={cn(
                            "relative h-11 w-full justify-between overflow-hidden rounded-none px-5 text-sm font-medium transition-colors group/btn",
                            isCoding ? "bg-emerald-600 text-white hover:bg-emerald-700" :
                                isFinished ? "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground" :
                                    "bg-primary text-primary-foreground hover:bg-primary/90"
                        )}
                        asChild
                    >
                        <Link href={`/contests/${contest.id}`}>
                            <span>{isCoding ? "Join contest" : isBefore ? "View contest" : "View results"}</span>
                            <ChevronRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </motion.div>
    );
}

"use client";

import React from "react";
import { useTimer } from "@/context/TimerContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StatsDisplayProps {
  className?: string;
}

export function StatsDisplay({ className }: StatsDisplayProps) {
  const { state, settings } = useTimer();

  const getSessionProgress = () => {
    const currentCycle = Math.floor(
      state.sessionCount / settings.longBreakInterval
    );
    const cycleProgress = state.sessionCount % settings.longBreakInterval;

    return {
      currentCycle: currentCycle + 1,
      cycleProgress: cycleProgress + 1,
      totalCycles: Math.ceil(state.totalSessions / settings.longBreakInterval),
      nextLongBreak: settings.longBreakInterval - cycleProgress,
    };
  };

  const progress = getSessionProgress();

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader className='pb-3'>
        <CardTitle className='text-base sm:text-lg'>Session Progress</CardTitle>
      </CardHeader>
      <CardContent className='space-y-3 sm:space-y-4'>
        <div className='grid grid-cols-2 gap-3 sm:gap-4'>
          <div className='text-center'>
            <div className='text-xl sm:text-2xl font-bold text-primary'>
              {state.totalSessions}
            </div>
            <div className='text-xs sm:text-sm text-muted-foreground'>
              Total Sessions
            </div>
          </div>
          <div className='text-center'>
            <div className='text-xl sm:text-2xl font-bold text-primary'>
              {progress.currentCycle}
            </div>
            <div className='text-xs sm:text-sm text-muted-foreground'>
              Current Cycle
            </div>
          </div>
        </div>

        <div className='space-y-2'>
          <div className='flex justify-between text-xs sm:text-sm'>
            <span>Cycle Progress</span>
            <span>
              {progress.cycleProgress}/{settings.longBreakInterval}
            </span>
          </div>
          <div className='w-full bg-muted rounded-full h-2'>
            <div
              className='bg-primary h-2 rounded-full transition-all duration-300'
              style={{
                width: `${
                  (progress.cycleProgress / settings.longBreakInterval) * 100
                }%`,
              }}
            />
          </div>
        </div>

        {progress.nextLongBreak > 0 && (
          <div className='text-center'>
            <Badge variant='secondary' className='text-xs'>
              {progress.nextLongBreak} session
              {progress.nextLongBreak !== 1 ? "s" : ""} until long break
            </Badge>
          </div>
        )}

        <div className='text-center text-xs sm:text-sm text-muted-foreground'>
          <p>
            Focus time:{" "}
            {Math.floor((state.totalSessions * settings.workDuration) / 60)}h{" "}
            {(state.totalSessions * settings.workDuration) % 60}m
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

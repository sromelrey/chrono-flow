"use client";

import React from "react";
import { useTimer } from "@/context/TimerContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SessionSelectorProps {
  className?: string;
}

export function SessionSelector({ className }: SessionSelectorProps) {
  const { state, setSession, settings } = useTimer();

  const sessions = [
    {
      type: "work" as const,
      label: "Focus",
      color: "bg-red-500",
      duration: settings.workDuration,
    },
    {
      type: "shortBreak" as const,
      label: "Short Break",
      color: "bg-green-500",
      duration: settings.shortBreakDuration,
    },
    {
      type: "longBreak" as const,
      label: "Long Break",
      color: "bg-blue-500",
      duration: settings.longBreakDuration,
    },
  ];

  const handleSessionSelect = (
    sessionType: "work" | "shortBreak" | "longBreak"
  ) => {
    setSession(sessionType);
  };

  return (
    <div
      className={cn(
        "flex items-center justify-center space-x-1 sm:space-x-2",
        className
      )}
    >
      {sessions.map((session) => (
        <Button
          key={session.type}
          variant={
            state.currentSession === session.type ? "default" : "outline"
          }
          size='sm'
          onClick={() => handleSessionSelect(session.type)}
          className={cn(
            "relative text-xs sm:text-sm px-2 sm:px-3",
            state.currentSession === session.type && session.color
          )}
        >
          <div className='flex items-center space-x-1 sm:space-x-2'>
            <span className='hidden sm:inline'>{session.label}</span>
            <span className='sm:hidden'>{session.label.split(" ")[0]}</span>
            <Badge variant='secondary' className='text-xs'>
              {session.duration}m
            </Badge>
          </div>
        </Button>
      ))}
    </div>
  );
}

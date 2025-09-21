"use client";

import React from "react";
import { useTimer } from "@/context/TimerContext";
import { formatTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface TimerDisplayProps {
  className?: string;
}

export function TimerDisplay({ className }: TimerDisplayProps) {
  const { state, settings } = useTimer();

  const getSessionColor = () => {
    switch (state.currentSession) {
      case "work":
        return "text-red-500";
      case "shortBreak":
        return "text-green-500";
      case "longBreak":
        return "text-blue-500";
      default:
        return "text-foreground";
    }
  };

  const getSessionLabel = () => {
    switch (state.currentSession) {
      case "work":
        return "Focus Time";
      case "shortBreak":
        return "Short Break";
      case "longBreak":
        return "Long Break";
      default:
        return "Timer";
    }
  };

  const getProgressPercentage = () => {
    const totalDuration = getTotalDuration();
    const elapsed = totalDuration - state.timeRemaining;
    return (elapsed / totalDuration) * 100;
  };

  const getTotalDuration = () => {
    switch (state.currentSession) {
      case "work":
        return settings.workDuration * 60;
      case "shortBreak":
        return settings.shortBreakDuration * 60;
      case "longBreak":
        return settings.longBreakDuration * 60;
      default:
        return settings.workDuration * 60;
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center space-y-4 sm:space-y-6",
        className
      )}
    >
      {/* Session Info */}
      <div className='text-center space-y-2'>
        <h2
          className={cn("text-xl sm:text-2xl font-semibold", getSessionColor())}
        >
          {getSessionLabel()}
        </h2>
        <div className='flex items-center space-x-3 sm:space-x-4 text-xs sm:text-sm text-muted-foreground'>
          <span>Session {state.sessionCount + 1}</span>
          <span>•</span>
          <span>Total: {state.totalSessions}</span>
        </div>
      </div>

      {/* Timer Circle */}
      <div className='relative'>
        <div className='w-64 h-64 sm:w-80 sm:h-80 rounded-full border-4 sm:border-8 border-muted relative overflow-hidden'>
          {/* Progress Ring */}
          <div
            className='absolute inset-0 rounded-full border-4 sm:border-8 border-transparent'
            style={{
              borderTopColor:
                state.currentSession === "work"
                  ? "#ef4444"
                  : state.currentSession === "shortBreak"
                  ? "#22c55e"
                  : "#3b82f6",
              transform: "rotate(-90deg)",
              background: `conic-gradient(${
                state.currentSession === "work"
                  ? "#ef4444"
                  : state.currentSession === "shortBreak"
                  ? "#22c55e"
                  : "#3b82f6"
              } ${getProgressPercentage() * 3.6}deg, transparent 0deg)`,
            }}
          />

          {/* Timer Display */}
          <div className='absolute inset-0 flex items-center justify-center bg-background rounded-full m-1 sm:m-2'>
            <div className='text-center'>
              <div
                className={cn(
                  "text-4xl sm:text-6xl font-mono font-bold",
                  getSessionColor()
                )}
              >
                {formatTime(state.timeRemaining)}
              </div>
              <div className='text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2'>
                {state.isRunning
                  ? "Running"
                  : state.isPaused
                  ? "Paused"
                  : "Stopped"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Session Progress */}
      <div className='w-full max-w-sm'>
        <div className='flex justify-between text-sm text-muted-foreground mb-2'>
          <span>Progress</span>
          <span>{Math.round(getProgressPercentage())}%</span>
        </div>
        <div className='w-full bg-muted rounded-full h-2'>
          <div
            className={cn(
              "h-2 rounded-full transition-all duration-1000",
              state.currentSession === "work"
                ? "bg-red-500"
                : state.currentSession === "shortBreak"
                ? "bg-green-500"
                : "bg-blue-500"
            )}
            style={{ width: `${getProgressPercentage()}%` }}
          />
        </div>
      </div>
    </div>
  );
}

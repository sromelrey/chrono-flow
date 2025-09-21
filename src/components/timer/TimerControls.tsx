"use client";

import React from "react";
import { useTimer } from "@/context/TimerContext";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimerControlsProps {
  className?: string;
}

export function TimerControls({ className }: TimerControlsProps) {
  const { state, start, pause, reset, skip } = useTimer();

  const handleMainAction = () => {
    if (state.isRunning) {
      pause();
    } else {
      start();
    }
  };

  return (
    <div
      className={cn(
        "flex items-center justify-center space-x-3 sm:space-x-4",
        className
      )}
    >
      {/* Reset Button */}
      <Button
        variant='outline'
        size='lg'
        onClick={reset}
        className='h-12 w-12 sm:h-14 sm:w-14 rounded-full touch-manipulation'
        title='Reset Timer (R)'
      >
        <RotateCcw className='h-5 w-5 sm:h-6 sm:w-6' />
      </Button>

      {/* Main Action Button (Start/Pause) */}
      <Button
        size='lg'
        onClick={handleMainAction}
        className={cn(
          "h-16 w-16 sm:h-20 sm:w-20 rounded-full text-lg font-semibold touch-manipulation",
          state.isRunning
            ? "bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white"
            : "bg-green-500 hover:bg-green-600 active:bg-green-700 text-white"
        )}
        title={state.isRunning ? "Pause Timer (Space)" : "Start Timer (Space)"}
      >
        {state.isRunning ? (
          <Pause className='h-6 w-6 sm:h-8 sm:w-8' />
        ) : (
          <Play className='h-6 w-6 sm:h-8 sm:w-8 ml-1' />
        )}
      </Button>

      {/* Skip Button */}
      <Button
        variant='outline'
        size='lg'
        onClick={skip}
        className='h-12 w-12 sm:h-14 sm:w-14 rounded-full touch-manipulation'
        title='Skip Session (S)'
      >
        <SkipForward className='h-5 w-5 sm:h-6 sm:w-6' />
      </Button>
    </div>
  );
}

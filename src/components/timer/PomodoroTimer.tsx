"use client";

import React, { useEffect } from "react";
import { useTimer } from "@/context/TimerContext";
import { TimerDisplay } from "./TimerDisplay";
import { TimerControls } from "./TimerControls";
import { SessionSelector } from "./SessionSelector";
import { SettingsModal } from "./SettingsModal";
import { StatsDisplay } from "./StatsDisplay";
import { TaskList } from "./TaskList";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function PomodoroTimer() {
  const { state, start, pause, reset, skip } = useTimer();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        if (state.isRunning) {
          pause();
        } else {
          start();
        }
      } else if (event.code === "KeyR") {
        event.preventDefault();
        reset();
      } else if (event.code === "KeyS") {
        event.preventDefault();
        skip();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [state.isRunning, start, pause, reset, skip]);

  // Request notification permission
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  return (
    <div className='min-h-screen bg-background flex flex-col'>
      {/* Header */}
      <header className='flex items-center justify-between p-4 sm:p-6 border-b'>
        <div className='flex items-center space-x-2'>
          <div className='w-6 h-6 sm:w-8 sm:h-8 bg-red-500 rounded-full flex items-center justify-center'>
            <span className='text-white text-xs sm:text-sm font-bold'>🍅</span>
          </div>
          <h1 className='text-xl sm:text-2xl font-bold'>ChronoFlow</h1>
        </div>
        <div className='flex items-center space-x-1 sm:space-x-2'>
          <SettingsModal />
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className='flex-1 flex items-center justify-center p-3 sm:p-6'>
        <div className='w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6'>
          {/* Main Timer Card */}
          <Card className='lg:col-span-2'>
            <CardContent className='p-4 sm:p-6 lg:p-8'>
              <div className='space-y-6 sm:space-y-8'>
                {/* Session Selector */}
                <SessionSelector />

                {/* Timer Display */}
                <TimerDisplay />

                {/* Timer Controls */}
                <TimerControls />

                {/* Session Info - Hidden on mobile */}
                <div className='hidden sm:block text-center text-sm text-muted-foreground'>
                  <p>
                    Press{" "}
                    <kbd className='px-2 py-1 bg-muted rounded text-xs'>
                      Space
                    </kbd>{" "}
                    to start/pause
                  </p>
                  <p>
                    Press{" "}
                    <kbd className='px-2 py-1 bg-muted rounded text-xs'>R</kbd>{" "}
                    to reset
                  </p>
                  <p>
                    Press{" "}
                    <kbd className='px-2 py-1 bg-muted rounded text-xs'>S</kbd>{" "}
                    to skip
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sidebar */}
          <div className='lg:col-span-1 space-y-4 lg:space-y-6'>
            <StatsDisplay />
            <TaskList />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className='p-4 sm:p-6 border-t text-center text-xs sm:text-sm text-muted-foreground'>
        <div className='space-y-1 sm:space-y-2'>
          <p className='hidden sm:block'>
            Built with Next.js, TypeScript, and Tailwind CSS
          </p>
          <p className='text-xs'>
            ChronoFlow - A modern Pomodoro timer for enhanced productivity
          </p>
        </div>
      </footer>
    </div>
  );
}

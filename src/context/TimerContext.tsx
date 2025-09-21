"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";
import {
  TimerState,
  TimerSettings,
  TimerContextType,
  SessionType,
} from "@/types/timer";
import { useAudio } from "@/hooks/useAudio";

// Default settings
const defaultSettings: TimerSettings = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartWork: false,
  soundEnabled: true,
  notificationsEnabled: true,
};

// Initial state
const initialState: TimerState = {
  isRunning: false,
  isPaused: false,
  currentSession: "work",
  timeRemaining: defaultSettings.workDuration * 60,
  sessionCount: 0,
  totalSessions: 0,
  isLongBreak: false,
};

// Action types
type TimerAction =
  | { type: "START" }
  | { type: "PAUSE" }
  | { type: "RESET" }
  | { type: "TICK" }
  | { type: "SKIP" }
  | { type: "SET_SESSION"; payload: SessionType }
  | { type: "UPDATE_SETTINGS"; payload: Partial<TimerSettings> }
  | { type: "RESTORE_STATE"; payload: TimerState };

// Reducer
function timerReducer(
  state: TimerState,
  action: TimerAction,
  settings: TimerSettings
): TimerState {
  switch (action.type) {
    case "START":
      return { ...state, isRunning: true, isPaused: false };

    case "PAUSE":
      return { ...state, isRunning: false, isPaused: true };

    case "RESET":
      return {
        ...state,
        isRunning: false,
        isPaused: false,
        timeRemaining: getSessionDuration(state.currentSession, settings) * 60,
      };

    case "TICK":
      if (state.timeRemaining <= 1) {
        // Session completed
        const nextSession = getNextSession(state, settings);
        const nextDuration = getSessionDuration(nextSession, settings) * 60;

        return {
          ...state,
          isRunning: false,
          isPaused: false,
          currentSession: nextSession,
          timeRemaining: nextDuration,
          sessionCount:
            state.currentSession === "work"
              ? state.sessionCount + 1
              : state.sessionCount,
          totalSessions:
            state.currentSession === "work"
              ? state.totalSessions + 1
              : state.totalSessions,
          isLongBreak: nextSession === "longBreak",
        };
      }
      return { ...state, timeRemaining: state.timeRemaining - 1 };

    case "SKIP":
      const nextSession = getNextSession(state, settings);
      const nextDuration = getSessionDuration(nextSession, settings) * 60;

      return {
        ...state,
        isRunning: false,
        isPaused: false,
        currentSession: nextSession,
        timeRemaining: nextDuration,
        sessionCount:
          state.currentSession === "work"
            ? state.sessionCount + 1
            : state.sessionCount,
        totalSessions:
          state.currentSession === "work"
            ? state.totalSessions + 1
            : state.totalSessions,
        isLongBreak: nextSession === "longBreak",
      };

    case "SET_SESSION":
      return {
        ...state,
        currentSession: action.payload,
        timeRemaining: getSessionDuration(action.payload, settings) * 60,
        isRunning: false,
        isPaused: false,
      };

    case "RESTORE_STATE":
      return action.payload;

    default:
      return state;
  }
}

// Helper functions
function getSessionDuration(
  session: SessionType,
  settings: TimerSettings
): number {
  switch (session) {
    case "work":
      return settings.workDuration;
    case "shortBreak":
      return settings.shortBreakDuration;
    case "longBreak":
      return settings.longBreakDuration;
    default:
      return settings.workDuration;
  }
}

function getNextSession(
  state: TimerState,
  settings: TimerSettings
): SessionType {
  if (state.currentSession === "work") {
    // After work, decide between short and long break
    const shouldTakeLongBreak =
      (state.sessionCount + 1) % settings.longBreakInterval === 0;
    return shouldTakeLongBreak ? "longBreak" : "shortBreak";
  } else {
    // After break, go back to work
    return "work";
  }
}

// Context
const TimerContext = createContext<TimerContextType | undefined>(undefined);

// Provider component
export function TimerProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] =
    React.useState<TimerSettings>(defaultSettings);
  const { playSound, playNotification } = useAudio();

  // Custom reducer that has access to settings
  const [state, dispatch] = useReducer(
    (state: TimerState, action: TimerAction) =>
      timerReducer(state, action, settings),
    initialState
  );

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem("chrono-flow-timer-state");
    const savedSettings = localStorage.getItem("chrono-flow-timer-settings");

    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        dispatch({ type: "RESTORE_STATE", payload: parsedState });
      } catch (error) {
        console.error("Failed to restore timer state:", error);
      }
    }

    if (savedSettings) {
      try {
        const parsedSettings = JSON.parse(savedSettings);
        setSettings(parsedSettings);
      } catch (error) {
        console.error("Failed to restore timer settings:", error);
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("chrono-flow-timer-state", JSON.stringify(state));
  }, [state]);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(
      "chrono-flow-timer-settings",
      JSON.stringify(settings)
    );
  }, [settings]);

  // Timer tick effect
  useEffect(() => {
    if (!state.isRunning) return;

    const interval = setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.isRunning]);

  // Audio notifications for session completion
  useEffect(() => {
    if (state.timeRemaining === 0 && !state.isRunning) {
      if (settings.soundEnabled) {
        if (state.currentSession === "work") {
          playSound("end");
          playNotification("Work session completed! Time for a break.");
        } else {
          playSound("break");
          playNotification("Break time is over! Ready to focus?");
        }
      }
    }
  }, [
    state.timeRemaining,
    state.isRunning,
    state.currentSession,
    settings.soundEnabled,
    playSound,
    playNotification,
  ]);

  // Actions
  const start = useCallback(() => {
    dispatch({ type: "START" });
    if (settings.soundEnabled) {
      playSound("start");
    }
  }, [settings.soundEnabled, playSound]);

  const pause = useCallback(() => {
    dispatch({ type: "PAUSE" });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  const skip = useCallback(() => {
    dispatch({ type: "SKIP" });
  }, []);

  const setSession = useCallback((session: SessionType) => {
    dispatch({ type: "SET_SESSION", payload: session });
  }, []);

  const updateSettings = useCallback((newSettings: Partial<TimerSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  const value: TimerContextType = {
    state,
    settings,
    start,
    pause,
    reset,
    skip,
    setSession,
    updateSettings,
  };

  return (
    <TimerContext.Provider value={value}>{children}</TimerContext.Provider>
  );
}

// Hook to use the timer context
export function useTimer() {
  const context = useContext(TimerContext);
  if (context === undefined) {
    throw new Error("useTimer must be used within a TimerProvider");
  }
  return context;
}

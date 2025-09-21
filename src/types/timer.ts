export type SessionType = "work" | "shortBreak" | "longBreak";

export interface TimerSettings {
  workDuration: number; // in minutes
  shortBreakDuration: number; // in minutes
  longBreakDuration: number; // in minutes
  longBreakInterval: number; // every N work sessions
  autoStartBreaks: boolean;
  autoStartWork: boolean;
  soundEnabled: boolean;
  notificationsEnabled: boolean;
}

export interface TimerState {
  isRunning: boolean;
  isPaused: boolean;
  currentSession: SessionType;
  timeRemaining: number; // in seconds
  sessionCount: number;
  totalSessions: number;
  isLongBreak: boolean;
}

export interface TimerContextType {
  state: TimerState;
  settings: TimerSettings;
  start: () => void;
  pause: () => void;
  reset: () => void;
  skip: () => void;
  setSession: (session: SessionType) => void;
  updateSettings: (settings: Partial<TimerSettings>) => void;
}

export interface SessionStats {
  completedSessions: number;
  totalFocusTime: number; // in minutes
  totalBreakTime: number; // in minutes
  streak: number;
  lastSessionDate: string;
}

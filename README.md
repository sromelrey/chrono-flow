# ChronoFlow - Pomodoro Timer & Productivity App

A modern, feature-rich Pomodoro timer application built with Next.js, TypeScript, and Tailwind CSS. ChronoFlow helps you manage your time effectively using the Pomodoro Technique and provides comprehensive productivity tracking.

## 🎯 Features

### ✅ Core Pomodoro Timer (Completed)
- **Timer Display**: Large, readable timer with visual countdown animation
- **Timer Controls**: Start/Pause, Reset, and Skip session buttons
- **Session Types**: Work (25min), Short Break (5min), Long Break (15min)
- **Session Management**: Automatic transitions and session counting
- **Keyboard Shortcuts**: Space (start/pause), R (reset), S (skip)

### ✅ Enhanced User Experience (Completed)
- **Modern Interface**: Clean, responsive design with dark/light theme toggle
- **Customization**: Adjustable timer durations and preferences
- **Audio System**: Sound notifications for session start/end
- **Browser Notifications**: Desktop notifications for session completion
- **Progress Indicators**: Visual progress rings and session tracking

### ✅ Productivity Features (Completed)
- **Task Management**: Add, complete, and track tasks with Pomodoro estimates
- **Session Statistics**: Track completed sessions, focus time, and streaks
- **Settings Panel**: Customize timer durations, sounds, and notifications
- **Local Storage**: Persistent state and settings across sessions

## 🚀 Tech Stack

- **Framework**: Next.js 15.5.2 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **State Management**: React Context + useReducer
- **Storage**: Local Storage
- **Audio**: Web Audio API
- **Themes**: next-themes

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chrono-flow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
chrono-flow/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/         # Reusable components
│   │   ├── ui/            # shadcn/ui components
│   │   ├── timer/         # Timer-related components
│   │   └── theme-provider.tsx
│   ├── context/           # React Context providers
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   └── types/             # TypeScript type definitions
├── public/                # Static assets
└── components.json        # shadcn/ui configuration
```

## 🎨 Key Components

### Timer Components
- **PomodoroTimer**: Main application component
- **TimerDisplay**: Circular progress timer with session info
- **TimerControls**: Start/pause/reset/skip buttons
- **SessionSelector**: Switch between work/break sessions
- **SettingsModal**: Customize timer settings
- **StatsDisplay**: Session statistics and progress
- **TaskList**: Task management with Pomodoro tracking

### State Management
- **TimerContext**: Global timer state with useReducer
- **TimerProvider**: Context provider with localStorage persistence
- **useAudio**: Custom hook for sound notifications

## 🎮 Usage

### Basic Timer
1. Select a session type (Focus, Short Break, Long Break)
2. Click the play button or press Space to start
3. Timer will automatically transition between sessions
4. Use keyboard shortcuts for quick control

### Task Management
1. Add tasks using the task input field
2. Tasks automatically track completed Pomodoros
3. Mark tasks as complete when finished
4. View progress in the stats panel

### Customization
1. Click the settings gear icon
2. Adjust timer durations (1-60 minutes)
3. Toggle sound effects and notifications
4. Configure auto-start preferences

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Future Enhancements

- **Advanced Analytics**: Detailed productivity insights
- **Task Integration**: Better task-timer integration
- **Social Features**: Share achievements and compete
- **Mobile App**: React Native version
- **Offline Support**: PWA capabilities
- **Cloud Sync**: Cross-device synchronization

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Pomodoro Technique by Francesco Cirillo
- Next.js team for the amazing framework
- shadcn/ui for beautiful components
- Tailwind CSS for utility-first styling

---

**Status**: ✅ Core features completed and fully functional
**Next Milestone**: Advanced analytics and productivity insights
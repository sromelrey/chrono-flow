"use client";

import React, { useState, useEffect } from "react";
import { useTimer } from "@/context/TimerContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Check, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Task {
  id: string;
  text: string;
  completed: boolean;
  pomodoros: number;
  completedPomodoros: number;
}

interface TaskListProps {
  className?: string;
}

export function TaskList({ className }: TaskListProps) {
  const { state } = useTimer();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem("chrono-flow-tasks");
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error("Failed to load tasks:", error);
      }
    }
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("chrono-flow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add completed pomodoro when work session completes
  useEffect(() => {
    if (
      state.timeRemaining === 0 &&
      state.currentSession === "work" &&
      state.totalSessions > 0
    ) {
      setTasks((prev) =>
        prev.map((task) =>
          !task.completed
            ? { ...task, completedPomodoros: task.completedPomodoros + 1 }
            : task
        )
      );
    }
  }, [state.timeRemaining, state.currentSession, state.totalSessions]);

  const addTask = () => {
    if (newTask.trim()) {
      const task: Task = {
        id: Date.now().toString(),
        text: newTask.trim(),
        completed: false,
        pomodoros: 1,
        completedPomodoros: 0,
      };
      setTasks((prev) => [...prev, task]);
      setNewTask("");
    }
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // const updatePomodoros = (id: string, pomodoros: number) => {
  //   setTasks(prev => prev.map(task =>
  //     task.id === id ? { ...task, pomodoros: Math.max(1, pomodoros) } : task
  //   ))
  // }

  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader className='pb-3'>
        <CardTitle className='text-base sm:text-lg'>Tasks</CardTitle>
      </CardHeader>
      <CardContent className='space-y-3 sm:space-y-4'>
        {/* Add Task */}
        <div className='flex space-x-2'>
          <input
            type='text'
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTask()}
            placeholder='Add a new task...'
            className='flex-1 px-2 sm:px-3 py-2 text-sm border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring'
          />
          <Button onClick={addTask} size='sm' className='px-2 sm:px-3'>
            <Plus className='h-4 w-4' />
          </Button>
        </div>

        {/* Active Tasks */}
        {activeTasks.length > 0 && (
          <div className='space-y-2'>
            <h4 className='text-xs sm:text-sm font-medium text-muted-foreground'>
              Active Tasks
            </h4>
            {activeTasks.map((task) => (
              <div
                key={task.id}
                className='flex items-center space-x-2 p-2 border rounded-md'
              >
                <Button
                  variant='ghost'
                  size='sm'
                  onClick={() => toggleTask(task.id)}
                  className='h-5 w-5 sm:h-6 sm:w-6 p-0'
                >
                  <Check className='h-3 w-3 sm:h-4 sm:w-4' />
                </Button>
                <span className='flex-1 text-xs sm:text-sm truncate'>
                  {task.text}
                </span>
                <div className='flex items-center space-x-1'>
                  <Badge variant='secondary' className='text-xs'>
                    {task.completedPomodoros}/{task.pomodoros}
                  </Badge>
                  <Button
                    variant='ghost'
                    size='sm'
                    onClick={() => deleteTask(task.id)}
                    className='h-5 w-5 sm:h-6 sm:w-6 p-0 text-destructive hover:text-destructive'
                  >
                    <Trash2 className='h-3 w-3' />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <div className='space-y-2'>
            <h4 className='text-xs sm:text-sm font-medium text-muted-foreground'>
              Completed Tasks
            </h4>
            {completedTasks.map((task) => (
              <div
                key={task.id}
                className='flex items-center space-x-2 p-2 border rounded-md opacity-60'
              >
                <Button
                  variant='ghost'
                  size='sm'
                  onClick={() => toggleTask(task.id)}
                  className='h-5 w-5 sm:h-6 sm:w-6 p-0 text-green-500'
                >
                  <Check className='h-3 w-3 sm:h-4 sm:w-4' />
                </Button>
                <span className='flex-1 text-xs sm:text-sm line-through truncate'>
                  {task.text}
                </span>
                <Badge variant='secondary' className='text-xs'>
                  {task.completedPomodoros}/{task.pomodoros}
                </Badge>
              </div>
            ))}
          </div>
        )}

        {tasks.length === 0 && (
          <div className='text-center text-muted-foreground py-6 sm:py-8'>
            <p className='text-xs sm:text-sm'>
              No tasks yet. Add one above to get started!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

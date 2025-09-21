"use client";

import React, { useState } from "react";
import { useTimer } from "@/context/TimerContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SettingsModalProps {
  className?: string;
}

export function SettingsModal({ className }: SettingsModalProps) {
  const { settings, updateSettings } = useTimer();
  const [isOpen, setIsOpen] = useState(false);
  const [tempSettings, setTempSettings] = useState(settings);

  const handleSave = () => {
    updateSettings(tempSettings);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempSettings(settings);
    setIsOpen(false);
  };

  const updateTempSetting = (
    key: keyof typeof settings,
    value: string | number | boolean
  ) => {
    setTempSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      {/* Settings Button */}
      <Button
        variant='outline'
        size='icon'
        onClick={() => setIsOpen(true)}
        className={cn("h-10 w-10", className)}
        title='Settings'
      >
        <Settings className='h-4 w-4' />
      </Button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4'>
          <Card className='w-full max-w-md max-h-[90vh] overflow-y-auto'>
            <CardHeader className='flex flex-row items-center justify-between'>
              <CardTitle className='text-lg sm:text-xl'>
                Timer Settings
              </CardTitle>
              <Button variant='ghost' size='icon' onClick={handleCancel}>
                <X className='h-4 w-4' />
              </Button>
            </CardHeader>
            <CardContent className='space-y-4 sm:space-y-6'>
              {/* Timer Durations */}
              <div className='space-y-4'>
                <h3 className='text-lg font-semibold'>Timer Durations</h3>

                <div className='space-y-3'>
                  <div className='flex items-center justify-between'>
                    <label className='text-sm font-medium'>Work Duration</label>
                    <div className='flex items-center space-x-2'>
                      <Button
                        variant='outline'
                        size='sm'
                        onClick={() =>
                          updateTempSetting(
                            "workDuration",
                            Math.max(1, tempSettings.workDuration - 1)
                          )
                        }
                      >
                        -
                      </Button>
                      <span className='w-12 text-center'>
                        {tempSettings.workDuration}m
                      </span>
                      <Button
                        variant='outline'
                        size='sm'
                        onClick={() =>
                          updateTempSetting(
                            "workDuration",
                            Math.min(60, tempSettings.workDuration + 1)
                          )
                        }
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <div className='flex items-center justify-between'>
                    <label className='text-sm font-medium'>Short Break</label>
                    <div className='flex items-center space-x-2'>
                      <Button
                        variant='outline'
                        size='sm'
                        onClick={() =>
                          updateTempSetting(
                            "shortBreakDuration",
                            Math.max(1, tempSettings.shortBreakDuration - 1)
                          )
                        }
                      >
                        -
                      </Button>
                      <span className='w-12 text-center'>
                        {tempSettings.shortBreakDuration}m
                      </span>
                      <Button
                        variant='outline'
                        size='sm'
                        onClick={() =>
                          updateTempSetting(
                            "shortBreakDuration",
                            Math.min(30, tempSettings.shortBreakDuration + 1)
                          )
                        }
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <div className='flex items-center justify-between'>
                    <label className='text-sm font-medium'>Long Break</label>
                    <div className='flex items-center space-x-2'>
                      <Button
                        variant='outline'
                        size='sm'
                        onClick={() =>
                          updateTempSetting(
                            "longBreakDuration",
                            Math.max(1, tempSettings.longBreakDuration - 1)
                          )
                        }
                      >
                        -
                      </Button>
                      <span className='w-12 text-center'>
                        {tempSettings.longBreakDuration}m
                      </span>
                      <Button
                        variant='outline'
                        size='sm'
                        onClick={() =>
                          updateTempSetting(
                            "longBreakDuration",
                            Math.min(60, tempSettings.longBreakDuration + 1)
                          )
                        }
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <div className='flex items-center justify-between'>
                    <label className='text-sm font-medium'>
                      Long Break Interval
                    </label>
                    <div className='flex items-center space-x-2'>
                      <Button
                        variant='outline'
                        size='sm'
                        onClick={() =>
                          updateTempSetting(
                            "longBreakInterval",
                            Math.max(2, tempSettings.longBreakInterval - 1)
                          )
                        }
                      >
                        -
                      </Button>
                      <span className='w-12 text-center'>
                        {tempSettings.longBreakInterval}
                      </span>
                      <Button
                        variant='outline'
                        size='sm'
                        onClick={() =>
                          updateTempSetting(
                            "longBreakInterval",
                            Math.min(10, tempSettings.longBreakInterval + 1)
                          )
                        }
                      >
                        +
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preferences */}
              <div className='space-y-4'>
                <h3 className='text-lg font-semibold'>Preferences</h3>

                <div className='space-y-3'>
                  <div className='flex items-center justify-between'>
                    <label className='text-sm font-medium'>Sound Effects</label>
                    <Button
                      variant={
                        tempSettings.soundEnabled ? "default" : "outline"
                      }
                      size='sm'
                      onClick={() =>
                        updateTempSetting(
                          "soundEnabled",
                          !tempSettings.soundEnabled
                        )
                      }
                    >
                      {tempSettings.soundEnabled ? "On" : "Off"}
                    </Button>
                  </div>

                  <div className='flex items-center justify-between'>
                    <label className='text-sm font-medium'>Notifications</label>
                    <Button
                      variant={
                        tempSettings.notificationsEnabled
                          ? "default"
                          : "outline"
                      }
                      size='sm'
                      onClick={() =>
                        updateTempSetting(
                          "notificationsEnabled",
                          !tempSettings.notificationsEnabled
                        )
                      }
                    >
                      {tempSettings.notificationsEnabled ? "On" : "Off"}
                    </Button>
                  </div>

                  <div className='flex items-center justify-between'>
                    <label className='text-sm font-medium'>
                      Auto-start Breaks
                    </label>
                    <Button
                      variant={
                        tempSettings.autoStartBreaks ? "default" : "outline"
                      }
                      size='sm'
                      onClick={() =>
                        updateTempSetting(
                          "autoStartBreaks",
                          !tempSettings.autoStartBreaks
                        )
                      }
                    >
                      {tempSettings.autoStartBreaks ? "On" : "Off"}
                    </Button>
                  </div>

                  <div className='flex items-center justify-between'>
                    <label className='text-sm font-medium'>
                      Auto-start Work
                    </label>
                    <Button
                      variant={
                        tempSettings.autoStartWork ? "default" : "outline"
                      }
                      size='sm'
                      onClick={() =>
                        updateTempSetting(
                          "autoStartWork",
                          !tempSettings.autoStartWork
                        )
                      }
                    >
                      {tempSettings.autoStartWork ? "On" : "Off"}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className='flex space-x-2 pt-4'>
                <Button onClick={handleSave} className='flex-1'>
                  Save Settings
                </Button>
                <Button
                  variant='outline'
                  onClick={handleCancel}
                  className='flex-1'
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}

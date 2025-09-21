"use client";

import { useCallback } from "react";

export function useAudio() {
  // const audioRef = useRef<HTMLAudioElement | null>(null)

  const playSound = useCallback((type: "start" | "end" | "break") => {
    if (typeof window === "undefined") return;

    // Create audio context for web audio API
    const audioContext = new (window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext)();

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Different frequencies for different sounds
    const frequencies = {
      start: [800, 1000], // Two-tone for start
      end: [600, 400, 200], // Descending for end
      break: [1000, 1200, 1000], // Three-tone for break
    };

    const freq = frequencies[type];

    const playTone = (frequency: number, duration: number) => {
      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + duration
      );
    };

    if (type === "start") {
      // Two-tone start sound
      playTone(freq[0], 0.2);
      setTimeout(() => playTone(freq[1], 0.2), 200);
    } else if (type === "end") {
      // Descending end sound
      freq.forEach((f, i) => {
        setTimeout(() => playTone(f, 0.3), i * 300);
      });
    } else if (type === "break") {
      // Three-tone break sound
      freq.forEach((f, i) => {
        setTimeout(() => playTone(f, 0.2), i * 200);
      });
    }

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 1);
  }, []);

  const playNotification = useCallback((message: string) => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("ChronoFlow", {
        body: message,
        icon: "/favicon.ico",
        tag: "chrono-flow-timer",
      });
    }
  }, []);

  return { playSound, playNotification };
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const STORAGE_KEY = "scibex-sound-enabled";

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const contextRef = useRef(null);
  const gainRef = useRef(null);
  const oscillatorsRef = useRef([]);
  const enabledRef = useRef(false);

  const fadeTo = useCallback((level) => {
    const context = contextRef.current;
    const gain = gainRef.current;
    if (!context || !gain) return;
    gain.gain.cancelScheduledValues(context.currentTime);
    gain.gain.setValueAtTime(gain.gain.value, context.currentTime);
    gain.gain.linearRampToValueAtTime(level, context.currentTime + 0.28);
  }, []);

  const startSound = useCallback(async () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return false;

    if (!contextRef.current) {
      const context = new AudioContext();
      const master = context.createGain();
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 520;
      master.gain.value = 0;
      filter.connect(master);
      master.connect(context.destination);

      oscillatorsRef.current = [110, 164.81].map((frequency) => {
        const oscillator = context.createOscillator();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        oscillator.connect(filter);
        oscillator.start();
        return oscillator;
      });
      contextRef.current = context;
      gainRef.current = master;
    }

    await contextRef.current.resume();
    fadeTo(0.018);
    return true;
  }, [fadeTo]);

  useEffect(() => {
    let cancelled = false;
    const restoreSavedChoice = async () => {
      await Promise.resolve();
      if (cancelled) return;
      const savedChoice = window.localStorage.getItem(STORAGE_KEY) === "true";
      enabledRef.current = savedChoice;
      if (savedChoice) {
        const started = await startSound();
        if (cancelled) return;
        if (!started) {
          enabledRef.current = false;
          window.localStorage.setItem(STORAGE_KEY, "false");
          setEnabled(false);
          return;
        }
      }
      if (!cancelled) setEnabled(savedChoice);
    };
    restoreSavedChoice();

    const onVisibilityChange = async () => {
      const context = contextRef.current;
      if (!context) return;
      if (document.hidden) {
        fadeTo(0);
        await context.suspend();
      } else if (enabledRef.current) {
        await context.resume();
        fadeTo(0.018);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibilityChange);
      oscillatorsRef.current.forEach((oscillator) => oscillator.stop());
      contextRef.current?.close();
    };
  }, [fadeTo, startSound]);

  const toggleSound = async () => {
    const nextEnabled = !enabled;
    if (nextEnabled) {
      const started = await startSound();
      if (!started) {
        return;
      }
    } else {
      fadeTo(0);
      window.setTimeout(() => {
        if (!enabledRef.current) contextRef.current?.suspend();
      }, 350);
    }
    enabledRef.current = nextEnabled;
    window.localStorage.setItem(STORAGE_KEY, String(nextEnabled));
    setEnabled(nextEnabled);
  };

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={enabled}
      onClick={toggleSound}
    >
      {enabled ? <Volume2 aria-hidden="true" size={16} /> : <VolumeX aria-hidden="true" size={16} />}
      Sound {enabled ? "on" : "off"}
    </button>
  );
}

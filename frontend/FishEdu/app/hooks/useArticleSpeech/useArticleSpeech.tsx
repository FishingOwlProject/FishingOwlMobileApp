
import { useCallback, useEffect, useRef, useState } from "react";
import * as Speech from "expo-speech";

export type SpeechStatus = "idle" | "playing" | "paused";

export const speechRates = [0.75, 1, 1.25, 1.5];

type SpeechBoundaryEvent = {
  charIndex: number;
  charLength: number;
  name?: string;
};

type UseArticleSpeechProps = {
  text: string;
  languageCode: string;
};

export function useArticleSpeech({
  text,
  languageCode,
}: UseArticleSpeechProps) {
  const [speechStatus, setSpeechStatus] =
    useState<SpeechStatus>("idle");

  const [speechRate, setSpeechRateState] = useState(1);

  const speechId = useRef(0);
  const position = useRef(0);
  const mounted = useRef(true);
  const currentRate = useRef(1);
  const pendingAction = useRef(false);

  const speechLanguage =
    languageCode === "pl" ? "pl-PL" : "en-US";

  const speakFromPosition = useCallback(
    async (startPosition: number, rate: number) => {
      const currentId = ++speechId.current;

      await Speech.stop();

      if (!mounted.current || currentId !== speechId.current) {
        return;
      }

      const remainingText = text.slice(startPosition);

      if (!remainingText.trim()) {
        position.current = 0;
        setSpeechStatus("idle");
        return;
      }

      position.current = startPosition;
      setSpeechStatus("playing");

      Speech.speak(remainingText, {
        language: speechLanguage,
        rate,

        onBoundary: (event: SpeechBoundaryEvent) => {
        if (
            currentId !== speechId.current ||
            !mounted.current
        ) {
            return;
        }

        if (typeof event.charIndex === "number") {
            position.current = startPosition + event.charIndex;
        }
        },

        onDone: () => {
          if (
            currentId === speechId.current &&
            mounted.current
          ) {
            position.current = 0;
            setSpeechStatus("idle");
          }
        },

        onStopped: () => {
          if (
            currentId === speechId.current &&
            mounted.current
          ) {
            setSpeechStatus("idle");
          }
        },

        onError: () => {
          if (
            currentId === speechId.current &&
            mounted.current
          ) {
            setSpeechStatus("idle");
          }
        },
      });
    },
    [text, speechLanguage]
  );

  // Rozpoczęcie czytania od początku.
  const startReading = useCallback(async () => {
    if (!text.trim() || pendingAction.current) return;

    pendingAction.current = true;
    position.current = 0;

    try {
      await speakFromPosition(0, currentRate.current);
    } finally {
      pendingAction.current = false;
    }
  }, [text, speakFromPosition]);

  // Pauza na Androidzie i iOS.
  const pauseReading = useCallback(async () => {
    if (speechStatus !== "playing" || pendingAction.current) {
      return;
    }

    pendingAction.current = true;

    try {
      if (position.current <= 0) {
        return;
      }

      await Speech.stop();

      speechId.current += 1;
      setSpeechStatus("paused");
    } finally {
      pendingAction.current = false;
    }
  }, [speechStatus]);

  // Wznowienie od zapamiętanego miejsca.
  const resumeReading = useCallback(async () => {
    if (speechStatus !== "paused" || pendingAction.current) {
      return;
    }

    pendingAction.current = true;

    try {
      await speakFromPosition(
        position.current,
        currentRate.current
      );
    } finally {
      pendingAction.current = false;
    }
  }, [speechStatus, speakFromPosition]);

  // Zatrzymanie całego artykułu.
  const stopReading = useCallback(async () => {
    speechId.current += 1;
    position.current = 0;

    setSpeechStatus("idle");

    try {
      await Speech.stop();
    } catch (error) {
      console.warn("Nie udało się zatrzymać czytania:", error);
    }
  }, []);

  // Zmiana szybkości również w trakcie czytania.
  const setSpeechRate = useCallback(
    async (rate: number) => {
      currentRate.current = rate;
      setSpeechRateState(rate);

      if (speechStatus !== "playing" || pendingAction.current) {
        return;
      }

      pendingAction.current = true;

      try {
        const savedPosition = position.current;

        await speakFromPosition(savedPosition, rate);
      } finally {
        pendingAction.current = false;
      }
    },
    [speechStatus, speakFromPosition]
  );

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
      speechId.current += 1;
      void Speech.stop();
    };
  }, []);

  return {
    speechStatus,
    speechRate,
    setSpeechRate,
    startReading,
    pauseReading,
    resumeReading,
    stopReading,
  };
}

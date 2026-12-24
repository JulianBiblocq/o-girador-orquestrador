/**
 * Contexte Audio Preview Singleton pour O Girador Orquestrador.
 * Pilote une instance unique HTML5 Audio partagée entre l'Espace Client et les guides `/applications/:slug`.
 */

import React, { createContext, useContext, useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useLanguage } from '../../../hooks/useLanguage.js';

const AudioPreviewContext = createContext(null);

function AudioPreviewProviderRoot({ children }) {
  const { t } = useLanguage();
  const tRef = useRef(t);
  tRef.current = t;

  const audioRef = useRef(null);
  if (!audioRef.current && typeof Audio !== 'undefined') {
    audioRef.current = new Audio();
  }

  const [currentId, setCurrentId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (audio.duration && !Number.isNaN(audio.duration) && audio.duration > 0) {
        setAudioProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setAudioProgress(0);
      audio.currentTime = 0;
    };

    const handleError = (event) => {
      console.warn('[AudioPreview] Échec de lecture du flux audio :', event);
      setIsPlaying(false);
      setAudioError(tRef.current('audioPreview.unavailable'));
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('durationchange', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('durationchange', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
    };
  }, []);

  const togglePlay = useCallback(
    async (resource) => {
      const audio = audioRef.current;
      if (!audio || !resource) return;

      const resourceId = resource.id;

      if (resourceId === currentId && isPlaying) {
        audio.pause();
        setIsPlaying(false);
        return;
      }

      if (resourceId === currentId && !isPlaying) {
        try {
          setAudioError(null);
          await audio.play();
          setIsPlaying(true);
        } catch (err) {
          console.warn('[AudioPreview] Erreur reprise lecture :', err);
          setAudioError(tRef.current('audioPreview.resumeError'));
          setIsPlaying(false);
        }
        return;
      }

      audio.pause();
      audio.currentTime = 0;
      setAudioProgress(0);

      const url = resource.audioUrl || resource.bounceUrl;
      if (!url) {
        setCurrentId(resourceId);
        setIsPlaying(false);
        setAudioError(tRef.current('audioPreview.noSource'));
        return;
      }

      setAudioError(null);
      setCurrentId(resourceId);
      audio.src = url;

      try {
        await audio.play();
        setIsPlaying(true);
      } catch (err) {
        console.warn('[AudioPreview] Erreur lecture nouvelle ressource :', err);
        setAudioError(tRef.current('audioPreview.unavailable'));
        setIsPlaying(false);
      }
    },
    [currentId, isPlaying]
  );

  const stopPreview = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentId(null);
    setAudioProgress(0);
    setAudioError(null);
  }, []);

  const seek = useCallback((percent) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration || Number.isNaN(audio.duration)) return;
    const target = (Math.max(0, Math.min(100, percent)) / 100) * audio.duration;
    audio.currentTime = target;
    setAudioProgress(percent);
  }, []);

  const value = useMemo(
    () => ({
      currentId,
      isPlaying,
      audioProgress,
      duration,
      audioError,
      togglePlay,
      stopPreview,
      seek,
    }),
    [currentId, isPlaying, audioProgress, duration, audioError, togglePlay, stopPreview, seek]
  );

  return (
    <AudioPreviewContext.Provider value={value}>
      {children}
    </AudioPreviewContext.Provider>
  );
}

/**
 * Provider idempotent : réutilise le singleton parent s'il est déjà monté dans l'arbre React.
 */
export function AudioPreviewProvider({ children }) {
  const existing = useContext(AudioPreviewContext);
  if (existing) {
    return children;
  }
  return <AudioPreviewProviderRoot>{children}</AudioPreviewProviderRoot>;
}

/**
 * Hook d'accès rapide au lecteur audio singleton.
 */
export function useAudioPreview() {
  const context = useContext(AudioPreviewContext);
  if (!context) {
    throw new Error("useAudioPreview doit être utilisé au sein d'un AudioPreviewProvider");
  }
  return context;
}

export default AudioPreviewContext;

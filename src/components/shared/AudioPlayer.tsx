"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { cn, formatDuration } from "@/lib/utils";
import { getIcon } from "@/lib/icons";

interface AudioPlayerProps {
  title: string;
  description: string;
  audioSrc: string;
  industry: string;
  iconName: string;
}

export function AudioPlayer({
  title,
  description,
  audioSrc,
  industry,
  iconName,
}: AudioPlayerProps) {
  const Icon = getIcon(iconName);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [waveformBars] = useState(() =>
    Array.from({ length: 40 }, () => Math.random() * 0.8 + 0.2)
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [audioSrc]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
    >
      <audio ref={audioRef} src={audioSrc} preload="metadata" />

      {/* Industry badge */}
      <div className="absolute top-4 right-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          <Icon className="h-3.5 w-3.5" />
          {industry}
        </span>
      </div>

      {/* Content */}
      <div className="mb-6 pr-24">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
      </div>

      {/* Player controls */}
      <div className="flex items-center gap-4">
        {/* Play button */}
        <button
          onClick={togglePlay}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5 ml-0.5" />
          )}
        </button>

        {/* Waveform */}
        <div className="flex-1">
          <div
            onClick={handleSeek}
            className="relative h-12 cursor-pointer flex items-center gap-0.5"
          >
            {waveformBars.map((height, i) => {
              const barProgress = (i / waveformBars.length) * 100;
              const isActive = barProgress <= progress;
              return (
                <motion.div
                  key={i}
                  className={cn(
                    "w-1 rounded-full transition-colors",
                    isActive ? "bg-primary" : "bg-border"
                  )}
                  style={{ height: `${height * 100}%` }}
                  animate={
                    isPlaying && isActive
                      ? {
                          scaleY: [1, 1.2, 0.8, 1],
                          transition: {
                            duration: 0.5,
                            repeat: Infinity,
                            delay: i * 0.02,
                          },
                        }
                      : {}
                  }
                />
              );
            })}
          </div>
        </div>

        {/* Time */}
        <div className="shrink-0 text-sm text-muted-foreground tabular-nums">
          {formatDuration(currentTime)} / {formatDuration(duration || 0)}
        </div>
      </div>
    </motion.div>
  );
}

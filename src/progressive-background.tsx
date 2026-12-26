"use client";

import { useEffect, useState } from "react";

type ProgressiveBackgroundProps = {
  src: string;
  previewSrc?: string;
  prioritizeFull?: boolean;
  onFullImageSettled?: () => void;
};

function backgroundImage(url: string) {
  return url ? `url("${url.replace(/"/g, "%22")}")` : undefined;
}

export function ProgressiveBackground({
  src,
  previewSrc,
  prioritizeFull = false,
  onFullImageSettled,
}: ProgressiveBackgroundProps) {
  const [displayedPreview, setDisplayedPreview] = useState(previewSrc || src);
  const [displayedFull, setDisplayedFull] = useState("");

  useEffect(() => {
    let isCancelled = false;
    const nextPreview = previewSrc || src;

    if (!src) {
      return;
    }

    const loadFullImage = () => {
      const fullImage = new Image();

      fullImage.onload = () => {
        if (isCancelled) {
          return;
        }

        setDisplayedFull(src);
        onFullImageSettled?.();
      };
      fullImage.onerror = () => {
        if (!isCancelled) {
          onFullImageSettled?.();
        }
      };
      if (prioritizeFull) {
        fullImage.fetchPriority = "high";
      }
      fullImage.src = src;
    };

    const previewImage = new Image();
    previewImage.onload = () => {
      if (isCancelled) {
        return;
      }

      setDisplayedPreview(nextPreview);
      if (!prioritizeFull) {
        loadFullImage();
      }
    };
    previewImage.onerror = () => {
      if (!prioritizeFull && !isCancelled) {
        loadFullImage();
      }
    };
    previewImage.src = nextPreview;

    if (prioritizeFull) {
      loadFullImage();
    }

    return () => {
      isCancelled = true;
    };
  }, [onFullImageSettled, previewSrc, prioritizeFull, src]);

  const isFullVisible = Boolean(src && displayedFull === src);

  return (
    <>
      <div
        className="absolute inset-0 scale-[1.02] bg-cover bg-center blur-sm"
        style={{ backgroundImage: backgroundImage(src ? displayedPreview : "") }}
        aria-hidden="true"
      />
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity ease-in-out motion-reduce:transition-none ${
          prioritizeFull ? "duration-200" : "duration-500"
        } ${
          isFullVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{ backgroundImage: backgroundImage(displayedFull) }}
        aria-hidden="true"
      />
    </>
  );
}

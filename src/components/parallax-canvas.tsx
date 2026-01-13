"use client";

import { useRef, useEffect, useState, useCallback } from 'react';

type ImageSequence = {
  baseUrl: string;
  frameCount: number;
  fileType: string;
};

type ParallaxCanvasProps = {
  sequence: ImageSequence;
  onProgress: (progress: number) => void;
  onLoadComplete: () => void;
  isPrimaryCanvas: boolean;
};

function generateImageUrls(sequence: ImageSequence) {
  const urls = [];
  for (let i = 1; i <= sequence.frameCount; i++) {
    const frameNumber = String(i).padStart(3, '0');
    urls.push(`${sequence.baseUrl}${frameNumber}.${sequence.fileType}`);
  }
  return urls;
}

export default function ParallaxCanvas({ 
  sequence, 
  onProgress, 
  onLoadComplete, 
  isPrimaryCanvas 
}: ParallaxCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const preloadImages = useCallback(() => {
    const imageUrls = generateImageUrls(sequence);
    let loadedCount = 0;
    const totalCount = imageUrls.length;

    imagesRef.current = [];

    imageUrls.forEach((url, index) => {
      const img = new Image();
      imagesRef.current[index] = img;
      img.src = url;
      img.onload = () => {
        loadedCount++;
        const progress = (loadedCount / totalCount) * 100;
        onProgress(progress);
        if (loadedCount === totalCount) {
          setIsLoaded(true);
          onLoadComplete();
        }
      };
    });
  }, [sequence, onProgress, onLoadComplete]);

  useEffect(() => {
    // Only the primary canvas should trigger the initial full-screen loading
    if (isPrimaryCanvas) {
      preloadImages();
    } else {
      // For subsequent variants, just load them without the big loading screen logic
      setIsLoaded(false);
      const imageUrls = generateImageUrls(sequence);
      let loadedCount = 0;
      imagesRef.current = [];
      imageUrls.forEach((url, index) => {
        const img = new Image();
        imagesRef.current[index] = img;
        img.src = url;
        img.onload = () => {
            loadedCount++;
            if (loadedCount === imageUrls.length) {
                setIsLoaded(true);
            }
        }
      });
    }
  }, [sequence, isPrimaryCanvas, preloadImages]);

  useEffect(() => {
    if (!isLoaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    
    let animationFrameId: number;

    const setCanvasSize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    setCanvasSize();

    const drawImage = () => {
      const img = imagesRef.current[frameIndexRef.current];
      if (img) {
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
      }
    };
    
    drawImage(); // Initial draw

    const handleScroll = () => {
      const scrollFraction = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      const newFrameIndex = Math.min(
        sequence.frameCount - 1,
        Math.floor(scrollFraction * sequence.frameCount * 1.5) // Adjust multiplier for scroll speed
      );

      if (newFrameIndex !== frameIndexRef.current) {
        frameIndexRef.current = newFrameIndex;
        animationFrameId = requestAnimationFrame(drawImage);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', setCanvasSize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', setCanvasSize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoaded, sequence.frameCount]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

"use client";

import { useState, useEffect, useMemo, CSSProperties } from 'react';
import { variants, ProductVariant } from '@/lib/variants';
import ParallaxCanvas from '@/components/parallax-canvas';
import LoadingScreen from '@/components/loading-screen';
import SocialIcons from '@/components/social-icons';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowUp, ArrowDown, Loader2 } from 'lucide-react';
import VTLogo from '../vt-logo';
import { cn } from '@/lib/utils';

export default function HeroSection() {
  const [currentVariantIndex, setCurrentVariantIndex] = useState(0);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isVariantSwitching, setIsVariantSwitching] = useState(false);
  const [isTextVisible, setIsTextVisible] = useState(false);
  
  const currentVariant = useMemo(() => variants[currentVariantIndex], [currentVariantIndex]);

  useEffect(() => {
    if (!isInitialLoading) {
      setIsTextVisible(true);
    }
  }, [isInitialLoading]);

  const handleInitialLoadComplete = () => {
    setIsInitialLoading(false);
    setLoadingProgress(0);
  };
  
  const switchVariant = (newIndex: number) => {
    if (newIndex === currentVariantIndex) return;
    
    setIsVariantSwitching(true);
    setIsTextVisible(false);

    setTimeout(() => {
        setCurrentVariantIndex(newIndex);
        // The ParallaxCanvas component will handle the actual image loading
        // For now, we simulate a loading time before showing text again
        setTimeout(() => {
            setIsVariantSwitching(false);
            setIsTextVisible(true);
        }, 500);
    }, 300); // match text fade-out duration
  };

  const handlePrev = () => {
    const newIndex = (currentVariantIndex - 1 + variants.length) % variants.length;
    switchVariant(newIndex);
  };

  const handleNext = () => {
    const newIndex = (currentVariantIndex + 1) % variants.length;
    switchVariant(newIndex);
  };

  const accentStyle = { '--accent-color': currentVariant.accentColor } as CSSProperties;

  return (
    <>
      {isInitialLoading && <LoadingScreen progress={loadingProgress} />}
      <div className="relative h-[300vh] w-full">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ParallaxCanvas
            key={currentVariantIndex} // Re-mount component on variant change
            sequence={currentVariant.imageSequence}
            onProgress={setLoadingProgress}
            onLoadComplete={handleInitialLoadComplete}
            isPrimaryCanvas={currentVariantIndex === 0} // Only preload first variant initially
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 container mx-auto px-4 sm:px-6 lg:px-8 text-foreground" style={accentStyle}>
            <div className="relative h-full w-full">
              
              {/* Left Side Content */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full max-w-md md:max-w-lg">
                <div className={cn("space-y-6 transition-opacity duration-300", isTextVisible ? "opacity-100" : "opacity-0")}>
                    <div className="w-10 h-10"><VTLogo /></div>
                    <h1 className="font-headline text-6xl md:text-8xl font-bold uppercase tracking-tighter">
                      {currentVariant.name}
                    </h1>
                    <p className="text-lg md:text-xl text-neutral-300">
                      {currentVariant.subtitle}
                    </p>
                    <p className="text-base text-neutral-400 max-w-sm">
                      {currentVariant.description}
                    </p>
                    <div className="flex items-center space-x-4">
                      <Button variant="outline" size="lg" className="rounded-full bg-transparent border-2 border-white text-white hover:bg-white hover:text-black">
                        LEARN MORE
                      </Button>
                      <Button size="lg" className="rounded-full font-bold">
                        BUY NOW
                      </Button>
                    </div>
                </div>
              </div>

              {/* Right Side Variant Navigation */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-6">
                <div className="flex flex-col items-center gap-4 text-sm font-light uppercase tracking-widest">
                  <button onClick={handlePrev} className="hover:text-[hsl(var(--accent-color))] transition-colors disabled:opacity-50" disabled={isVariantSwitching}>
                    <ArrowUp className="w-4 h-4 mb-1 mx-auto"/>
                    PREV
                  </button>
                  <div className="w-px h-16 bg-neutral-600" />
                  <button onClick={handleNext} className="hover:text-[hsl(var(--accent-color))] transition-colors disabled:opacity-50" disabled={isVariantSwitching}>
                    NEXT
                    <ArrowDown className="w-4 h-4 mt-1 mx-auto"/>
                  </button>
                </div>
                <div className="relative flex items-center">
                    {isVariantSwitching && <Loader2 className="absolute -left-12 w-8 h-8 animate-spin text-[hsl(var(--accent-color))]"/>}
                    <span className="font-headline text-8xl md:text-9xl font-bold text-[hsl(var(--accent-color))]">
                        {String(currentVariantIndex + 1).padStart(2, '0')}
                    </span>
                </div>
              </div>

              {/* Bottom Center Social Icons */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                <SocialIcons />
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

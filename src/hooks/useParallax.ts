import React, { useState, useEffect, useRef, useCallback } from 'react';

export interface ParallaxState {
  x: number; // -1 to 1
  y: number; // -1 to 1
  isHovered: boolean;
  isDragging: boolean;
  reducedMotion: boolean;
  hasDeviceMotion: boolean;
}

export function useParallax() {
  const [state, setState] = useState<ParallaxState>({
    x: 0,
    y: 0,
    isHovered: false,
    isDragging: false,
    reducedMotion: false,
    hasDeviceMotion: false,
  });

  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const dragStartRef = useRef<{ startX: number; startY: number; initX: number; initY: number } | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Check reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setState(prev => ({ ...prev, reducedMotion: mediaQuery.matches }));

    const handler = (e: MediaQueryListEvent) => {
      setState(prev => ({ ...prev, reducedMotion: e.matches }));
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Smooth lerp loop
  useEffect(() => {
    let active = true;

    const loop = () => {
      if (!active) return;

      const factor = 0.08;
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * factor;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * factor;

      setState(prev => {
        // Only update if difference is noticeable to save renders
        if (
          Math.abs(prev.x - currentRef.current.x) > 0.001 ||
          Math.abs(prev.y - currentRef.current.y) > 0.001
        ) {
          return {
            ...prev,
            x: currentRef.current.x,
            y: currentRef.current.y,
          };
        }
        return prev;
      });

      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);

    return () => {
      active = false;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Desktop mouse move handler
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (state.reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width / 2)));
    const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height / 2)));

    targetRef.current = { x: normX, y: normY };
  }, [state.reducedMotion]);

  const handleMouseEnter = useCallback(() => {
    setState(prev => ({ ...prev, isHovered: true }));
  }, []);

  const handleMouseLeave = useCallback(() => {
    setState(prev => ({ ...prev, isHovered: false }));
    targetRef.current = { x: 0, y: 0 };
  }, []);

  // Touch drag handlers for mobile
  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLElement>) => {
    if (state.reducedMotion || e.touches.length !== 1) return;
    const touch = e.touches[0];
    dragStartRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      initX: targetRef.current.x,
      initY: targetRef.current.y,
    };
    setState(prev => ({ ...prev, isDragging: true }));
  }, [state.reducedMotion]);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLElement>) => {
    if (!dragStartRef.current || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = (touch.clientX - dragStartRef.current.startX) / 150;
    const dy = (touch.clientY - dragStartRef.current.startY) / 150;

    targetRef.current = {
      x: Math.max(-1, Math.min(1, dragStartRef.current.initX + dx)),
      y: Math.max(-1, Math.min(1, dragStartRef.current.initY + dy)),
    };
  }, []);

  const handleTouchEnd = useCallback(() => {
    dragStartRef.current = null;
    setState(prev => ({ ...prev, isDragging: false }));
    targetRef.current = { x: 0, y: 0 };
  }, []);

  // Mobile Device Orientation (gyroscope tilt parallax)
  useEffect(() => {
    if (state.reducedMotion) return;

    let hasReceivedEvent = false;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      // gamma is left-to-right tilt (-90 to 90)
      // beta is front-to-back tilt (-180 to 180, normal viewing is ~35 to 55 deg)
      if (e.gamma === null || e.beta === null) return;

      if (!hasReceivedEvent) {
        hasReceivedEvent = true;
        setState(prev => ({ ...prev, hasDeviceMotion: true }));
      }

      // Don't override if user is actively touching/dragging
      if (dragStartRef.current) return;

      // Normalize gamma (-30 to +30 deg typical hand tilt)
      const clampedGamma = Math.max(-25, Math.min(25, e.gamma));
      const normX = clampedGamma / 25;

      // Normalize beta around 45deg standard hand holding position
      const offsetBeta = e.beta - 45;
      const clampedBeta = Math.max(-25, Math.min(25, offsetBeta));
      const normY = clampedBeta / 25;

      targetRef.current = {
        x: normX * 0.75,
        y: normY * 0.75,
      };
    };

    if (window.DeviceOrientationEvent && typeof window.addEventListener === 'function') {
      window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    }

    return () => {
      if (window.DeviceOrientationEvent && typeof window.removeEventListener === 'function') {
        window.removeEventListener('deviceorientation', handleOrientation);
      }
    };
  }, [state.reducedMotion]);

  return {
    ...state,
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onTouchStart: handleTouchStart,
      onTouchMove: handleTouchMove,
      onTouchEnd: handleTouchEnd,
      onTouchCancel: handleTouchEnd,
    },
  };
}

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

  // Smooth lerp loop with smart idle detection for mobile performance
  const startLoop = useCallback(() => {
    if (animationFrameRef.current !== null) return;

    const loop = () => {
      const factor = 0.12;
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;

      // If already settled, snap to target and pause loop to save battery
      if (Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) {
        currentRef.current.x = targetRef.current.x;
        currentRef.current.y = targetRef.current.y;
        setState(prev => {
          if (prev.x === targetRef.current.x && prev.y === targetRef.current.y) return prev;
          return { ...prev, x: targetRef.current.x, y: targetRef.current.y };
        });
        animationFrameRef.current = null;
        return;
      }

      currentRef.current.x += dx * factor;
      currentRef.current.y += dy * factor;

      setState(prev => ({
        ...prev,
        x: currentRef.current.x,
        y: currentRef.current.y,
      }));

      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);
  }, []);

  const updateTarget = useCallback((x: number, y: number) => {
    targetRef.current = { x, y };
    startLoop();
  }, [startLoop]);

  // Clean up animation frame on unmount or tab hidden
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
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

    updateTarget(normX, normY);
  }, [state.reducedMotion, updateTarget]);

  const handleMouseEnter = useCallback(() => {
    setState(prev => ({ ...prev, isHovered: true }));
  }, []);

  const handleMouseLeave = useCallback(() => {
    setState(prev => ({ ...prev, isHovered: false }));
    updateTarget(0, 0);
  }, [updateTarget]);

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
    const dx = (touch.clientX - dragStartRef.current.startX) / 140;
    const dy = (touch.clientY - dragStartRef.current.startY) / 140;

    const newX = Math.max(-1, Math.min(1, dragStartRef.current.initX + dx));
    const newY = Math.max(-1, Math.min(1, dragStartRef.current.initY + dy));
    updateTarget(newX, newY);
  }, [updateTarget]);

  const handleTouchEnd = useCallback(() => {
    dragStartRef.current = null;
    setState(prev => ({ ...prev, isDragging: false }));
    updateTarget(0, 0);
  }, [updateTarget]);

  // Mobile Device Orientation (gyroscope tilt parallax with throttling)
  useEffect(() => {
    if (state.reducedMotion) return;

    let hasReceivedEvent = false;
    let lastTime = 0;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      const now = performance.now();
      if (now - lastTime < 30) return; // Cap at ~30fps for device orientation to save phone battery
      lastTime = now;

      if (e.gamma === null || e.beta === null) return;

      if (!hasReceivedEvent) {
        hasReceivedEvent = true;
        setState(prev => ({ ...prev, hasDeviceMotion: true }));
      }

      // Don't override if user is actively touching/dragging
      if (dragStartRef.current) return;

      const clampedGamma = Math.max(-25, Math.min(25, e.gamma));
      const normX = clampedGamma / 25;

      const offsetBeta = e.beta - 45;
      const clampedBeta = Math.max(-25, Math.min(25, offsetBeta));
      const normY = clampedBeta / 25;

      updateTarget(normX * 0.7, normY * 0.7);
    };

    if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
      window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    }

    return () => {
      if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
        window.removeEventListener('deviceorientation', handleOrientation);
      }
    };
  }, [state.reducedMotion, updateTarget]);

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

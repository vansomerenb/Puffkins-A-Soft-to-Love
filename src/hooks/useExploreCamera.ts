/**
 * Soft free-explore camera: pan, pinch/button zoom, gentle limits
 * Designed for iPad touch + desktop wheel
 */
import { useCallback, useEffect, useRef, useState } from 'react';

export interface CameraState {
  x: number; // pan offset px
  y: number;
  zoom: number;
}

const MIN_ZOOM = 0.72;
const MAX_ZOOM = 1.85;
const DEFAULT_ZOOM = 1;

export function useExploreCamera(opts?: {
  worldW?: number;
  worldH?: number;
  enabled?: boolean;
}) {
  const worldW = opts?.worldW ?? 1400;
  const worldH = opts?.worldH ?? 900;
  const enabled = opts?.enabled ?? true;

  const [cam, setCam] = useState<CameraState>({ x: 0, y: 0, zoom: DEFAULT_ZOOM });
  const camRef = useRef(cam);
  camRef.current = cam;

  const pointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const lastPinch = useRef<number | null>(null);
  const dragging = useRef(false);
  const lastDrag = useRef({ x: 0, y: 0 });
  const didPan = useRef(false);

  const clampCam = useCallback(
    (next: CameraState): CameraState => {
      const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next.zoom));
      // Soft pan limits scale with zoom (more room when zoomed in)
      const maxPanX = (worldW * 0.22) * zoom;
      const maxPanY = (worldH * 0.18) * zoom;
      return {
        zoom,
        x: Math.min(maxPanX, Math.max(-maxPanX, next.x)),
        y: Math.min(maxPanY, Math.max(-maxPanY, next.y)),
      };
    },
    [worldW, worldH],
  );

  const setZoom = useCallback(
    (z: number | ((prev: number) => number)) => {
      setCam((c) => {
        const zoom = typeof z === 'function' ? z(c.zoom) : z;
        return clampCam({ ...c, zoom });
      });
    },
    [clampCam],
  );

  const zoomIn = useCallback(() => setZoom((z) => z + 0.15), [setZoom]);
  const zoomOut = useCallback(() => setZoom((z) => z - 0.15), [setZoom]);
  const resetCamera = useCallback(
    () => setCam(clampCam({ x: 0, y: 0, zoom: DEFAULT_ZOOM })),
    [clampCam],
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (!enabled) return;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.current.size === 1) {
        dragging.current = true;
        didPan.current = false;
        lastDrag.current = { x: e.clientX, y: e.clientY };
      }
      if (pointers.current.size === 2) {
        const pts = [...pointers.current.values()];
        lastPinch.current = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        dragging.current = false;
      }
    },
    [enabled],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!enabled) return;
      if (!pointers.current.has(e.pointerId)) return;
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.current.size === 2 && lastPinch.current) {
        const pts = [...pointers.current.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const ratio = dist / lastPinch.current;
        lastPinch.current = dist;
        setCam((c) => clampCam({ ...c, zoom: c.zoom * ratio }));
        didPan.current = true;
        return;
      }

      if (dragging.current && pointers.current.size === 1) {
        const dx = e.clientX - lastDrag.current.x;
        const dy = e.clientY - lastDrag.current.y;
        if (Math.abs(dx) + Math.abs(dy) > 3) didPan.current = true;
        lastDrag.current = { x: e.clientX, y: e.clientY };
        setCam((c) => clampCam({ ...c, x: c.x + dx, y: c.y + dy }));
      }
    },
    [enabled, clampCam],
  );

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) lastPinch.current = null;
    if (pointers.current.size === 0) dragging.current = false;
  }, []);

  /** Returns true if this was a pan (caller should ignore as floor-tap) */
  const wasPan = useCallback(() => {
    const v = didPan.current;
    didPan.current = false;
    return v;
  }, []);

  // Mouse wheel zoom
  useEffect(() => {
    if (!enabled) return;
    const onWheel = (e: WheelEvent) => {
      // only when over explore stage — handled via attach
      if (!(e.target as HTMLElement)?.closest?.('.explore-viewport')) return;
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.08 : 0.08;
      setCam((c) => clampCam({ ...c, zoom: c.zoom + delta }));
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [enabled, clampCam]);

  return {
    cam,
    setZoom,
    zoomIn,
    zoomOut,
    resetCamera,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    wasPan,
    minZoom: MIN_ZOOM,
    maxZoom: MAX_ZOOM,
  };
}

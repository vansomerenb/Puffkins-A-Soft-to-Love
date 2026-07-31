/**
 * Explore camera: pan + zoom over a LARGER room world.
 * Zoom-out reveals more of the room; zoom is clamped so the room
 * always fills the viewport (never empty letterbox around the scene).
 */
import { useCallback, useEffect, useRef, useState } from 'react';

export interface CameraState {
  x: number;
  y: number;
  zoom: number;
}

/** World is this many times larger than the viewport on each axis */
export const WORLD_SCALE = 1.9;

/** Default zoom: slightly closer than full-room view */
const DEFAULT_ZOOM = 1.15;

export function useExploreCamera(opts?: {
  /** Multiplier for world size vs viewport (higher = more room to explore) */
  worldScale?: number;
  enabled?: boolean;
}) {
  const worldScale = opts?.worldScale ?? WORLD_SCALE;
  const enabled = opts?.enabled ?? true;

  // minZoom: entire world just covers the viewport (full room visible)
  const minZoom = 1 / worldScale;
  const maxZoom = 2.35;

  const [cam, setCam] = useState<CameraState>({
    x: 0,
    y: 0,
    zoom: DEFAULT_ZOOM,
  });
  const camRef = useRef(cam);
  camRef.current = cam;

  const viewportSize = useRef({ w: 1, h: 1 });
  const pointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const lastPinch = useRef<number | null>(null);
  const dragging = useRef(false);
  const lastDrag = useRef({ x: 0, y: 0 });
  const didPan = useRef(false);

  const clampCam = useCallback(
    (next: CameraState, vw: number, vh: number): CameraState => {
      const zoom = Math.min(maxZoom, Math.max(minZoom, next.zoom));
      // World rendered size after scale
      const worldW = vw * worldScale * zoom;
      const worldH = vh * worldScale * zoom;
      // Max pan keeps world edges from leaving the viewport
      const maxPanX = Math.max(0, (worldW - vw) / 2);
      const maxPanY = Math.max(0, (worldH - vh) / 2);
      return {
        zoom,
        x: Math.min(maxPanX, Math.max(-maxPanX, next.x)),
        y: Math.min(maxPanY, Math.max(-maxPanY, next.y)),
      };
    },
    [worldScale, minZoom, maxZoom],
  );

  const measure = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    viewportSize.current = { w: r.width || 1, h: r.height || 1 };
  }, []);

  const setZoom = useCallback(
    (z: number | ((prev: number) => number)) => {
      const { w, h } = viewportSize.current;
      setCam((c) => {
        const zoom = typeof z === 'function' ? z(c.zoom) : z;
        return clampCam({ ...c, zoom }, w, h);
      });
    },
    [clampCam],
  );

  const zoomIn = useCallback(() => setZoom((z) => z + 0.14), [setZoom]);
  const zoomOut = useCallback(() => setZoom((z) => z - 0.14), [setZoom]);
  const resetCamera = useCallback(() => {
    const { w, h } = viewportSize.current;
    setCam(clampCam({ x: 0, y: 0, zoom: DEFAULT_ZOOM }, w, h));
  }, [clampCam]);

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
      const { w, h } = viewportSize.current;

      if (pointers.current.size === 2 && lastPinch.current) {
        const pts = [...pointers.current.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const ratio = dist / lastPinch.current;
        lastPinch.current = dist;
        setCam((c) => clampCam({ ...c, zoom: c.zoom * ratio }, w, h));
        didPan.current = true;
        return;
      }

      if (dragging.current && pointers.current.size === 1) {
        const dx = e.clientX - lastDrag.current.x;
        const dy = e.clientY - lastDrag.current.y;
        if (Math.abs(dx) + Math.abs(dy) > 3) didPan.current = true;
        lastDrag.current = { x: e.clientX, y: e.clientY };
        setCam((c) => clampCam({ ...c, x: c.x + dx, y: c.y + dy }, w, h));
      }
    },
    [enabled, clampCam],
  );

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) lastPinch.current = null;
    if (pointers.current.size === 0) dragging.current = false;
  }, []);

  const wasPan = useCallback(() => {
    const v = didPan.current;
    didPan.current = false;
    return v;
  }, []);

  // Re-clamp when zoom hits limits after resize
  const reclamp = useCallback(() => {
    const { w, h } = viewportSize.current;
    setCam((c) => clampCam(c, w, h));
  }, [clampCam]);

  useEffect(() => {
    if (!enabled) return;
    const onWheel = (e: WheelEvent) => {
      if (!(e.target as HTMLElement)?.closest?.('.explore-viewport')) return;
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.09 : 0.09;
      const { w, h } = viewportSize.current;
      setCam((c) => clampCam({ ...c, zoom: c.zoom + delta }, w, h));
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
    measure,
    reclamp,
    minZoom,
    maxZoom,
    worldScale,
  };
}

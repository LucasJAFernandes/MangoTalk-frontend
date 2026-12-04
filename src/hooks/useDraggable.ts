import { useState, useCallback, useEffect, useRef } from "react";

interface UseDraggableProps {
    elementRef: React.RefObject<HTMLElement>;
    defaultPosition: { x: number; y: number };
    margin?: number;
}

export const useDraggable = ({
    elementRef,
    defaultPosition,
    margin = 16,
}: UseDraggableProps) => {
    const [position, setPosition] = useState(defaultPosition);
    const dragState = useRef<{
        startX: number;
        startY: number;
        origX: number;
        origY: number;
        dragging: boolean;
    } | null>(null);

    const clampPosition = useCallback((x: number, y: number, width: number, height: number) => {
        const maxX = window.innerWidth - width - margin;
        const maxY = window.innerHeight - height - margin;
        return {
            x: Math.min(Math.max(x, margin), Math.max(maxX, margin)),
            y: Math.min(Math.max(y, margin), Math.max(maxY, margin)),
        };
    }, [margin]);

    const onPointerDown = useCallback((e: React.PointerEvent) => {
        if ((e.target as HTMLElement).closest("button")) return;
        dragState.current = {
            startX: e.clientX,
            startY: e.clientY,
            origX: position.x,
            origY: position.y,
            dragging: false,
        };
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
    }, [position]);

    const onPointerMove = useCallback((e: React.PointerEvent) => {
        if (!dragState.current) return;
        const dx = e.clientX - dragState.current.startX;
        const dy = e.clientY - dragState.current.startY;

        if (!dragState.current.dragging && Math.hypot(dx, dy) < 4) return;
        dragState.current.dragging = true;

        const rect = elementRef.current?.getBoundingClientRect();
        const width = rect?.width ?? 0;
        const height = rect?.height ?? 0;
        const next = clampPosition(
            dragState.current.origX + dx,
            dragState.current.origY + dy,
            width,
            height
        );
        setPosition(next);
    }, [clampPosition, elementRef]);

    const onPointerUp = useCallback(() => {
        dragState.current = null;
    }, []);

    // Resize handler
    useEffect(() => {
        const handleResize = () => {
            const rect = elementRef.current?.getBoundingClientRect();
            if (!rect) return;
            setPosition((p) => clampPosition(p.x, p.y, rect.width, rect.height));
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [clampPosition, elementRef]);

    return {
        position,
        onPointerDown,
        onPointerMove,
        onPointerUp,
        setPosition,
    };
};
import { ReactNode, useRef } from "react";
import { useDraggable } from "@/hooks/useDraggable";

interface DraggableMiniBarProps {
    children: ReactNode;
}

export const DraggableMiniBar = ({ children }: DraggableMiniBarProps) => {
    const barRef = useRef<HTMLDivElement>(null);
    const { position, onPointerDown, onPointerMove, onPointerUp } = useDraggable({
        elementRef: barRef as React.RefObject<HTMLElement>,
        defaultPosition: { x: 16, y: 600 },
        margin: 16,
    });

    return (
        <div
            ref={barRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            style={{ position: "fixed", left: position.x, top: position.y, touchAction: "none" }}
            className="z-50 bg-white dark:bg-[#1c1c1c] border border-[#ede9e0] dark:border-zinc-700/40 rounded-xl shadow-lg min-w-[120px] cursor-grab active:cursor-grabbing select-none overflow-hidden"
        >
            {children}
        </div>
    );
};
import { useRef, useEffect } from "react";

interface MessageInputProps {
    value: string;
    onChange: (value: string) => void;
    onSend: () => void;
    onPaste: (e: React.ClipboardEvent) => void;
    placeholder?: string;
}

export const MessageInput = ({
    value,
    onChange,
    onSend,
    onPaste,
    placeholder = "Escreve uma mensagem..."
}: MessageInputProps) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onChange(e.target.value);
        const ta = e.target;
        ta.style.height = "auto";
        ta.style.height = Math.min(ta.scrollHeight, 160) + "px";
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey && value.trim()) {
            e.preventDefault();
            onSend();
        }
    };

    useEffect(() => {
        if (!value && textareaRef.current) {
            textareaRef.current.style.height = "auto";
        }
    }, [value]);

    return (
        <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onPaste={onPaste}
            rows={1}
            placeholder={placeholder}
            className="min-w-0 flex-1 resize-none overflow-y-auto rounded-[12px] border border-[#ede9e0] bg-[#faf7f2] px-3 py-2.5 text-[13.5px] leading-relaxed text-[#1a1510] outline-none transition-colors placeholder-[#b5afa8] focus:border-orange-400 dark:border-zinc-600 dark:bg-zinc-700/50 dark:text-white dark:placeholder-zinc-500 sm:px-4"
            style={{ maxHeight: "160px" }}
        />
    );
};
import { Paperclip, Send, Smile } from "lucide-react";
import { ActionButton } from "@/components/atoms/ActionButton";

interface InputActionsProps {
    onAttach: () => void;
    onEmojiToggle: () => void;
    onGifToggle: () => void;
    onSend: () => void;
    isSendDisabled: boolean;
}

export const InputActions = ({
    onAttach,
    onEmojiToggle,
    onGifToggle,
    onSend,
    isSendDisabled
}: InputActionsProps) => {
    return (
        <div className="flex items-center gap-1 mb-0.5">
            <ActionButton onClick={onAttach} label="Anexar ficheiro">
                <Paperclip size={17} />
            </ActionButton>

            <ActionButton onClick={onEmojiToggle} label="Emoji">
                <Smile size={17} />
            </ActionButton>
            <ActionButton onClick={onGifToggle} label="Anexar GIF">
                <p className="text-[11.5px] font-extrabold text-[#9a8f80] hover:text-orange-500 transition-colors">GIF</p>
            </ActionButton>
            <button
            onClick={onSend}
            disabled={isSendDisabled}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition-all shadow-[0_2px_10px_rgba(249,115,22,0.35)] disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Enviar mensagem"
        >
            <Send size={15} />
        </button>
        </div>
    );
};
"use client";

import { useState, useRef, useEffect } from "react";
import EmojiPicker from 'emoji-picker-react';
import { GifPicker } from "@/components/organisms/GifPicker";
import { MessageInput } from "@/components/molecules/MessageInput";
import { AttachmentList } from "@/components/molecules/AttachmentList";
import { InputActions } from "@/components/molecules/InputActions";
import { useAttachments } from "@/hooks/useAttachments";
import { useGifs } from "@/hooks/useGifs";
import { validateFile } from "@/lib/validation/file-validation";
import { SendMessageData } from "@/types/chat.types";
import type { GiphyGif } from "@/types/giphy.types";

interface InputBoxProps {
    onSend: (data: SendMessageData) => void;
    messageInput: string;
    setMessageInput: (value: string) => void;
}

export const InputBox = ({
    onSend,
    messageInput,
    setMessageInput
}: InputBoxProps) => {
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [showGifPicker, setShowGifPicker] = useState(false);

    const { selectedImages, addImages, removeImage, clearImages } = useAttachments();
    const { selectedGifs, addGif, removeGif, clearGifs } = useGifs();

    const fileInputRef = useRef<HTMLInputElement>(null);
    const emojiButtonRef = useRef<HTMLButtonElement>(null);
    const pickerRef = useRef<HTMLDivElement>(null);

    const handleSend = () => {
        if (!messageInput.trim() && selectedImages.length === 0 && selectedGifs.length === 0) return;

        onSend({
            content: messageInput,
            images: selectedImages.map(i => i.file),
            gifs: selectedGifs.map(g => g.url),
        });

        setMessageInput("");
        clearImages();
        clearGifs();
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        const items = Array.from(e.clipboardData.items);
        const files = items
            .filter(item => item.type.startsWith("image/"))
            .map(item => item.getAsFile()!)
            .filter((file): file is File => file !== undefined);

        const validFiles = files.filter((file) => {
            const result = validateFile(file);
            if (result.code !== "OK") {
                console.warn(result.message);
                return false;
            }
            return true;
        });

        if (validFiles.length) {
            addImages(validFiles);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        addImages(files);
        e.target.value = "";
    };

    const handleGifSelect = (gif: GiphyGif) => {
        addGif(gif);
        setShowGifPicker(false);
    };

    // Click outside handlers
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                pickerRef.current && !pickerRef.current.contains(event.target as Node) &&
                emojiButtonRef.current && !emojiButtonRef.current.contains(event.target as Node)
            ) {
                setShowEmojiPicker(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const hasAttachments = selectedImages.length > 0 || selectedGifs.length > 0;

    return (
        <div className="flex flex-col bg-white dark:bg-[#1e1e1e] border-t border-[#ede9e0] dark:border-zinc-700/60 flex-shrink-0 relative">
            {/* Anexos */}
            <AttachmentList
                images={selectedImages.map((img, i) => ({ id: `img-${i}`, preview: img.preview }))}
                gifs={selectedGifs}
                onRemoveImage={(id) => {
                    const index = parseInt(id.split('-')[1]);
                    removeImage(index);
                }}
                onRemoveGif={removeGif}
            />

            {/* Input e Ações */}
            <div className="flex min-w-0 items-end gap-2 px-3 py-3.5 sm:gap-3 sm:px-5">
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleFileChange}
                />

                <MessageInput
                    value={messageInput}
                    onChange={setMessageInput}
                    onSend={handleSend}
                    onPaste={handlePaste}
                />

                <InputActions
                    onAttach={() => fileInputRef.current?.click()}
                    onEmojiToggle={() => setShowEmojiPicker(!showEmojiPicker)}
                    onGifToggle={() => setShowGifPicker(!showGifPicker)}
                    onSend={handleSend}
                    isSendDisabled={!messageInput.trim() && !hasAttachments}
                />
            </div>
            {showEmojiPicker && (
                <div ref={pickerRef} className="absolute bottom-full right-0 mb-2 z-50">
                    <EmojiPicker
                        onEmojiClick={(emojiObject) => {
                            setMessageInput(messageInput + emojiObject.emoji);
                            setShowEmojiPicker(false);
                        }}
                        autoFocusSearch={false}
                    />
                </div>
            )}

            {showGifPicker && (
                <div className="absolute bottom-full right-0 mb-2 z-50">
                    <GifPicker onSelect={handleGifSelect} />
                </div>
            )}
        </div>
    );
};

export default InputBox;
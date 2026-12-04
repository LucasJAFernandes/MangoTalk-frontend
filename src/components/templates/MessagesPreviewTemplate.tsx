import { InputBox } from "@/components/organisms/InputBox";
import { ChatHeader } from "../organisms/ChatHeader";
import { user } from "../organisms/ModalInviteServer";
import Image from "next/image";

export function MessagesPreviewTemplate({
  preview,
  onBack,
  messageInput,
  setMessageInput,
  onSend,
}: {
  preview: user | null;
  onBack: () => void;
  messageInput: string;
  setMessageInput: (v: string) => void;
  onSend: () => void;
}) {
  const avatarUrl =
    preview?.avatar_url ||
    `https://api.dicebear.com/9.x/fun-emoji/svg?seed=${encodeURIComponent(preview?.name || "")}`;

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#faf7f2] h-full overflow-y-auto dark:bg-[#181818]">
      {preview ? (
        <>
          <ChatHeader name={preview.name} onBack={onBack} />
          <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-2">
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                <Image src={avatarUrl} alt={preview.name} width={80} height={80} unoptimized className="h-full w-full rounded-full object-cover" />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-[#1a1510] dark:text-white mb-2">{preview?.name}</h3>
                <p className="text-[#7a6f60] dark:text-zinc-400">Vocês ainda não conversam por aqui</p>
              </div>
            </div>
          </div>
          <InputBox
            onSend={onSend}
            messageInput={messageInput}
            setMessageInput={setMessageInput}
          />
        </>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-[#faf7f2] dark:bg-[#181818]">
          <p className="text-[#7a6f60] dark:text-zinc-400">
            Selecione uma conversa para começar
          </p>
        </div>
      )}
    </div>
  );
}

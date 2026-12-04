"use client";

import { useState } from "react";
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../atoms/Dialog";
import { Button } from "@/components/atoms/Button";
import { ChannelFormSection } from "@/components/molecules/ChannelFormSection";

interface ChannelData {
  name: string;
  private: boolean;
  type: "text" | "voice";
}

interface Props {
  type: "conversation" | "voice";
  open: boolean;
  setModal: (value: boolean) => void;
  onCreate: (data: ChannelData) => void;
}

export function ModalCreateChannel({
  type,
  setModal,
  onCreate,
}: Props) {
  const [name, setName] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);

  function handleCreate() {
    if (!name.trim()) return;

    const channel: ChannelData = {
      name: name.trim(),
      private: isPrivate,
      type: type === "conversation" ? "text" : "voice"
    };

    onCreate(channel);
  }

  return (
    <DialogContent className="sm:max-w-md p-0 overflow-hidden rounded-2xl border border-[#ede9e0] dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl">
      <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#ede9e0] dark:border-zinc-800">
        <DialogTitle className="text-base font-semibold text-[#1a1510] dark:text-white">
          Create {type === "conversation" ? "Conversation" : "Voice Channel"}
        </DialogTitle>
      </DialogHeader>

      <ChannelFormSection
        channelType={type}
        name={name}
        isPrivate={isPrivate}
        onNameChange={setName}
        onPrivacyChange={setIsPrivate}
      />

      <DialogFooter className="p-5 border-t">
        <Button variant="outline" onClick={() => setModal(false)}>
          Cancelar
        </Button>

        <Button
          disabled={!name.trim()}
          onClick={handleCreate}
          className="bg-orange-500 hover:bg-orange-600 text-white"
        >
          Create
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
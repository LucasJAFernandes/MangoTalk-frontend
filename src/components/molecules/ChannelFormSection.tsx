import { ChannelNameField } from "@/components/atoms/ChannelNameField";
import { PrivacyChannelToggle } from "@/components/atoms/PrivacyChannelToggle";

interface ChannelFormSectionProps {
  channelType: "conversation" | "voice";
  name: string;
  isPrivate: boolean;
  onNameChange: (value: string) => void;
  onPrivacyChange: (value: boolean) => void;
}

export function ChannelFormSection({
  channelType,
  name,
  isPrivate,
  onNameChange,
  onPrivacyChange,
}: ChannelFormSectionProps) {
  return (
    <div className="p-6 space-y-5">
      <ChannelNameField
        value={name}
        onChange={onNameChange}
        placeholder={
          channelType === "conversation" ? "General Chat" : "Gaming Voice"
        }
      />

      <PrivacyChannelToggle
        checked={isPrivate}
        onCheckedChange={onPrivacyChange}
      />
    </div>
  );
}

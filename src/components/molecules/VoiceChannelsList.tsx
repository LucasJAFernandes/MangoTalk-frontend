import { Channel } from "@/types/server.types";
import { ChannelItem } from "@/components/atoms/ChannelItem";
import { SectionHeader } from "@/components/atoms/SectionHeader";

interface VoiceChannelsListProps {
  channels: Channel[];
  activeChannel?: string;
  onChannelClick: (channelId: string) => void;
  onAddClick: () => void;
}

export function VoiceChannelsList({
  channels,
  activeChannel,
  onChannelClick,
  onAddClick,
}: VoiceChannelsListProps) {
  return (
    <div className="px-3 pt-3 pb-2">
      <SectionHeader
        title="Canais de voz"
        onAddClick={onAddClick}
      />
      {channels.map((channel) => (
        <ChannelItem
          key={channel.id}
          channel={channel}
          isActive={activeChannel === channel.id}
          onClick={() => onChannelClick(channel.id)}
          type="voice"
        />
      ))}
    </div>
  );
}

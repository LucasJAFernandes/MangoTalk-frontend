import { Channel } from "@/types/server.types";
import { ChannelItem } from "@/components/atoms/ChannelItem";
import { SectionHeader } from "@/components/atoms/SectionHeader";

interface TextChannelsListProps {
  channels: Channel[];
  activeChannel?: string;
  onChannelClick: (channelName: string) => void;
  onAddClick: () => void;
}

export function TextChannelsList({
  channels,
  activeChannel,
  onChannelClick,
  onAddClick,
}: TextChannelsListProps) {
  return (
    <div className="px-3 pt-4 pb-2">
      <SectionHeader
        title="Canais de texto"
        onAddClick={onAddClick}
      />
      {channels.map((channel) => (
        <ChannelItem
          key={channel.id}
          channel={channel}
          isActive={channel.name === activeChannel}
          onClick={() => onChannelClick(channel.name)}
          type="text"
        />
      ))}
    </div>
  );
}

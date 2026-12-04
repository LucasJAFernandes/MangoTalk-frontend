interface RoomIconProps {
  name: string;
  iconUrl?: string;
}

import Image from "next/image";

export function RoomIcon({ name, iconUrl }: RoomIconProps) {
  return (
    <div
      className="shrink-0 flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.12)] overflow-hidden"
      style={{
        width: "80px",
        height: "80px",
        borderRadius: "12px",
      }}
    >
      <Image
        className="font-mono text-white object-cover w-full h-full"
        style={{ borderRadius: "12px" }}
        src={
          iconUrl ||
          `https://api.dicebear.com/9.x/shapes/svg?seed=${encodeURIComponent(
            name
          )}&size=80`
        }
        alt={name}
        width={80}
        height={80}
        unoptimized
      />
    </div>
  );
}

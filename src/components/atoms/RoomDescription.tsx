interface RoomDescriptionProps {
  description: string;
}

export function RoomDescription({ description }: RoomDescriptionProps) {
  return (
    <p className="text-[13px] text-[#7a6f60] m-0 mb-2 leading-[1.4]">
      {description}
    </p>
  );
}

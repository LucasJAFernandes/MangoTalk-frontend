import { RoomDescription } from "@/components/atoms/RoomDescription";

interface RoomContentProps {
  name: string;
  description: string;
}

export function RoomContent({ name, description }: RoomContentProps) {
  return (
    <div className="flex-1 min-w-0">
      <div className="flex items-center justify-between gap-2 mb-[3px]">
        <h3 className="text-[15.5px] font-bold dark:text-white text-[#1a1510] m-0">
        {name}
        </h3>
      </div>
      <RoomDescription description={description} />
    </div>
  );
}

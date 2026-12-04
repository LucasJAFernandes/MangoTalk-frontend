import { Label } from "@/components/atoms/Label";
import { SearchInput } from "@/components/atoms/SearchInput";

interface ChannelNameFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

export function ChannelNameField({
  value,
  onChange,
  placeholder = "Channel name",
  label = "Name",
}: ChannelNameFieldProps) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <SearchInput
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

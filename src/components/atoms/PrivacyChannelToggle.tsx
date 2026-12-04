import { Switch } from "@/components/atoms/Switch";

interface PrivacyChannelToggleProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function PrivacyChannelToggle({
  checked,
  onCheckedChange,
}: PrivacyChannelToggleProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-3">
      <div>
        <p className="font-medium">Private Channel</p>
        <p className="text-sm text-muted-foreground">
          Apenas membros admins podem entrar.
        </p>
      </div>

      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

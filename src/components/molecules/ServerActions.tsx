import { Bell, LogOut, Settings, UserPlus } from "lucide-react";

interface ServerAction {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

interface ServerActionsProps {
  onInvite: () => void;
  onNotifications?: () => void;
  onSettings?: () => void;
  onExit: () => void;
}

export function ServerActions({
  onInvite,
  onNotifications,
  onSettings,
  onExit,
}: ServerActionsProps) {
  const actions: ServerAction[] = [
    { icon: <UserPlus size={14} />, label: "Convidar", onClick: onInvite },
    { icon: <Bell size={14} />, label: "Notificações", onClick: onNotifications },
    { icon: <Settings size={14} />, label: "Definições", onClick: onSettings },
    { icon: <LogOut size={14} />, label: "Sair", onClick: onExit },
  ];

  return (
    <div className="grid grid-cols-4 gap-1 px-4 py-3 border-b border-[#ede9e0] dark:border-zinc-700/60">
      {actions.map((action) => (
        <div key={action.label} className="flex flex-col items-center gap-1">
          <button
            className="w-10 h-10 flex items-center justify-center rounded-[11px] bg-[#faf7f2] dark:bg-zinc-700/40 hover:bg-[#fff3e6] dark:hover:bg-zinc-600 text-[#4a4030] dark:text-white transition-all"
            onClick={action.onClick}
            title={action.label}
          >
            {action.icon}
          </button>
        </div>
      ))}
    </div>
  );
}

import { MoreHorizontal, Phone, Search, Video } from "lucide-react";
const HEADER_ACTIONS = [
  { icon: <Search />, label: "Pesquisar" },
  { icon: <Phone />, label: "Chamada" },
  { icon: <Video />, label: "Vídeo" },
  { icon: <MoreHorizontal />, label: "Mais" },
];
export function ChatHeader({
  name,
  onBack,
}: {
  name: string;
  onBack: () => void;
}) {
  return (
    <div className="flex items-center justify-between px-5 py-3.5 bg-white dark:bg-[#1e1e1e] border-b border-[#ede9e0] dark:border-zinc-700">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-[#7a6f60] dark:text-zinc-400 hover:text-[#1a1510] dark:hover:text-white mr-1 text-lg transition-colors"
        >
          ‹
        </button>
        <div>
            <div className="text-[14px] font-bold text-[#1a1510] dark:text-white">{name}</div>
        </div>
      </div>
      <div className="flex items-center gap-1">
        {HEADER_ACTIONS.map((action) => (
          <button
            key={action.label}
            title={action.label}
            className="w-9 h-9 flex items-center justify-center rounded-[10px] text-[#7a6f60] dark:text-zinc-400 hover:bg-[#faf7f2] dark:hover:bg-zinc-700 hover:text-[#1a1510] dark:hover:text-white transition-all text-base"
          >
            {action.icon}
          </button>
        ))}
      </div>
    </div>
  );
}

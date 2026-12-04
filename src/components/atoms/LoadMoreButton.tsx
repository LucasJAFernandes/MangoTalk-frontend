interface LoadMoreButtonProps {
  loading: boolean;
  onClick: () => void;
}

export function LoadMoreButton({ loading, onClick }: LoadMoreButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="flex cursor-pointer items-center justify-center gap-2 rounded-[14px] border-[1.5px] border-dashed border-[#ddd8cc] bg-transparent px-4 py-[14px] text-[13.5px] font-semibold text-[#9a8f80] transition-all hover:border-orange-500 dark:hover:bg-zinc-800 hover:bg-[#fff8f4] hover:text-orange-500"
    >
      ↓ Carregar mais salas
    </button>
  );
}

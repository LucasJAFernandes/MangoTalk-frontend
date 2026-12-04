interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  hasNext: boolean;
  onPreviousClick: () => void;
  onNextClick: () => void;
}

export function PaginationControls({
  currentPage,
  totalPages,
  hasNext,
  onPreviousClick,
  onNextClick,
}: PaginationControlsProps) {
  return (
    <div className="flex items-center justify-between pt-1">
      <button
        onClick={onPreviousClick}
        disabled={currentPage === 1}
        className="text-xs text-[#7a6f60] dark:text-zinc-400 disabled:opacity-30 hover:text-orange-500 transition-colors"
      >
        ← Anterior
      </button>
      <span className="text-xs text-[#9a8f80]">
        {currentPage} / {totalPages}
      </span>
      <button
        onClick={onNextClick}
        disabled={!hasNext}
        className="text-xs text-[#7a6f60] dark:text-zinc-400 disabled:opacity-30 hover:text-orange-500 transition-colors"
      >
        Próximo →
      </button>
    </div>
  );
}

interface FavoriteStarProps {
  onToggle?: () => void;
}

export function FavoriteStar({ onToggle }: FavoriteStarProps) {
  return (
    <button
      onClick={onToggle}
      className="self-end text-[#9a8f80] hover:text-orange-500 transition-colors text-lg mb-1"
    >
      ☆
    </button>
  );
}

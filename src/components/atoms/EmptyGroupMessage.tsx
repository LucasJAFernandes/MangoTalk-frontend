interface EmptyGroupMessageProps {
  hasSearch: boolean;
}

export function EmptyGroupMessage({ hasSearch }: EmptyGroupMessageProps) {
  return (
    <p className="text-sm text-center text-[#9a8f80] dark:text-zinc-500 py-4">
      {hasSearch ? "Nenhum amigo encontrado" : "Sem amigos para adicionar"}
    </p>
  );
}

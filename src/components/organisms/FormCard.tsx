import { ReactNode } from "react";

interface FormCardProps {
  children: ReactNode;
  title?: string;
  description?: string;
  footer?: ReactNode;
  showBrand?: boolean;
  maxWidth?: "md" | "lg";
}

export default function FormCard({
  children,
  title,
  description,
  footer,
  showBrand = false,
  maxWidth = "md",
}: FormCardProps) {
  return (
    <section className={`w-full overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-[#1e1e1e] ${maxWidth === "lg" ? "max-w-lg" : "max-w-md"}`}>
      {(showBrand || title || description) && (
        <header className="space-y-2 px-6 pt-6 text-center">
          {showBrand && <p className="text-sm font-semibold tracking-wide text-orange-500">MangoTalk</p>}
          {title && <h1 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h1>}
          {description && <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>}
        </header>
      )}
      <div>{children}</div>
      {footer && <footer className="flex items-center justify-between gap-4 border-t px-6 py-4">{footer}</footer>}
    </section>
  );
}
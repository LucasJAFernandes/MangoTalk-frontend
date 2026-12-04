import LogoImage from "@/components/atoms/LogoImage";
import { ThemeToggle } from "@/components/molecules/ThemeToggle";

export const SiteHeader = () => {
  return (
    <header className="sticky top-0 supports-backdrop-blur:bg-white/60 dark:supports-backdrop-blur:bg-black/30">
      <div className="mt-2 h-14 w-full px-6 flex items-center justify-between">
        <div className="relative w-8 h-8 sm:w-10 sm:h-10 md:w-50 md:h-50">
          <LogoImage text={false} />
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle compressed={true} />
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;
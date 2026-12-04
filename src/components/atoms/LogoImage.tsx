"use client"
import { useTheme } from 'next-themes';
import SkeletonImage from "./ImageSkeleton";

export default function LogoImage({ text }: { text: boolean }) {
    const { resolvedTheme } = useTheme();
    const getLogoSrc = () => {
        if (text) {
            return resolvedTheme === 'dark' ? '/logo_white.png' : '/logo.png';
        }
        return '/logo_notext.png';
    };

    return (
        <div >
            <SkeletonImage
                src={getLogoSrc()}
                fill={true}
                className="object-contain"
                alt="Logo"
                priority
            />
        </div>
    );
}
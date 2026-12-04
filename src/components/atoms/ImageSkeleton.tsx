"use client";
import { useState } from "react";
import Image, { ImageProps } from "next/image";

interface SkeletonImageProps extends Omit<ImageProps, "onLoad" | "className"> {
    className?: string;
    wrapperClassName?: string;
    skeletonClassName?: string;
}

export default function SkeletonImage({ className, wrapperClassName, skeletonClassName, alt, ...imageProps }: SkeletonImageProps) {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div className={` ${wrapperClassName ?? ""}`}>
            {!isLoaded && (
                <div
                    className={`absolute inset-0 animate-pulse rounded-lg bg-neutral-300/20 ${skeletonClassName ?? ""
                        }`}
                />
            )}

            <Image
                {...imageProps}
                alt={alt ?? ""}
                onLoad={() => setIsLoaded(true)}
                className={`transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"
                    } ${className ?? ""}`}
            />
        </div>
    );
}
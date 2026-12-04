"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Image from "next/image";

export interface SafeMarkdownProps {
  children?: string;
  className?: string;
}

export function SafeMarkdown({ children, className }: SafeMarkdownProps) {
  if (!children) return null;

  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ node, href, children, ...props }) => {
            const nodeHref = node?.properties.href;
            const safeHref = href || (typeof nodeHref === "string" ? nodeHref : undefined);
            const isSafe =
              !safeHref ||
              safeHref.startsWith("http://") ||
              safeHref.startsWith("https://") ||
              safeHref.startsWith("mailto:") ||
              (safeHref.startsWith("/") && !safeHref.startsWith("//"));
            return isSafe ? (
              <a
                {...props}
                href={safeHref}
                rel="noopener noreferrer"
                target={safeHref?.startsWith("http") ? "_blank" : undefined}
              >
                {children}
              </a>
            ) : (
              <span {...props}>{children}</span>
            );
          },
          img: ({ node, src, alt, ...props }) => {
            const nodeSrc = node?.properties.src;
            const safeSrc = src || (typeof nodeSrc === "string" ? nodeSrc : undefined);
            const isSafe =
              typeof safeSrc === "string" &&
              (safeSrc.startsWith("http://") ||
                safeSrc.startsWith("https://") ||
                safeSrc.startsWith("data:") ||
                (safeSrc.startsWith("/") && !safeSrc.startsWith("//")) ||
                safeSrc.startsWith("blob:"));
            return isSafe ? (
              <Image
                {...props}
                src={safeSrc}
                alt={alt ?? ""}
                width={640}
                height={360}
                unoptimized
                loading="lazy"
                decoding="async"
              />
            ) : (
              <span>Imagem bloqueada por motivos de segurança</span>
            );
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

import Image from "next/image";
import type { MDXComponents } from "mdx/types";
import { PLACEHOLDERS } from "@/app/[lang]/(main)/blog/_lib/placeholders";

function BlurImage({
  url,
  alt,
  priority,
}: {
  url: string;
  alt: string;
  priority?: boolean;
}) {
  const entry = PLACEHOLDERS[url];
  if (!entry) {
    throw new Error(
      `No blur placeholder for ${url}. Run \`pnpm generate-placeholders\`.`,
    );
  }
  return (
    <div className="not-prose overflow-hidden rounded-md">
      <Image
        src={url}
        alt={alt}
        width={entry.width}
        height={entry.height}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        unoptimized
        className="block h-auto w-full"
        placeholder="blur"
        blurDataURL={entry.blurDataURL}
      />
    </div>
  );
}

const components: MDXComponents = { BlurImage };

export function useMDXComponents(): MDXComponents {
  return components;
}

import placeholders from "@/app/[lang]/(main)/blog/_data/placeholders.json";

export type Placeholder = {
  blurDataURL: string;
  width: number;
  height: number;
};

export const PLACEHOLDERS: Partial<Record<string, Placeholder>> = placeholders;

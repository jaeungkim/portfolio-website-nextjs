import type { ReactNode } from "react";
import { ExternalLink } from "@/app/[lang]/(main)/resume/_components/ExternalLink";
import { ResumeSection } from "@/app/[lang]/(main)/resume/_components/ResumeSection";
import { ResumeSectionItem } from "@/app/[lang]/(main)/resume/_components/ResumeSectionItem";
import { ResumeStack } from "@/app/[lang]/(main)/resume/_components/ResumeStack";
import { ResumeBullets } from "@/app/[lang]/(main)/resume/_components/ResumeBullets";
import { ExperienceDurationPill } from "@/app/[lang]/(main)/resume/_components/ExperienceDurationPill";
import { getDictionary } from "@/i18n/dictionaries";

const E8IGHT_STACK = [
  "TypeScript",
  "React",
  "Next.js",
  "Nest.js",
  "PostgreSQL",
  "TanStack Query",
  "Zustand",
  "Tailwind CSS",
  "Radix UI",
  "Canvas API",
  "D3.js",
  "React Flow",
  "WebGPU",
  "Vite",
  "Vitest",
  "Docker",
  "Kubernetes",
  "Argo CD",
  "Jenkins",
  "AWS",
  "Claude Code",
];

const E8IGHT_URL = "https://e8ight.co.kr/ndx-pro/";

const PROJECTS = [
  {
    key: "aidd",
    href: "https://jaeungkim.notion.site/423c3276c40c8153827af486c4a5d256",
  },
  {
    key: "designSystem",
    href: "https://jaeungkim.notion.site/423c3276c40c81208f74f12d6633b7f1",
  },
  {
    key: "hyundai",
    href: "https://jaeungkim.notion.site/35fc3276c40c81d7920bc177b5130845",
  },
  {
    key: "naxis",
    href: "https://jaeungkim.notion.site/434c3276c40c81bca0a5fc1a9f14154d",
  },
  {
    key: "digitalTwin",
    href: "https://jaeungkim.notion.site/354c3276c40c800eaf1df6aa708079cc",
  },
] as const;

const PRODUCTS = [
  {
    key: "ndxCloud",
    href: "https://jaeungkim.notion.site/24bc3276c40c80b4afcef5f74478cbb5",
  },
  {
    key: "pmis",
    href: "https://jaeungkim.notion.site/1d4c3276c40c809ca6dad49c9ce5f1b4",
  },
  { key: "viewer3d", href: undefined },
  {
    key: "epc",
    href: "https://jaeungkim.notion.site/1d4c3276c40c8056a15cd797331f9d02",
  },
] as const;

const PAST_ROLES = [
  {
    key: "flashee",
    stack: [
      "React",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Supabase",
      "Shopify",
      "AWS",
    ],
  },
  {
    key: "iclinic",
    stack: [
      "Angular",
      "Node.js",
      "Express.js",
      "MongoDB",
      "SASS",
      "Framer Motion",
      "GSAP",
      "WebGL",
      "Three.js",
      "AWS",
    ],
  },
  {
    key: "catalx",
    stack: ["React", "GraphQL", "AWS", "Figma"],
  },
] as const;

export async function ResumeWork() {
  const dict = await getDictionary();
  const { sections, experience } = dict.resume;
  const e8ight = experience.e8ight;
  const { products } = e8ight.projects;

  return (
    <ResumeSection
      id="experience"
      title={sections.experience}
      aside={<ExperienceDurationPill />}
    >
      <ResumeSectionItem
        title={e8ight.company}
        href={E8IGHT_URL}
        period={e8ight.period}
        role={e8ight.role}
        location={e8ight.location}
      >
        <ResumeStack items={E8IGHT_STACK} />

        <div className="space-y-8 pt-2">
          {PROJECTS.map(({ key, href }) => {
            const project = e8ight.projects[key];

            return (
              <WorkProject
                key={key}
                title={project.title}
                href={href}
                period={project.period}
                role={project.role}
                description={project.description}
              >
                <ResumeBullets items={project.bullets} />
              </WorkProject>
            );
          })}

          <WorkProject title={products.title}>
            {PRODUCTS.map(({ key, href }) => (
              <WorkProjectPart
                key={key}
                title={products.items[key].title}
                href={href}
                bullets={products.items[key].bullets}
              />
            ))}
          </WorkProject>
        </div>
      </ResumeSectionItem>

      {PAST_ROLES.map((role) => {
        const entry = experience[role.key];

        return (
          <ResumeSectionItem
            key={role.key}
            title={entry.company}
            period={entry.period}
            role={entry.role}
            location={entry.location}
          >
            <ResumeStack items={role.stack} />
            <p className="text-sm leading-relaxed">{entry.description}</p>
            <ResumeBullets items={entry.bullets} />
          </ResumeSectionItem>
        );
      })}
    </ResumeSection>
  );
}

interface WorkProjectProps {
  title: string;
  href?: string;
  period?: string;
  role?: string;
  description?: string;
  children: ReactNode;
}

function WorkProject({
  title,
  href,
  period,
  role,
  description,
  children,
}: WorkProjectProps) {
  return (
    <div className="space-y-3">
      <div className="space-y-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <h4 className="text-base font-semibold">
            {href ? <ExternalLink href={href}>{title}</ExternalLink> : title}
          </h4>
          {period && (
            <p className="text-sm tabular-nums text-muted-foreground">
              {period}
            </p>
          )}
        </div>
        {role && <p className="text-sm text-muted-foreground">{role}</p>}
      </div>
      {description && <p className="text-sm leading-relaxed">{description}</p>}
      {children}
    </div>
  );
}

interface WorkProjectPartProps {
  title: string;
  href?: string;
  bullets: readonly string[];
}

function WorkProjectPart({ title, href, bullets }: WorkProjectPartProps) {
  return (
    <div className="space-y-1.5">
      <h5 className="text-sm font-semibold">
        {href ? <ExternalLink href={href}>{title}</ExternalLink> : title}
      </h5>
      <ResumeBullets items={bullets} />
    </div>
  );
}

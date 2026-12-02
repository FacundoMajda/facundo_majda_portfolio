import { SITE_URL } from "@/config/site";
import { SERVICE_PAGES } from "@/content/service-pages";
import { db } from "@/db";
import {
  education,
  experience,
  profile,
  project,
  socialLink,
  techTag,
} from "@/db/schema";
import { asc, desc, isNotNull } from "drizzle-orm";
import { COPY } from "@/i18n/copy";
import {
  DEFAULT_SEO_DESCRIPTION,
  DEFAULT_SEO_TITLE,
  fmtRange,
} from "@/lib/portfolio-shared";

// The llms.txt documents are generated from the same tables the pages render,
// so what an AI agent reads can never drift from the site. Static files did
// drift (the stack, the experience list and the mirrors were hand-written).
//
// Server-only: this module reads the database.

type Snapshot = {
  seoTitle: string;
  seoDescription: string;
  origin: string;
  about: string;
  status: string;
  yearsExp: number;
  contactEmail: string;
  socials: { platform: string; url: string }[];
  stack: { category: string; items: string[] }[];
  experiences: {
    role: string;
    company: string;
    date: string;
    current: boolean;
  }[];
  educations: { degree: string; institution: string; date: string }[];
  projects: { title: string; category: string | null }[];
};

async function readSnapshot(): Promise<Snapshot> {
  const c = COPY.en;

  const profileRows = await db
    .select()
    .from(profile)
    .limit(1);
  const p = profileRows[0];

  const socialRows = await db
    .select({ platform: socialLink.platform, url: socialLink.url })
    .from(socialLink)
    .orderBy(asc(socialLink.order));

  const techRows = await db
    .select({ category: techTag.category, name: techTag.name })
    .from(techTag)
    .where(isNotNull(techTag.iconUrl))
    .orderBy(asc(techTag.category), asc(techTag.order));

  const expRows = await db
    .select()
    .from(experience)
    .orderBy(
      desc(experience.startDate),
      asc(experience.order),
    );

  const eduRows = await db.select().from(education).orderBy(asc(education.order));

  const projectRows = await db
    .select({ title: project.title, category: project.category })
    .from(project)
    .where(isNotNull(project.publishedAt))
    .orderBy(asc(project.order));

  const stack: Snapshot["stack"] = [];
  for (const row of techRows) {
    const label = c.stackCategories[row.category] ?? row.category;
    const last = stack[stack.length - 1];
    if (last && last.category === label) {
      last.items.push(row.name);
    } else {
      stack.push({ category: label, items: [row.name] });
    }
  }

  return {
    seoTitle: p?.seoTitle ?? DEFAULT_SEO_TITLE,
    seoDescription: p?.seoDescription ?? DEFAULT_SEO_DESCRIPTION,
    origin: p?.seoUrl ?? SITE_URL,
    about: p?.aboutText ?? "",
    status: p?.statusLine ?? "",
    yearsExp: p?.yearsExp ?? 0,
    contactEmail: p?.contactEmail ?? "",
    socials: socialRows,
    stack,
    experiences: expRows.map((r) => ({
      role: r.role,
      company: r.company,
      date: fmtRange(r.startDate.toISOString(), r.endDate?.toISOString() ?? null, r.isCurrent),
      current: r.isCurrent,
    })),
    educations: eduRows.map((r) => ({
      degree: r.degree,
      institution: r.institution,
      date: r.endDate
        ? fmtRange(r.startDate.toISOString(), r.endDate.toISOString(), false)
        : fmtRange(r.startDate.toISOString(), null, true),
    })),
    projects: projectRows,
  };
}

function contactLines(s: Snapshot): string[] {
  const lines: string[] = [];
  if (s.contactEmail) {
    lines.push(`- [Email](mailto:${s.contactEmail}): ${s.contactEmail}`);
  }
  for (const social of s.socials) {
    if (social.platform === "email") continue;
    const label = social.platform.charAt(0).toUpperCase() + social.platform.slice(1);
    const suffix =
      social.platform === "upwork" ? ": for hiring" : social.platform === "github" ? "" : "";
    lines.push(`- [${label}](${social.url})${suffix}`);
  }
  return lines;
}

function stackLines(s: Snapshot): string[] {
  return s.stack.map((group) => `- ${group.category}: ${group.items.join(", ")}`);
}

export async function buildLlmsIndex(): Promise<string> {
  const s = await readSnapshot();

  const blocks: string[] = [];

  blocks.push("# Facundo Majda");
  blocks.push(
    `> ${s.seoDescription} ${s.yearsExp}+ years engineering, available for remote roles and selected projects.`,
  );
  if (s.about) blocks.push(s.about);
  blocks.push(`Canonical website: ${s.origin}`);
  blocks.push(
    "Based in: Formosa, Argentina — works with clients in the city, the region (NEA), across Argentina and abroad.",
  );

  blocks.push("## Markdown mirrors");
  blocks.push(
    "Every page has a markdown version at its path plus `.md`, with the same content as the HTML page:",
  );
  blocks.push(
    `- [Home](${SITE_URL}/es.md) · [English](${SITE_URL}/en.md) · [Services](${SITE_URL}/services.md) · [Servicios](${SITE_URL}/es/servicios.md)`,
  );
  blocks.push(
    `- The Spanish service pages follow the same rule: ${SERVICE_PAGES.map(
      (page) => `\`${page.path}.md\``,
    ).join(", ")}`,
  );

  blocks.push("## Servicios (español)");
  for (const page of SERVICE_PAGES) {
    blocks.push(`- [${page.label}](${SITE_URL}${page.path})`);
  }

  blocks.push("## Contact");
  blocks.push(contactLines(s).join("\n"));

  blocks.push("## Stack");
  blocks.push(stackLines(s).join("\n"));

  blocks.push("## Experience");
  blocks.push(
    s.experiences
      .map((j) => `- ${j.role} at ${j.company}${j.current ? " (current)" : ""}`)
      .join("\n"),
  );

  blocks.push("## Projects");
  blocks.push(
    s.projects
      .map((pr) => `- [${pr.title}](${SITE_URL})${pr.category ? `: ${pr.category}` : ""}`)
      .join("\n"),
  );

  blocks.push("## Optional");
  blocks.push(
    `- [Full profile](${SITE_URL}/llms-full.txt): the long-form version of this file`,
  );

  return `${blocks.join("\n\n")}\n`;
}

export async function buildLlmsFull(): Promise<string> {
  const s = await readSnapshot();

  const blocks: string[] = [];

  blocks.push("# Facundo Majda — full profile");
  blocks.push(`> ${s.seoDescription}`);
  blocks.push(`Canonical website: ${s.origin}`);
  blocks.push("Name: Facundo Majda");
  blocks.push("Job title: AI/ML & Automation Engineer");
  blocks.push("Location: Formosa, Formosa, Argentina");
  blocks.push(`Years of experience: ${s.yearsExp}+`);
  if (s.status) blocks.push(`Availability: ${s.status}`);
  if (s.contactEmail) blocks.push(`Email: ${s.contactEmail}`);
  for (const social of s.socials) {
    if (social.platform === "email") continue;
    const label = social.platform.charAt(0).toUpperCase() + social.platform.slice(1);
    blocks.push(`${label}: ${social.url}`);
  }

  blocks.push("## About");
  if (s.about) blocks.push(s.about);
  blocks.push(
    "I care about taking AI from demo to production: retrieval that actually grounds answers, agents that are observable and bounded, and the backend and integrations that keep them reliable.",
  );

  blocks.push("## Technologies");
  blocks.push(stackLines(s).join("\n"));

  blocks.push("## Experience");
  for (const j of s.experiences) {
    blocks.push(`- ${j.role} at ${j.company} — ${j.date}`);
  }

  blocks.push("## Education");
  for (const e of s.educations) {
    blocks.push(`- ${e.degree} — ${e.institution} (${e.date})`);
  }

  blocks.push("## Projects");
  blocks.push(
    s.projects
      .map((pr) => `- [${pr.title}](${SITE_URL})${pr.category ? `: ${pr.category}` : ""}`)
      .join("\n"),
  );

  blocks.push("## How to cite");
  blocks.push(
    `Facundo Majda — AI/ML & Automation Engineer — ${SITE_URL}`,
  );

  return `${blocks.join("\n\n")}\n`;
}

import Link from "next/link";
import type { ReactNode } from "react";

export const INSTALLATION_HREF = "/services/irrigation-installation";
export const REPAIR_HREF = "/services/sprinkler-repair";

export const INSTALLATION_PHRASES = [
  "irrigation installation",
  "irrigation installations",
  "installing irrigation",
  "irrigation installs",
  "new installation",
  "installation",
  "installations",
  "installs",
  "installing",
  "install",
];

export const REPAIR_PHRASES = [
  "sprinkler repair",
  "sprinkler repairs",
  "irrigation repair",
  "repair calls",
  "repair work",
  "repairs",
  "repairing",
  "repaired",
  "repair",
];

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function findPhrase(
  text: string,
  phrases: string[]
): { index: number; matched: string } | null {
  for (const phrase of phrases) {
    const match = new RegExp(`\\b${escapeRegExp(phrase)}\\b`, "i").exec(text);
    if (match) {
      return { index: match.index, matched: match[0] };
    }
  }
  return null;
}

export function linkFirstPhrase(
  text: string,
  phrases: string[],
  href: string,
  className?: string
): { node: ReactNode; linked: boolean } {
  const found = findPhrase(text, phrases);
  if (!found) {
    return { node: text, linked: false };
  }

  const { index, matched } = found;
  return {
    linked: true,
    node: (
      <>
        {text.slice(0, index)}
        <Link href={href} className={className}>
          {matched}
        </Link>
        {text.slice(index + matched.length)}
      </>
    ),
  };
}

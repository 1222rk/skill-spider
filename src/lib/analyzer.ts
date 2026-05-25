import { SKILL_LIBRARY } from "./skill-library";

export type SkillLevel = "High" | "Medium" | "Low";

export interface SkillResult {
  name: string;
  category: string;
  level: SkillLevel;
  jdCount: number;
}

function countOccurrences(text: string, keywords: string[]): number {
  const lower = text.toLowerCase();
  let total = 0;
  for (const kw of keywords) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b${escaped}\\b`, "gi");
    const matches = lower.match(regex);
    if (matches) total += matches.length;
  }
  return total;
}

export function analyzeGap(jdText: string, cvText: string): SkillResult[] {
  const jdScores: { name: string; category: string; count: number }[] = [];

  for (const [name, entry] of Object.entries(SKILL_LIBRARY)) {
    const count = countOccurrences(jdText, entry.keywords);
    if (count > 0) {
      jdScores.push({ name, category: entry.category, count });
    }
  }

  jdScores.sort((a, b) => b.count - a.count);
  const top6 = jdScores.slice(0, 6);

  if (top6.length === 0) return [];

  return top6.map((skill) => {
    const entry = SKILL_LIBRARY[skill.name];
    const cvCount = countOccurrences(cvText, entry.keywords);
    let level: SkillLevel;
    if (cvCount >= 3) level = "High";
    else if (cvCount >= 1) level = "Medium";
    else level = "Low";

    return {
      name: skill.name,
      category: skill.category,
      level,
      jdCount: skill.count,
    };
  });
}

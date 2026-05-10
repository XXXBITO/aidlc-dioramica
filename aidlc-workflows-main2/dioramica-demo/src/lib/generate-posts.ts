import { characters } from "../data/characters";
import { buildGenerationPrompt, buildDissonancePrompt } from "./build-prompt";
import type { FeedPost, UserProfile, DiaryEntry, CalendarEvent } from "../types";

function getTimeAgo(minutesAgo: number): string {
  if (minutesAgo < 60) return `${minutesAgo}分前`;
  const hours = Math.floor(minutesAgo / 60);
  if (hours < 24) return `${hours}時間前`;
  return `${Math.floor(hours / 24)}日前`;
}

function parseGeneratedPosts(text: string): string[] {
  return text
    .split("---")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export interface GenerateOptions {
  apiKey: string;
  profile: UserProfile;
  diaryEntries: DiaryEntry[];
  calendarEvents: CalendarEvent[];
  /** 不協和音モードで生成するキャラID（20件に1回セットされる） */
  dissonanceCharacterId?: string;
}

export async function generateFeedPosts(
  options: GenerateOptions
): Promise<FeedPost[]> {
  const { apiKey, profile, diaryEntries, calendarEvents, dissonanceCharacterId } = options;
  const allPosts: FeedPost[] = [];
  let minutesAgo = 3;

  // 毎回全キャラではなく、ランダムに5〜7体を選んで生成（コスト・速度のバランス）
  const shuffled = [...characters].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, Math.min(7, shuffled.length));

  // 並列でAPI呼び出し
  const results = await Promise.allSettled(
    selected.map(async (character) => {
      const isDissonance = character.id === dissonanceCharacterId;
      const prompt = isDissonance
        ? buildDissonancePrompt(character, profile, diaryEntries, calendarEvents)
        : buildGenerationPrompt(character, profile, diaryEntries, calendarEvents);

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-haiku-4-5-20251001",
          max_tokens: 512,
          system: prompt.system,
          messages: [{ role: "user", content: prompt.user }],
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API error ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      const text = data.content?.[0]?.text ?? "";
      return { character, texts: parseGeneratedPosts(text), isDissonance };
    })
  );

  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Character generation failed:", result.reason);
      continue;
    }

    const { character, texts, isDissonance } = result.value;
    for (const text of texts) {
      allPosts.push({
        id: `${character.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        characterId: character.id,
        characterName: character.name,
        characterAvatar: character.avatar,
        content: text,
        timestamp: getTimeAgo(minutesAgo),
        isDissonance,
      });
      minutesAgo += Math.floor(Math.random() * 20) + 5;
    }
  }

  return allPosts.sort(() => Math.random() - 0.5);
}

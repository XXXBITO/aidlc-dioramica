import { characters } from "../data/characters";
import { buildBroadcastPrompt } from "./build-prompt";
import type { FeedPost, UserProfile, DiaryEntry, CalendarEvent } from "../types";

export interface BroadcastOptions {
  apiKey: string;
  command: string;
  profile: UserProfile;
  diaryEntries: DiaryEntry[];
  calendarEvents: CalendarEvent[];
  maxCharacters?: number;
}

function getTimeAgo(minutesAgo: number): string {
  if (minutesAgo < 60) return `${minutesAgo}分前`;
  const hours = Math.floor(minutesAgo / 60);
  if (hours < 24) return `${hours}時間前`;
  return `${Math.floor(hours / 24)}日前`;
}

export async function generateBroadcastPosts(
  options: BroadcastOptions
): Promise<FeedPost[]> {
  const {
    apiKey,
    command,
    profile,
    diaryEntries,
    calendarEvents,
    maxCharacters = 10,
  } = options;

  // コスト制御: 全キャラをシャッフルして上限数を選出
  const selected = [...characters]
    .sort(() => Math.random() - 0.5)
    .slice(0, maxCharacters);

  const results = await Promise.allSettled(
    selected.map(async (character) => {
      const prompt = buildBroadcastPrompt(
        character,
        command,
        profile,
        diaryEntries,
        calendarEvents
      );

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
          max_tokens: 256,
          system: prompt.system,
          messages: [{ role: "user", content: prompt.user }],
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API error ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      const text = (data.content?.[0]?.text ?? "").trim();
      return { character, text };
    })
  );

  const posts: FeedPost[] = [];
  let minutesAgo = 1;

  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Broadcast generation failed:", result.reason);
      continue;
    }
    const { character, text } = result.value;
    if (!text) continue;
    posts.push({
      id: `broadcast-${character.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      characterId: character.id,
      characterName: character.name,
      characterAvatar: character.avatar,
      content: text,
      timestamp: getTimeAgo(minutesAgo),
    });
    minutesAgo++;
  }

  // 生成順をシャッフルして一斉感を演出
  return posts.sort(() => Math.random() - 0.5);
}

import { characters } from "../data/characters";
import { buildPileOnPrompt, buildApologyPrompt } from "./build-prompt";
import type { FeedPost, PileOnOptions } from "../types";

function getTimeAgo(minutesAgo: number): string {
  if (minutesAgo < 60) return `${minutesAgo}分前`;
  const hours = Math.floor(minutesAgo / 60);
  if (hours < 24) return `${hours}時間前`;
  return `${Math.floor(hours / 24)}日前`;
}

async function callClaude(
  apiKey: string,
  prompt: { system: string; user: string }
): Promise<string> {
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
  return (data.content?.[0]?.text ?? "").trim();
}

export async function generatePileOnPosts(
  options: PileOnOptions
): Promise<FeedPost[]> {
  const {
    apiKey,
    targetCharacterId,
    targetCharacterName,
    profile,
  } = options;

  // 擁護側: 対象キャラを除いた最大5体をランダム選出
  const defenders = [...characters]
    .filter((c) => c.id !== targetCharacterId)
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);

  // 謝罪側: 批判されたキャラ自身
  const target = characters.find((c) => c.id === targetCharacterId);

  const tasks: Array<{ characterId: string; characterName: string; characterAvatar: string; prompt: { system: string; user: string } }> = [
    ...defenders.map((char) => ({
      characterId: char.id,
      characterName: char.name,
      characterAvatar: char.avatar,
      prompt: buildPileOnPrompt(char, targetCharacterName, profile),
    })),
    ...(target
      ? [{
          characterId: target.id,
          characterName: target.name,
          characterAvatar: target.avatar,
          prompt: buildApologyPrompt(target, profile),
        }]
      : []),
  ];

  const results = await Promise.allSettled(
    tasks.map(async (task) => {
      const text = await callClaude(apiKey, task.prompt);
      return { ...task, text };
    })
  );

  const posts: FeedPost[] = [];
  let minutesAgo = 1;

  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Pile-on generation failed:", result.reason);
      continue;
    }
    const { characterId, characterName, characterAvatar, text } = result.value;
    if (!text) continue;
    posts.push({
      id: `pileon-${characterId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      characterId,
      characterName,
      characterAvatar,
      content: text,
      timestamp: `${minutesAgo}分前`,
    });
    minutesAgo++;
  }

  return posts;
}

import { characters } from "../data/characters";
import { buildUserContext } from "./build-prompt";
import type {
  QuestionItem,
  UserProfile,
  DiaryEntry,
  CalendarEvent,
} from "../types";

interface GenerateQuestionsOptions {
  apiKey: string;
  profile: UserProfile;
  diaryEntries: DiaryEntry[];
  calendarEvents: CalendarEvent[];
  existingQuestions: QuestionItem[];
  forceAdd?: boolean;
}

export async function generateQuestions(
  options: GenerateQuestionsOptions
): Promise<QuestionItem[]> {
  const { apiKey, profile, diaryEntries, calendarEvents, existingQuestions, forceAdd } =
    options;

  const unanswered = existingQuestions.filter(
    (q) => q.status === "unanswered"
  );

  let needed: number;
  if (forceAdd) {
    // 手動追加: 常に2〜3件追加
    needed = 2 + Math.round(Math.random());
  } else {
    // 自動補充: 未回答3件未満の時だけ
    if (unanswered.length >= 3) return [];
    needed = 3 - unanswered.length;
  }

  // ランダムにキャラを選ぶ（既存の未回答質問のキャラとは被らないように）
  const usedCharIds = new Set(unanswered.map((q) => q.characterId));
  const available = characters.filter((c) => !usedCharIds.has(c.id));
  const shuffled = [...available].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, needed);

  if (selected.length === 0) return [];

  const userContext = buildUserContext(profile, diaryEntries, calendarEvents);

  const results = await Promise.allSettled(
    selected.map(async (character) => {
      // ランダムで「日記ベース」か「普遍的な質問」かを決める（約半々）
      const isUniversal = Math.random() < 0.5;

      const userPrompt = isUniversal
        ? `以下はユーザーの基本情報です。

名前: ${profile.name}
年齢: ${profile.age}歳
職業: ${profile.occupation}

あなた（${character.name}）らしい口調で、ユーザーの人となりを深く知るための質問を1つだけ書いてください。

質問のテーマは以下のどれかからランダムに選んでください:
- 価値観（人生で大切にしていること、譲れないもの）
- 好み（好きな食べ物、音楽、映画、季節、時間帯など）
- 思い出（忘れられない体験、子供の頃のこと）
- 仮定（もし〜だったら、という想像の質問）
- 性格（自分をどう思うか、周りからどう見られているか）
- 夢や目標（将来やりたいこと、行きたい場所）
- 日常の習慣（朝のルーティン、リラックス方法）

ルール:
- 日記やカレンダーの内容には触れないこと
- 誰にでも答えられる普遍的な質問にすること
- 質問は1つだけ。前置きや説明は不要。質問文のみ書くこと
- あなたのキャラクターらしい口調で書くこと

質問:`
        : `以下はユーザーの情報です。この情報をもとに、あなた（${character.name}）らしい質問を1つだけ書いてください。

${userContext}

ルール:
- ユーザーの具体的な情報（プロフィール、日記、カレンダー）に基づいた質問にすること
- 過去・現在・未来のどれかに関する質問にすること
- 質問は1つだけ。前置きや説明は不要。質問文のみ書くこと
- あなたのキャラクターらしい口調で書くこと

質問:`;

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
          system: `あなたは「${character.name}」というキャラクターです。ジオラマの世界に住んでいて、ユーザーのことに興味津々です。

${character.systemPrompt}

あなたの役割: ユーザーに質問を1つだけ投げかけてください。`,
          messages: [
            {
              role: "user",
              content: userPrompt,
            },
          ],
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API error ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      const questionText = (data.content?.[0]?.text ?? "").trim();

      const item: QuestionItem = {
        id: `q-${character.id}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        characterId: character.id,
        characterName: character.name,
        characterAvatar: character.avatar,
        questionText,
        answerText: null,
        reactionText: null,
        status: "unanswered",
        createdAt: new Date().toISOString(),
      };

      return item;
    })
  );

  const newQuestions: QuestionItem[] = [];
  for (const result of results) {
    if (result.status === "fulfilled") {
      newQuestions.push(result.value);
    } else {
      console.error("Question generation failed:", result.reason);
    }
  }

  return newQuestions;
}

interface GenerateReactionOptions {
  apiKey: string;
  question: QuestionItem;
  answer: string;
  profile: UserProfile;
}

export async function generateReaction(
  options: GenerateReactionOptions
): Promise<string> {
  const { apiKey, question, answer, profile } = options;

  const character = characters.find((c) => c.id === question.characterId);
  if (!character) return "ありがとう！";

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
      system: `あなたは「${character.name}」というキャラクターです。

${character.systemPrompt}

あなたの役割: ユーザーが質問に答えてくれました。熱意を持ってリアクションしてください。`,
      messages: [
        {
          role: "user",
          content: `ユーザー名: ${profile.name}

あなたの質問: ${question.questionText}
ユーザーの回答: ${answer}

ルール:
- あなたのキャラクターらしい口調でリアクションすること
- ユーザーの回答内容に具体的に触れること
- 嬉しさや興味を表現すること
- 2〜3文で簡潔に
- リアクション文のみ書くこと（前置き不要）

リアクション:`,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}`);
  }

  const data = await response.json();
  return (data.content?.[0]?.text ?? "ありがとう！").trim();
}

import { useState, useCallback } from "react";
import { Feed } from "./components/Feed";
import { TabBar } from "./components/TabBar";
import { MyPage } from "./components/MyPage";
import { QuestionBox } from "./components/QuestionBox";
import { Settings } from "./components/Settings";
import { generateFeedPosts } from "./lib/generate-posts";
import { generatePileOnPosts } from "./lib/generate-pile-on";
import { generateBroadcastPosts } from "./lib/generate-broadcast";
import { usePersistedState } from "./hooks/usePersistedState";
import { characters } from "./data/characters";
import {
  defaultProfile,
  defaultDiaryEntries,
  defaultCalendarEvents,
} from "./data/user-profile";
import type {
  FeedPost,
  TabId,
  UserProfile,
  DiaryEntry,
  QuestionItem,
} from "./types";

/** 累積投稿数が20の倍数を跨いだとき不協和音をトリガーする */
function pickDissonanceCharacterId(
  currentCount: number,
  newPostCount: number
): string | undefined {
  if (currentCount === 0) return undefined;
  const before = Math.floor(currentCount / 20);
  const after = Math.floor((currentCount + newPostCount) / 20);
  if (after <= before) return undefined;
  // ランダムに1体選出
  const idx = Math.floor(Math.random() * characters.length);
  return characters[idx].id;
}

function App() {
  // 一時的なリセット: デフォルトプロフィール更新を反映するため（反映後に削除可）
  useState(() => {
    const resetKey = "dioramica-reset-v2";
    if (!localStorage.getItem(resetKey)) {
      localStorage.removeItem("dioramica-profile");
      localStorage.removeItem("dioramica-diary");
      localStorage.removeItem("dioramica-questions");
      localStorage.setItem(resetKey, "done");
    }
  });

  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isBadLoading, setIsBadLoading] = useState(false);
  const [isBroadcastLoading, setIsBroadcastLoading] = useState(false);
  const [postCount, setPostCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // 全体命令フォームの入力値
  const [broadcastCommand, setBroadcastCommand] = useState("");

  // Persisted state
  const [profile, setProfile] = usePersistedState<UserProfile>(
    "dioramica-profile",
    defaultProfile
  );
  const [diaryEntries, setDiaryEntries] = usePersistedState<DiaryEntry[]>(
    "dioramica-diary",
    defaultDiaryEntries
  );
  const [apiKey, setApiKey] = usePersistedState<string>(
    "dioramica-apikey",
    ""
  );
  const [questions, setQuestions] = usePersistedState<QuestionItem[]>(
    "dioramica-questions",
    []
  );
  // 累積投稿カウンター（不協和音ロジック用）
  const [totalPostCount, setTotalPostCount] = usePersistedState<number>(
    "dioramica-total-post-count",
    0
  );

  const unansweredCount = questions.filter(
    (q) => q.status === "unanswered"
  ).length;

  // ── 通常リフレッシュ ──────────────────────────────────────────────────────
  const handleRefresh = useCallback(async () => {
    if (!apiKey) {
      setError("設定画面でAPIキーを入力してください");
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      // 不協和音トリガー判定（生成前に予測件数を仮定: 約10件）
      const estimatedNewPosts = 10;
      const dissonanceCharacterId = pickDissonanceCharacterId(
        totalPostCount,
        estimatedNewPosts
      );

      const newPosts = await generateFeedPosts({
        apiKey,
        profile,
        diaryEntries,
        calendarEvents: defaultCalendarEvents,
        dissonanceCharacterId,
      });

      if (newPosts.length === 0) {
        setError("投稿の生成に失敗しました。APIキーを確認してください。");
      } else {
        setPosts((prev) => [...newPosts, ...prev]);
        setPostCount((prev) => prev + newPosts.length);
        setTotalPostCount((prev) => prev + newPosts.length);
      }
    } catch (err) {
      console.error("Generation failed:", err);
      setError("生成中にエラーが発生しました。APIキーを確認してください。");
    } finally {
      setIsLoading(false);
    }
  }, [apiKey, profile, diaryEntries, totalPostCount, setTotalPostCount]);

  // ── バッドボタン（袋叩きトリガー）────────────────────────────────────────
  const handleBad = useCallback(async (post: FeedPost) => {
    if (!apiKey || isBadLoading) return;
    setIsBadLoading(true);
    setError(null);

    // 楽観的更新: 押下済みフラグを即座に立てる
    setPosts((prev) =>
      prev.map((p) => (p.id === post.id ? { ...p, isBadded: true } : p))
    );

    try {
      const pileOnPosts = await generatePileOnPosts({
        apiKey,
        targetCharacterId: post.characterId,
        targetCharacterName: post.characterName,
        profile,
        diaryEntries,
        calendarEvents: defaultCalendarEvents,
      });
      if (pileOnPosts.length > 0) {
        setPosts((prev) => [...pileOnPosts, ...prev]);
        setPostCount((prev) => prev + pileOnPosts.length);
        setTotalPostCount((prev) => prev + pileOnPosts.length);
      }
    } catch (err) {
      console.error("Pile-on generation failed:", err);
      setError("袋叩き生成中にエラーが発生しました。");
    } finally {
      setIsBadLoading(false);
    }
  }, [apiKey, isBadLoading, profile, diaryEntries, setTotalPostCount]);

  // ── 全体命令 ──────────────────────────────────────────────────────────────
  const handleBroadcastSubmit = useCallback(async () => {
    if (!apiKey || !broadcastCommand.trim() || isBroadcastLoading) return;
    setIsBroadcastLoading(true);
    setError(null);

    try {
      const broadcastPosts = await generateBroadcastPosts({
        apiKey,
        command: broadcastCommand.trim(),
        profile,
        diaryEntries,
        calendarEvents: defaultCalendarEvents,
      });
      if (broadcastPosts.length > 0) {
        setPosts((prev) => [...broadcastPosts, ...prev]);
        setPostCount((prev) => prev + broadcastPosts.length);
        setTotalPostCount((prev) => prev + broadcastPosts.length);
        setBroadcastCommand(""); // 送信後に入力欄をクリア
      } else {
        setError("全体命令の生成に失敗しました。");
      }
    } catch (err) {
      console.error("Broadcast generation failed:", err);
      setError("全体命令の生成中にエラーが発生しました。");
    } finally {
      setIsBroadcastLoading(false);
    }
  }, [apiKey, broadcastCommand, isBroadcastLoading, profile, diaryEntries, setTotalPostCount]);

  // ── リセット ──────────────────────────────────────────────────────────────
  function handleResetAll() {
    setProfile(defaultProfile);
    setDiaryEntries(defaultDiaryEntries);
    setApiKey("");
    setQuestions([]);
    setPosts([]);
    setPostCount(0);
    setTotalPostCount(0);
    setBroadcastCommand("");
    setError(null);
  }

  const subtitles: Record<TabId, string> = {
    home: "あなたの世界の住人たちが語っています",
    questions: "住人たちがあなたに質問しています",
    mypage: "あなたの情報を編集",
    settings: "アプリの設定",
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-800">🏠 Dioramica</h1>
            <p className="text-xs text-slate-400">{subtitles[activeTab]}</p>
          </div>
          <div className="flex items-center gap-2">
            {activeTab === "home" && postCount > 0 && (
              <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full font-medium">
                {postCount}件
              </span>
            )}
            <div
              className={`w-2 h-2 rounded-full ${apiKey ? "bg-green-400" : "bg-red-300"}`}
              title={apiKey ? "API接続済み" : "APIキー未設定"}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 py-4">
        {activeTab === "home" && (
          <>
            {error && (
              <div className="mb-3 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl">
                {error}
                {!apiKey && (
                  <button
                    onClick={() => setActiveTab("settings")}
                    className="ml-2 underline font-medium"
                  >
                    設定へ →
                  </button>
                )}
              </div>
            )}
            <Feed
              posts={posts}
              isLoading={isLoading}
              onRefresh={handleRefresh}
              onBad={handleBad}
              isBadLoading={isBadLoading}
              broadcastCommand={broadcastCommand}
              onBroadcastCommandChange={setBroadcastCommand}
              onBroadcastSubmit={handleBroadcastSubmit}
              isBroadcastLoading={isBroadcastLoading}
            />
          </>
        )}
        {activeTab === "questions" && (
          <QuestionBox
            apiKey={apiKey}
            profile={profile}
            diaryEntries={diaryEntries}
            questions={questions}
            onQuestionsUpdate={setQuestions}
          />
        )}
        {activeTab === "mypage" && (
          <MyPage
            profile={profile}
            diaryEntries={diaryEntries}
            onProfileSave={setProfile}
            onDiarySave={setDiaryEntries}
          />
        )}
        {activeTab === "settings" && (
          <Settings
            apiKey={apiKey}
            onApiKeyChange={setApiKey}
            onResetAll={handleResetAll}
          />
        )}
      </main>

      {/* Footer (home only) */}
      {activeTab === "home" && (
        <div className="max-w-lg mx-auto px-4 py-4 text-center">
          <p className="text-xs text-slate-300">
            Dioramica Demo — AI-DLC Hackathon 2026
          </p>
        </div>
      )}

      {/* Tab Bar */}
      <TabBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        newPostCount={postCount}
        unansweredCount={unansweredCount}
      />
    </div>
  );
}

export default App;

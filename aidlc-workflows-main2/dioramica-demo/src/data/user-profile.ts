import type { UserProfile, DiaryEntry, CalendarEvent } from "../types";

export const defaultProfile: UserProfile = {
  name: "田中 ゆうき",
  age: 24,
  occupation: "Webエンジニア（新卒1年目）",
  hobbies: ["カフェ巡り", "読書", "ランニング", "写真"],
  interests: ["AI技術", "UIデザイン", "旅行"],
  recentEvents: "先週末に鎌倉で写真を撮ってきた。来月の社内LT会で発表予定。",
  freeText: "",
};

export const defaultDiaryEntries: DiaryEntry[] = [
  {
    id: "diary-1",
    date: "2026-05-02",
    mood: "😊 充実",
    todayEvents:
      "午前中にチームのコードレビュー。午後はAI-DLCハッカソンのアイデア出し。夕方にカフェで読書。",
    tomorrowPlans: "朝ランニングしてから、デモの実装を進める",
    freeNotes: "ハッカソンのコンセプトが固まってきてワクワクしている",
  },
  {
    id: "diary-2",
    date: "2026-05-01",
    mood: "🤔 考え中",
    todayEvents:
      "新しいプロジェクトのキックオフミーティング。技術選定で悩んだ。夜は同期と焼肉。",
    tomorrowPlans: "コードレビューの準備をする",
    freeNotes: "TypeScriptとPythonどっちをバックエンドにするか迷う",
  },
  {
    id: "diary-3",
    date: "2026-04-30",
    mood: "😴 疲れ気味",
    todayEvents:
      "終日ドキュメント作成。ビジョンドキュメントの初稿を書き上げた。帰りに本屋で新刊を買った。",
    tomorrowPlans: "チームに共有してフィードバックをもらう",
    freeNotes: "",
  },
];

export const defaultCalendarEvents: CalendarEvent[] = [
  { date: "2026-04-30", time: "10:00-17:00", title: "ドキュメント作成Day" },
  { date: "2026-05-01", time: "10:00-11:00", title: "プロジェクトキックオフ" },
  { date: "2026-05-01", time: "19:00-21:00", title: "同期と焼肉" },
  { date: "2026-05-02", time: "10:00-11:30", title: "コードレビュー" },
  { date: "2026-05-02", time: "14:00-16:00", title: "ハッカソンアイデア出し会議" },
  { date: "2026-05-03", time: "09:00-10:00", title: "朝ランニング" },
  { date: "2026-05-03", time: "13:00-18:00", title: "デモ実装" },
  { date: "2026-05-05", time: "15:00-16:00", title: "1on1ミーティング" },
  { date: "2026-05-06", time: "10:00-12:00", title: "スプリントプランニング" },
];

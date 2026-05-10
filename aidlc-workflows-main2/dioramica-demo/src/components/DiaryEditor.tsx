import { useState } from "react";
import type { DiaryEntry } from "../types";

interface DiaryEditorProps {
  entries: DiaryEntry[];
  onSave: (entries: DiaryEntry[]) => void;
}

const moodOptions = [
  "😊 充実",
  "😄 楽しい",
  "🤔 考え中",
  "😴 疲れ気味",
  "😤 もやもや",
  "🥰 幸せ",
  "💪 やる気",
  "😌 穏やか",
];

function getTodayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function DiaryEditor({ entries, onSave }: DiaryEditorProps) {
  const [isWriting, setIsWriting] = useState(false);
  const [draft, setDraft] = useState({
    mood: moodOptions[0],
    todayEvents: "",
    tomorrowPlans: "",
    freeNotes: "",
  });
  const [saved, setSaved] = useState(false);

  function handleSubmit() {
    if (!draft.todayEvents.trim()) return;

    const newEntry: DiaryEntry = {
      id: `diary-${Date.now()}`,
      date: getTodayString(),
      mood: draft.mood,
      todayEvents: draft.todayEvents,
      tomorrowPlans: draft.tomorrowPlans,
      freeNotes: draft.freeNotes,
    };

    onSave([newEntry, ...entries]);
    setDraft({ mood: moodOptions[0], todayEvents: "", tomorrowPlans: "", freeNotes: "" });
    setIsWriting(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleDelete(id: string) {
    onSave(entries.filter((e) => e.id !== id));
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-700">📔 日記</h2>
        {!isWriting && (
          <button
            onClick={() => setIsWriting(true)}
            className="text-sm text-indigo-500 hover:text-indigo-600 font-medium"
          >
            + 今日の日記を書く
          </button>
        )}
      </div>

      {saved && (
        <div className="bg-green-50 text-green-700 text-sm px-3 py-2 rounded-xl">
          ✓ 日記を保存しました！住人たちが次のリフレッシュで反応するかも
        </div>
      )}

      {isWriting && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-3">
          <div className="text-xs text-slate-400">{getTodayString()}</div>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-600">
              今日の気分
            </span>
            <select
              value={draft.mood}
              onChange={(e) => setDraft({ ...draft, mood: e.target.value })}
              className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              {moodOptions.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-600">
              今日あったこと <span className="text-red-400">*</span>
            </span>
            <textarea
              value={draft.todayEvents}
              onChange={(e) =>
                setDraft({ ...draft, todayEvents: e.target.value })
              }
              rows={3}
              placeholder="午前中にミーティング。午後はコーディング..."
              className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-600">
              明日の予定
            </span>
            <textarea
              value={draft.tomorrowPlans}
              onChange={(e) =>
                setDraft({ ...draft, tomorrowPlans: e.target.value })
              }
              rows={2}
              placeholder="朝イチでレビュー、午後はデモ準備..."
              className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-600">
              自由メモ（気持ち、考えたことなど）
            </span>
            <textarea
              value={draft.freeNotes}
              onChange={(e) =>
                setDraft({ ...draft, freeNotes: e.target.value })
              }
              rows={2}
              placeholder="最近ちょっと疲れ気味かも..."
              className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
            />
          </label>

          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              disabled={!draft.todayEvents.trim()}
              className="flex-1 py-2.5 bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-300 text-white rounded-xl font-medium text-sm transition-colors"
            >
              保存する
            </button>
            <button
              onClick={() => setIsWriting(false)}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-medium text-sm transition-colors"
            >
              キャンセル
            </button>
          </div>
        </div>
      )}

      {/* 過去の日記一覧 */}
      {entries.length === 0 ? (
        <div className="text-center py-8 text-slate-400">
          <p className="text-3xl mb-2">📔</p>
          <p className="text-sm">まだ日記がありません</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-2xl border border-slate-100 p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">{entry.date}</span>
                  <span className="text-sm">{entry.mood}</span>
                </div>
                <button
                  onClick={() => handleDelete(entry.id)}
                  className="text-xs text-slate-300 hover:text-red-400 transition-colors"
                  aria-label="削除"
                >
                  ✕
                </button>
              </div>
              <p className="text-sm text-slate-700 mb-1">{entry.todayEvents}</p>
              {entry.tomorrowPlans && (
                <p className="text-xs text-slate-500">
                  📅 明日: {entry.tomorrowPlans}
                </p>
              )}
              {entry.freeNotes && (
                <p className="text-xs text-slate-400 mt-1 italic">
                  💭 {entry.freeNotes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

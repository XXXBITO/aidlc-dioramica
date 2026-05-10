import { useState } from "react";
import type { UserProfile } from "../types";

interface ProfileEditorProps {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
}

export function ProfileEditor({ profile, onSave }: ProfileEditorProps) {
  const [draft, setDraft] = useState<UserProfile>({ ...profile });
  const [hobbiesText, setHobbiesText] = useState(profile.hobbies.join("、"));
  const [interestsText, setInterestsText] = useState(
    profile.interests.join("、")
  );
  const [saved, setSaved] = useState(false);

  function handleSave() {
    const updated: UserProfile = {
      ...draft,
      hobbies: hobbiesText
        .split(/[、,]/)
        .map((s) => s.trim())
        .filter(Boolean),
      interests: interestsText
        .split(/[、,]/)
        .map((s) => s.trim())
        .filter(Boolean),
    };
    onSave(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-base font-bold text-slate-700">📝 プロフィール編集</h2>
      <p className="text-xs text-slate-400">
        ここで入力した情報をもとに、住人たちがあなたについて語ります
      </p>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-600">名前</span>
        <input
          type="text"
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </label>

      <div className="flex gap-3">
        <label className="flex flex-col gap-1 w-20">
          <span className="text-sm font-medium text-slate-600">年齢</span>
          <input
            type="number"
            value={draft.age}
            onChange={(e) =>
              setDraft({ ...draft, age: parseInt(e.target.value) || 0 })
            }
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </label>
        <label className="flex flex-col gap-1 flex-1">
          <span className="text-sm font-medium text-slate-600">職業</span>
          <input
            type="text"
            value={draft.occupation}
            onChange={(e) =>
              setDraft({ ...draft, occupation: e.target.value })
            }
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-600">
          趣味（「、」区切り）
        </span>
        <input
          type="text"
          value={hobbiesText}
          onChange={(e) => setHobbiesText(e.target.value)}
          placeholder="カフェ巡り、読書、ランニング"
          className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-600">
          興味・関心（「、」区切り）
        </span>
        <input
          type="text"
          value={interestsText}
          onChange={(e) => setInterestsText(e.target.value)}
          placeholder="AI技術、UIデザイン、旅行"
          className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-600">最近の出来事</span>
        <textarea
          value={draft.recentEvents}
          onChange={(e) =>
            setDraft({ ...draft, recentEvents: e.target.value })
          }
          rows={3}
          className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-600">
          自分のこと（自由に何でも）
        </span>
        <span className="text-xs text-slate-400">
          性格、好きな食べ物、口癖、最近ハマっていること、苦手なもの...何でもOK。書くほど住人たちの反応が具体的になります。
        </span>
        <textarea
          value={draft.freeText}
          onChange={(e) =>
            setDraft({ ...draft, freeText: e.target.value })
          }
          rows={6}
          placeholder="例: 朝に弱い。コーヒーはブラック派。猫が好きだけど飼えない。最近Netflixで韓国ドラマにハマってる。人見知りだけど仲良くなると話が止まらないタイプ..."
          className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
        />
      </label>

      <button
        onClick={handleSave}
        className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-medium text-sm transition-colors"
      >
        {saved ? "✓ 保存しました！" : "保存する"}
      </button>
    </div>
  );
}

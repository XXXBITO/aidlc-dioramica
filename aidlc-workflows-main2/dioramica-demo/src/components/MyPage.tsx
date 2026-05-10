import { useState } from "react";
import { ProfileEditor } from "./ProfileEditor";
import { DiaryEditor } from "./DiaryEditor";
import type { UserProfile, DiaryEntry } from "../types";

interface MyPageProps {
  profile: UserProfile;
  diaryEntries: DiaryEntry[];
  onProfileSave: (profile: UserProfile) => void;
  onDiarySave: (entries: DiaryEntry[]) => void;
}

type SubTab = "profile" | "diary";

export function MyPage({
  profile,
  diaryEntries,
  onProfileSave,
  onDiarySave,
}: MyPageProps) {
  const [subTab, setSubTab] = useState<SubTab>("profile");

  return (
    <div className="flex flex-col gap-4">
      {/* Sub-tab switcher */}
      <div className="flex bg-slate-100 rounded-xl p-1">
        <button
          onClick={() => setSubTab("profile")}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
            subTab === "profile"
              ? "bg-white text-indigo-600 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          👤 プロフィール
        </button>
        <button
          onClick={() => setSubTab("diary")}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
            subTab === "diary"
              ? "bg-white text-indigo-600 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          📔 日記
        </button>
      </div>

      {subTab === "profile" ? (
        <ProfileEditor profile={profile} onSave={onProfileSave} />
      ) : (
        <DiaryEditor entries={diaryEntries} onSave={onDiarySave} />
      )}
    </div>
  );
}

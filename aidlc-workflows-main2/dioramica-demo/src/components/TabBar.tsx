import type { TabId } from "../types";

interface TabBarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  newPostCount: number;
  unansweredCount: number;
}

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: "home", label: "ホーム", icon: "🏠" },
  { id: "questions", label: "質問箱", icon: "❓" },
  { id: "mypage", label: "マイページ", icon: "👤" },
  { id: "settings", label: "設定", icon: "⚙️" },
];

export function TabBar({
  activeTab,
  onTabChange,
  newPostCount,
  unansweredCount,
}: TabBarProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 bg-white/90 backdrop-blur-md border-t border-slate-200">
      <div className="max-w-lg mx-auto flex">
        {tabs.map((tab) => {
          const showBadge =
            (tab.id === "home" &&
              newPostCount > 0 &&
              activeTab !== "home") ||
            (tab.id === "questions" &&
              unansweredCount > 0 &&
              activeTab !== "questions");

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 flex flex-col items-center py-2 pt-2.5 gap-0.5 transition-colors relative ${
                activeTab === tab.id
                  ? "text-indigo-600"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <span className="text-[10px] font-medium">{tab.label}</span>
              {showBadge && (
                <span className="absolute top-1.5 right-1/4 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

interface SettingsProps {
  apiKey: string;
  onApiKeyChange: (key: string) => void;
  onResetAll: () => void;
}

export function Settings({
  apiKey,
  onApiKeyChange,
  onResetAll,
}: SettingsProps) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-base font-bold text-slate-700">⚙️ 設定</h2>

      {/* API Key */}
      <div className="bg-white rounded-2xl border border-slate-100 p-4 flex flex-col gap-3">
        <h3 className="text-sm font-bold text-slate-600">Claude API 接続</h3>
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium text-slate-600">
            Anthropic API Key
          </span>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => onApiKeyChange(e.target.value)}
            placeholder="sk-ant-..."
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
          <span className="text-xs text-slate-400">
            キーはブラウザのlocalStorageに保存されます（サーバーには送信されません）
          </span>
        </label>
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${apiKey ? "bg-green-400" : "bg-slate-300"}`}
          />
          <span className="text-xs text-slate-500">
            {apiKey ? "APIキー設定済み" : "APIキーが未設定です"}
          </span>
        </div>
      </div>

      {/* データ管理 */}
      <div className="bg-white rounded-2xl border border-slate-100 p-4 flex flex-col gap-3">
        <h3 className="text-sm font-bold text-slate-600">データ管理</h3>
        <p className="text-xs text-slate-400">
          すべてのデータ（プロフィール、日記、フィード）をリセットしてデフォルトに戻します
        </p>
        <button
          onClick={() => {
            if (window.confirm("すべてのデータをリセットしますか？")) {
              onResetAll();
            }
          }}
          className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-medium text-sm transition-colors"
        >
          🗑️ すべてリセット
        </button>
      </div>

      {/* About */}
      <div className="bg-white rounded-2xl border border-slate-100 p-4 flex flex-col gap-2">
        <h3 className="text-sm font-bold text-slate-600">このアプリについて</h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          Dioramica は、AIキャラクターがあなたについて語り合うミニチュア世界です。
          AWS Summit Japan 2026 AI-DLC ハッカソンのコンセプトデモとして制作されました。
        </p>
        <p className="text-xs text-slate-400">Version: Demo 0.2.0</p>
      </div>
    </div>
  );
}

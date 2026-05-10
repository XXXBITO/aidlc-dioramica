import type { FeedPost } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: FeedPost[];
  isLoading: boolean;
  onRefresh: () => void;
  // バッドボタン
  onBad: (post: FeedPost) => void;
  isBadLoading: boolean;
  // 全体命令フォーム
  broadcastCommand: string;
  onBroadcastCommandChange: (value: string) => void;
  onBroadcastSubmit: () => void;
  isBroadcastLoading: boolean;
}

export function Feed({
  posts,
  isLoading,
  onRefresh,
  onBad,
  isBadLoading,
  broadcastCommand,
  onBroadcastCommandChange,
  onBroadcastSubmit,
  isBroadcastLoading,
}: FeedProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* リフレッシュボタン */}
      <button
        onClick={onRefresh}
        disabled={isLoading}
        className="w-full py-3 px-4 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-300 text-white rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            住人たちが語り中...
          </>
        ) : (
          <>↻ 世界をのぞく（Pull to Refresh）</>
        )}
      </button>

      {/* 全体命令フォーム */}
      <div className="flex gap-2">
        <input
          type="text"
          value={broadcastCommand}
          onChange={(e) => onBroadcastCommandChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !isBroadcastLoading && broadcastCommand.trim()) {
              onBroadcastSubmit();
            }
          }}
          placeholder="住人たちに命令する（例: 面白いこと言って）"
          maxLength={200}
          disabled={isBroadcastLoading}
          className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-amber-300
                     disabled:bg-slate-50 disabled:text-slate-400 placeholder:text-slate-300"
        />
        <button
          onClick={onBroadcastSubmit}
          disabled={!broadcastCommand.trim() || isBroadcastLoading}
          className="px-3 py-2 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-200
                     text-white rounded-xl text-sm font-medium transition-colors shrink-0
                     flex items-center justify-center w-12"
          title="全員に命令"
        >
          {isBroadcastLoading ? (
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            "📣"
          )}
        </button>
      </div>

      {/* 空状態 */}
      {posts.length === 0 && !isLoading && (
        <div className="text-center py-12 text-slate-400">
          <p className="text-4xl mb-3">🏠</p>
          <p className="text-sm">
            ボタンを押すと、住人たちがあなたについて語り始めます
          </p>
        </div>
      )}

      {/* 投稿一覧 */}
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onBad={onBad}
          isBadLoading={isBadLoading}
        />
      ))}
    </div>
  );
}

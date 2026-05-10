import type { FeedPost } from "../types";

interface PostCardProps {
  post: FeedPost;
  onBad?: (post: FeedPost) => void;
  isBadLoading?: boolean;
}

export function PostCard({ post, onBad, isBadLoading }: PostCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border p-4 transition-all
        ${post.isBadded
          ? "border-red-200 opacity-60"
          : "border-slate-100 hover:shadow-md"
        }`}
    >
      <div className="flex items-start gap-3">
        <div className="text-2xl w-10 h-10 flex items-center justify-center bg-slate-50 rounded-full shrink-0">
          {post.characterAvatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-sm text-slate-800">
              {post.characterName}
            </span>
            <span className="text-xs text-slate-400">{post.timestamp}</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
            {post.content}
          </p>
        </div>
      </div>

      {/* バッドボタン */}
      {onBad && (
        <div className="flex justify-end mt-2 pt-2 border-t border-slate-50">
          <button
            onClick={() => onBad(post)}
            disabled={post.isBadded || isBadLoading}
            className="text-xs text-slate-300 hover:text-red-400 disabled:opacity-30
                       flex items-center gap-1 transition-colors px-2 py-1 rounded-lg
                       hover:bg-red-50 disabled:hover:bg-transparent"
            title={post.isBadded ? "非難済み" : "この投稿にバッド"}
          >
            {isBadLoading && !post.isBadded ? (
              <span className="inline-block w-3 h-3 border border-slate-400
                               border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>{post.isBadded ? "👎" : "👎"}</span>
            )}
            <span>{post.isBadded ? "非難済み" : "バッド"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

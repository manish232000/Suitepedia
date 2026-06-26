import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { Trash2, MessageSquare, Heart, CornerDownRight } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface CommentRow {
  id: string;
  body: string;
  user_id: string;
  parent_id: string | null;
  created_at: string;
  profiles: { display_name: string | null; avatar_url: string | null } | null;
}

interface LikeRow {
  comment_id: string;
  user_id: string;
}

const bodySchema = z.string().trim().min(1, "Write something").max(4000, "Comment too long");

const Comments = ({ articleId }: { articleId: string }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState<CommentRow[]>([]);
  const [likes, setLikes] = useState<LikeRow[]>([]);
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyBody, setReplyBody] = useState("");

  const load = async () => {
    const { data: cs, error } = await supabase
      .from("comments")
      .select("id, body, user_id, parent_id, created_at, profiles ( display_name, avatar_url )")
      .eq("article_id", articleId)
      .order("created_at", { ascending: true });
    if (error) {
      toast.error("Could not load comments");
      setLoading(false);
      return;
    }
    const rows = (cs as unknown as CommentRow[]) ?? [];
    setComments(rows);
    if (rows.length) {
      const ids = rows.map((r) => r.id);
      const { data: ls } = await supabase
        .from("comment_likes")
        .select("comment_id, user_id")
        .in("comment_id", ids);
      setLikes((ls as LikeRow[]) ?? []);
    } else {
      setLikes([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [articleId]);

  const { topLevel, repliesByParent } = useMemo(() => {
    const top: CommentRow[] = [];
    const map = new Map<string, CommentRow[]>();
    for (const c of comments) {
      if (c.parent_id) {
        const arr = map.get(c.parent_id) ?? [];
        arr.push(c);
        map.set(c.parent_id, arr);
      } else {
        top.push(c);
      }
    }
    top.sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
    return { topLevel: top, repliesByParent: map };
  }, [comments]);

  const likeCount = (id: string) => likes.filter((l) => l.comment_id === id).length;
  const liked = (id: string) => !!user && likes.some((l) => l.comment_id === id && l.user_id === user.id);

  const post = async (text: string, parent_id: string | null) => {
    if (!user) return false;
    const parsed = bodySchema.safeParse(text);
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return false;
    }
    const { error } = await supabase
      .from("comments")
      .insert({ article_id: articleId, user_id: user.id, body: parsed.data, parent_id });
    if (error) {
      toast.error(error.message);
      return false;
    }
    await load();
    return true;
  };

  const submitTop = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const ok = await post(body, null);
    setBusy(false);
    if (ok) setBody("");
  };

  const submitReply = async (e: React.FormEvent, parentId: string) => {
    e.preventDefault();
    setBusy(true);
    const ok = await post(replyBody, parentId);
    setBusy(false);
    if (ok) {
      setReplyBody("");
      setReplyTo(null);
    }
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from("comments").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      await load();
      toast.success("Comment deleted");
    }
  };

  const toggleLike = async (commentId: string) => {
    if (!user) {
      toast.error("Sign in to upvote");
      return;
    }
    const isLiked = liked(commentId);
    // optimistic
    setLikes((prev) =>
      isLiked
        ? prev.filter((l) => !(l.comment_id === commentId && l.user_id === user.id))
        : [...prev, { comment_id: commentId, user_id: user.id }]
    );
    if (isLiked) {
      const { error } = await supabase
        .from("comment_likes")
        .delete()
        .eq("comment_id", commentId)
        .eq("user_id", user.id);
      if (error) {
        toast.error(error.message);
        load();
      }
    } else {
      const { error } = await supabase
        .from("comment_likes")
        .insert({ comment_id: commentId, user_id: user.id });
      if (error) {
        toast.error(error.message);
        load();
      }
    }
  };

  const renderComment = (c: CommentRow, depth = 0) => {
    const name = c.profiles?.display_name ?? "anonymous";
    const replies = repliesByParent.get(c.id) ?? [];
    return (
      <div key={c.id} className={depth > 0 ? "mt-4" : ""}>
        <div className="flex gap-3">
          {c.profiles?.avatar_url ? (
            <img src={c.profiles.avatar_url} alt="" className="w-9 h-9 rounded-full object-cover border border-border shrink-0" />
          ) : (
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center font-heading font-bold text-primary text-xs shrink-0">
              {name.slice(0, 2).toUpperCase()}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 text-xs font-heading">
              <span className="font-semibold text-foreground">{name}</span>
              <span className="text-muted-foreground">
                · {formatDistanceToNow(new Date(c.created_at), { addSuffix: true })}
              </span>
              {user?.id === c.user_id && (
                <button
                  onClick={() => remove(c.id)}
                  aria-label="Delete comment"
                  className="ml-auto text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <p className="mt-1 text-sm text-foreground whitespace-pre-wrap break-words">{c.body}</p>
            <div className="mt-2 flex items-center gap-3 text-xs font-heading">
              <button
                onClick={() => toggleLike(c.id)}
                className={`inline-flex items-center gap-1 transition-colors ${
                  liked(c.id) ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
                aria-label={liked(c.id) ? "Remove upvote" : "Upvote"}
              >
                <Heart className={`w-3.5 h-3.5 ${liked(c.id) ? "fill-current" : ""}`} />
                {likeCount(c.id)}
              </button>
              {depth === 0 && (
                <button
                  onClick={() => {
                    setReplyTo(replyTo === c.id ? null : c.id);
                    setReplyBody("");
                  }}
                  className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <CornerDownRight className="w-3.5 h-3.5" />
                  reply
                </button>
              )}
            </div>

            {replyTo === c.id && user && (
              <form onSubmit={(e) => submitReply(e, c.id)} className="mt-3">
                <textarea
                  value={replyBody}
                  onChange={(e) => setReplyBody(e.target.value)}
                  placeholder={`Reply to ${name}...`}
                  rows={2}
                  maxLength={4000}
                  autoFocus
                  className="w-full rounded-md border border-border bg-card px-3 py-2 text-sm font-body focus:outline-none focus:border-primary resize-y"
                />
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={busy || replyBody.trim().length === 0}
                    className="rounded-md bg-primary text-primary-foreground px-3 py-1 font-heading text-[12px] hover:opacity-90 disabled:opacity-50"
                  >
                    {busy ? "..." : "post reply"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setReplyTo(null);
                      setReplyBody("");
                    }}
                    className="font-heading text-[12px] text-muted-foreground hover:text-foreground"
                  >
                    cancel
                  </button>
                </div>
              </form>
            )}

            {replies.length > 0 && (
              <div className="mt-4 pl-4 border-l border-border space-y-4">
                {replies
                  .sort((a, b) => +new Date(a.created_at) - +new Date(b.created_at))
                  .map((r) => renderComment(r, depth + 1))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="mt-12 pt-8 border-t border-border">
      <h2 className="mono-label inline-flex items-center gap-1.5">
        <MessageSquare className="w-3 h-3 text-primary" />
        // discussion ({comments.length})
      </h2>

      {user ? (
        <form onSubmit={submitTop} className="mt-4">
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Share your thoughts..."
            rows={3}
            maxLength={4000}
            className="w-full rounded-md border border-border bg-card px-3 py-2 text-sm font-body focus:outline-none focus:border-primary resize-y"
          />
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-heading">{body.length}/4000</span>
            <button
              type="submit"
              disabled={busy || body.trim().length === 0}
              className="rounded-md bg-primary text-primary-foreground px-4 py-1.5 font-heading text-[12px] hover:opacity-90 disabled:opacity-50"
            >
              {busy ? "posting..." : "post comment"}
            </button>
          </div>
        </form>
      ) : (
        <div className="mt-4 rounded-md border border-border bg-card p-4 text-sm text-muted-foreground">
          <Link to="/auth" className="text-primary hover:underline font-heading">Sign in</Link> to join the discussion.
        </div>
      )}

      <div className="mt-8 space-y-6">
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading comments...</p>
        ) : topLevel.length === 0 ? (
          <p className="text-sm text-muted-foreground">Be the first to comment.</p>
        ) : (
          topLevel.map((c) => renderComment(c))
        )}
      </div>
    </section>
  );
};

export default Comments;

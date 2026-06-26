
ALTER TABLE public.comments
  ADD COLUMN parent_id uuid REFERENCES public.comments(id) ON DELETE CASCADE;

CREATE INDEX comments_parent_id_idx ON public.comments (parent_id);

CREATE TABLE public.comment_likes (
  comment_id uuid NOT NULL REFERENCES public.comments(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (comment_id, user_id)
);

CREATE INDEX comment_likes_comment_id_idx ON public.comment_likes (comment_id);

GRANT SELECT ON public.comment_likes TO anon;
GRANT SELECT, INSERT, DELETE ON public.comment_likes TO authenticated;
GRANT ALL ON public.comment_likes TO service_role;

ALTER TABLE public.comment_likes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Likes are viewable by everyone"
  ON public.comment_likes FOR SELECT USING (true);
CREATE POLICY "Users can like as themselves"
  ON public.comment_likes FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can remove their own like"
  ON public.comment_likes FOR DELETE TO authenticated USING (auth.uid() = user_id);

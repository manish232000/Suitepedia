import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { toast } from "sonner";
import { Terminal, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";

const profileSchema = z.object({
  display_name: z.string().trim().min(1, "Name required").max(60),
  avatar_url: z.string().trim().url("Must be a valid URL").max(500).or(z.literal("")),
});

const AccountPage = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate("/auth", { replace: true });
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("profiles")
      .select("display_name, avatar_url")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        setDisplayName(data?.display_name ?? "");
        setAvatarUrl(data?.avatar_url ?? "");
        setLoaded(true);
      });
  }, [user]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const parsed = profileSchema.safeParse({ display_name: displayName, avatar_url: avatarUrl });
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return;
    }
    setBusy(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        display_name: parsed.data.display_name,
        avatar_url: parsed.data.avatar_url || null,
      })
      .eq("id", user.id);
    setBusy(false);
    if (error) toast.error(error.message);
    else toast.success("Profile updated");
  };

  if (loading || !user) return null;

  return (
    <Layout>
      <Seo
        title="Your account — suitepedia.com"
        description="Manage your suitepedia.com profile."
        path="/account"
      />
      <div className="container-blog py-12 max-w-xl">
        <p className="mono-label inline-flex items-center gap-1">
          <Terminal className="w-3 h-3 text-primary" /> ~/account
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-foreground">
          Your profile
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{user.email}</p>

        {loaded && (
          <form onSubmit={save} className="mt-8 space-y-4">
            <div className="flex items-center gap-4">
              {avatarUrl ? (
                <img src={avatarUrl} alt="" className="w-14 h-14 rounded-full object-cover border border-border" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center font-heading font-bold text-primary">
                  {displayName.slice(0, 2).toUpperCase() || "?"}
                </div>
              )}
              <div className="flex-1">
                <label className="mono-label">// display name</label>
                <input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  maxLength={60}
                  className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2 text-sm font-body focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="mono-label">// avatar url (optional)</label>
              <input
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1 w-full rounded-md border border-border bg-card px-3 py-2 text-sm font-body focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={busy}
                className="rounded-md bg-primary text-primary-foreground px-4 py-2 font-heading text-[13px] hover:opacity-90 disabled:opacity-50"
              >
                {busy ? "Saving..." : "Save changes"}
              </button>
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  navigate("/");
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 font-heading text-[13px] text-muted-foreground hover:text-foreground"
              >
                <LogOut className="w-3.5 h-3.5" /> sign out
              </button>
            </div>
          </form>
        )}
      </div>
    </Layout>
  );
};

export default AccountPage;

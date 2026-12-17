import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import PageHeader from "@/components/PageHeader";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();

  const { data: post, isLoading } = useQuery({
    queryKey: ["post", slug],
    queryFn: async () => {
      const { data } = await supabase.from("posts").select("*").eq("slug", slug!).eq("published", true).single();
      return data;
    },
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white px-6 py-40">
        <Skeleton className="mx-auto h-96 max-w-3xl" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="bg-white text-brand-ink">
        <PageHeader title="Articol negăsit" />
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="mb-8 text-lg">Articolul căutat nu există sau a fost șters.</p>
          <Link to="/blog" className="inline-block bg-brand-plum px-7 py-3 font-semibold text-white hover:bg-brand-ink">Înapoi la blog</Link>
        </div>
      </div>
    );
  }

  return (
    <article className="bg-white text-brand-ink">
      <PageHeader title={post.title}>
        {new Date(post.created_at).toLocaleDateString("ro-RO", { year: "numeric", month: "long", day: "numeric" })}
      </PageHeader>
      <div className="mx-auto max-w-3xl px-6 py-16">
        {post.cover_image_url && <img src={post.cover_image_url} alt="" className="mb-10 w-full" />}
        <div className="prose prose-lg max-w-none whitespace-pre-line prose-headings:text-brand-plum prose-a:text-brand-mauve">
          {post.content}
        </div>
        <Link to="/blog" className="mt-12 inline-block font-semibold text-brand-plum underline underline-offset-4">
          Înapoi la blog
        </Link>
      </div>
    </article>
  );
}

import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import PageHeader from "@/components/PageHeader";

export default function Blog() {
  const { data: posts, isLoading } = useQuery({
    queryKey: ["posts-public"],
    queryFn: async () => {
      const { data } = await supabase.from("posts").select("*").eq("published", true).order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Blog">Noutăți și povești din comunitatea ThinkUp Academy.</PageHeader>
      <div className="mx-auto grid max-w-6xl gap-x-8 gap-y-14 px-6 py-20 md:grid-cols-2 lg:grid-cols-3">
        {isLoading && <Skeleton className="h-64" />}
        {posts?.map((post) => (
          <Link key={post.id} to={`/blog/${post.slug}`} className="group block">
            <div className="aspect-[16/10] overflow-hidden bg-brand-lilac">
              {post.cover_image_url && <img src={post.cover_image_url} alt="" className="h-full w-full object-cover" />}
            </div>
            <p className="mt-4 text-sm text-brand-ink/70">{new Date(post.created_at).toLocaleDateString("ro-RO")}</p>
            <h2 className="mt-1 text-2xl font-semibold leading-snug text-brand-plum group-hover:underline">{post.title}</h2>
            {post.excerpt && <p className="mt-2 line-clamp-3 leading-relaxed">{post.excerpt}</p>}
          </Link>
        ))}
        {posts?.length === 0 && <p className="text-lg">Încă nu există articole publicate.</p>}
      </div>
    </div>
  );
}

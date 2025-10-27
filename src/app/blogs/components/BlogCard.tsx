import Image from "next/image";
import Link from "next/link";
import blog from '@/assets/blog.jpg'

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  date: string;       // e.g., "Oct 23, 2025"
  readTime: string;   // e.g., "5 min read"
  author: {
    name: string;
    avatarUrl: string;
  };
  href?: string;      // optional link (no details page for now)
};

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <Image
          src={blog}
          alt="blog"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-neutral-800 shadow">
          {post.category}
        </span>
      </div>

      <div className="p-5">
        <Link href={post.href || "#"} className="block">
          <h3 className="text-lg font-semibold text-neutral-900 group-hover:text-primary line-clamp-2">
            {post.title}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-neutral-600 line-clamp-2">{post.excerpt}</p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src={blog}
              alt={post.author.name}
              width={32}
              height={32}
              className="rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-medium text-neutral-800">{post.author.name}</p>
              <p className="text-xs text-neutral-500">
                {post.date} • {post.readTime}
              </p>
            </div>
          </div>

          <Link
            href={post.href || "#"}
            className="text-sm font-medium text-primary hover:underline"
          >
            Read
          </Link>
        </div>
      </div>
    </article>
  );
}

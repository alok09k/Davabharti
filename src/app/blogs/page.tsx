
import Link from "next/link";
import BlogCard, { type BlogPost } from "./components/BlogCard";
import blog from '@/assets/blog.jpg'
import Image from "next/image";


const posts: BlogPost[] = [
  {
    id: "featured",
    title: "Healthy Habits That Actually Stick: A Practical Guide",
    excerpt:
      "Small, consistent changes beat intense overhauls. Here’s how you can design habits that fit your life and last long.",
    imageUrl:
      "https://images.unsplash.com/photo-1512757776214-26d36777b513?q=80&w=1600&auto=format&fit=crop",
    category: "Health",
    date: "Oct 23, 2025",
    readTime: "6 min read",
    author: {
      name: "Priya Sharma",
      avatarUrl:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop",
    },
    href: "#",
  },
  {
    id: "1",
    title: "Daily Nutrition: What Your Plate Should Look Like",
    excerpt:
      "Macronutrients, micros, and real-world portions. Build a balanced plate without tracking every gram.",
    imageUrl:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1200&auto=format&fit=crop",
    category: "Nutrition",
    date: "Oct 21, 2025",
    readTime: "5 min read",
    author: {
      name: "Rahul Verma",
      avatarUrl:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop",
    },
    href: "#",
  },
  {
    id: "2",
    title: "Skincare Basics: Simple Routines That Work",
    excerpt:
      "Cleansing, moisturizing, sunscreen—done right. Avoid the hype and focus on what matters for healthy skin.",
    imageUrl:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop",
    category: "Beauty",
    date: "Oct 19, 2025",
    readTime: "4 min read",
    author: {
      name: "Aisha Khan",
      avatarUrl:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=300&auto=format&fit=crop",
    },
    href: "#",
  },
  {
    id: "3",
    title: "At-Home Fitness: 20 Minutes That Count",
    excerpt:
      "No equipment? No problem. Short, structured routines to improve strength, mobility, and cardio.",
    imageUrl:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
    category: "Fitness",
    date: "Oct 17, 2025",
    readTime: "5 min read",
    author: {
      name: "Sandeep Mehta",
      avatarUrl:
        "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=300&auto=format&fit=crop",
    },
    href: "#",
  },
  {
    id: "4",
    title: "Sleep Hygiene: Reset Your Nights",
    excerpt:
      "Why routine matters more than gadgets. Practical ways to improve sleep quality and energy.",
    imageUrl:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
    category: "Lifestyle",
    date: "Oct 15, 2025",
    readTime: "3 min read",
    author: {
      name: "Neha Gupta",
      avatarUrl:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=300&auto=format&fit=crop",
    },
    href: "#",
  },
  {
    id: "5",
    title: "Immunity 101: Myths vs. Evidence",
    excerpt:
      "Supplements, diets, and reality checks. What actually supports your immune system.",
    imageUrl:
      "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=1200&auto=format&fit=crop",
    category: "Health",
    date: "Oct 12, 2025",
    readTime: "6 min read",
    author: {
      name: "Arjun Patel",
      avatarUrl:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop",
    },
    href: "#",
  },
];

export default function BlogsPage() {
  const [featured, ...rest] = posts;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <header className="relative isolate overflow-hidden bg-gradient-to-br from-primary/10 via-sky-200/30 to-indigo-100">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <p className="text-sm font-medium tracking-wide text-primary uppercase">
            Our Blog
          </p>
          <h1 className="mt-1 text-3xl md:text-5xl font-extrabold text-neutral-900">
            Latest Articles
          </h1>
          <p className="mt-3 max-w-3xl text-neutral-700">
            Tips, guides, and insights on health, beauty, fitness, and lifestyle.
          </p>
        </div>
      </header>

      {/* Featured Post */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <article className="grid grid-cols-1 gap-6 md:grid-cols-2 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <div className="relative aspect-[16/10] w-full md:aspect-auto md:h-full">
            <Image src={blog} alt="blog"  />

            <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-neutral-800 shadow">
              {featured.category}
            </span>
          </div>

          <div className="p-6 md:p-8 flex flex-col justify-center">
            <Link href={featured.href || "#"}>
              <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 hover:text-primary transition-colors">
                {featured.title}
              </h2>
            </Link>
            <p className="mt-3 text-neutral-700">{featured.excerpt}</p>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Image
                  src={blog}
                  alt={featured.author.name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium text-neutral-800">
                    {featured.author.name}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {featured.date} • {featured.readTime}
                  </p>
                </div>
              </div>

              <Link
                href={featured.href || "#"}
                className="text-sm font-medium text-primary hover:underline"
              >
                Read
              </Link>
            </div>
          </div>
        </article>
      </section>

      {/* Blog Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <BlogCard key={p.id} post={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

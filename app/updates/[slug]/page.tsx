import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, HeartHandshake, User } from "lucide-react";
import { postsData } from "@/lib/mock-data";

export function generateStaticParams() {
  return postsData
    .filter((p) => p.status === "published")
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = postsData.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Story Not Found" };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function UpdateArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = postsData.find(
    (p) => p.slug === slug && p.status === "published"
  );

  if (!post) {
    notFound();
  }

  const related = postsData
    .filter((p) => p.status === "published" && p.slug !== post.slug)
    .slice(0, 2);

  return (
    <article className="bg-[#FAF9F6] pb-20">
      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <Link
          href="/updates"
          className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#143D2B] hover:text-[#143D2B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to all updates</span>
        </Link>

        <header className="mt-8 space-y-4">
          <span className="inline-block rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-[#143D2B]">
            {post.category}
          </span>
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            {post.title}
          </h1>
          <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-5 border-y border-stone-200 py-3.5 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-700">
              <User className="h-3.5 w-3.5 text-[#143D2B]" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#143D2B]" />
              {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#143D2B]" />
              {post.readTime}
            </span>
          </div>
        </header>

        <div className="mt-8 overflow-hidden rounded-2xl border border-stone-200 bg-white p-2">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone-100">
            <Image
              src={post.coverImage}
              alt={post.coverAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-10 space-y-6 text-base leading-8 text-zinc-700 sm:text-[17px]">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Support Callout */}
        <div className="mt-12 flex flex-col justify-between gap-5 rounded-2xl border border-stone-200 bg-[#F3F1EC] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1">
            <h2 className="font-serif text-xl font-semibold text-zinc-900">
              Help sustain daily programs like this
            </h2>
            <p className="text-sm text-zinc-600">
              ₹2,000 funds a child&apos;s school stationery for a year; ₹8,000
              supports a full year of tuition or meals.
            </p>
          </div>
          <Link
            href="/donate"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D97706] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B45309]"
          >
            <HeartHandshake className="h-4 w-4" />
            <span>Sponsor a Child</span>
          </Link>
        </div>

        {/* Related Stories */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-stone-200 pt-10">
            <h3 className="font-serif text-2xl font-semibold text-zinc-900">
              More stories from Mathrubhoomi
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/updates/${item.slug}`}
                  className="group rounded-2xl border border-stone-200 bg-white p-5 transition-colors hover:border-stone-300"
                >
                  <p className="text-xs font-semibold text-[#143D2B]">
                    {item.category}
                  </p>
                  <h4 className="mt-2 font-serif text-lg font-semibold text-zinc-900 group-hover:text-[#143D2B]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm text-zinc-600 line-clamp-2">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { BlogPageClient } from "./page-client";

export const metadata: Metadata = buildPageMetadata({
  title: "Developer Notes",
  description:
    "Notes by Dzakri Phalosa Nugroho on Laravel, TypeScript, Kotlin Android, and production software delivery.",
  path: "/blog",
});

export const revalidate = 300;

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return <BlogPageClient initialPosts={posts} />;
}

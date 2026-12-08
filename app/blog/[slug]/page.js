import { notFound } from "next/navigation";
import GuidePage from "@/app/components/GuidePage";
import { POSTS, getPost } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({ ...post, type: "article", publishedTime: post.published, modifiedTime: post.updated ?? post.published });
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return <GuidePage page={post} />;
}

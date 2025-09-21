import { Container } from "@/components/layout";
import { BlogPostCard } from "@/components/ui";
import { getAllBlogPosts } from "@/lib/mdx";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles about web development, technology, and software engineering.",
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <Container className="py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-secondary-900 dark:text-white sm:text-5xl">
          Blog
        </h1>
        <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
          Thoughts, tutorials, and insights about web development, 
          technology trends, and software engineering best practices.
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-secondary-600 dark:text-secondary-400">
            No blog posts found. Check back soon for new content!
          </p>
        </div>
      )}
    </Container>
  );
}
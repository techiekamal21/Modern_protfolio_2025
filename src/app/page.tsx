import { Container } from "@/components/layout";
import { Hero, ProjectCard, BlogPostCard, ResearchCard } from "@/components/ui";
import { getAllBlogPosts, getAllProjects, getAllResearch } from "@/lib/mdx";

export default function Home() {
  // Get featured content
  const recentPosts = getAllBlogPosts().slice(0, 3);
  const featuredProjects = getAllProjects().filter(p => p.featured).slice(0, 3);
  const recentResearch = getAllResearch().slice(0, 2);

  return (
    <>
      {/* Hero Section */}
      <Hero
        title="Portfolio Owner"
        subtitle="Full-Stack Developer & Researcher"
        description="I build modern web applications and conduct research in web technologies, performance optimization, and user experience design."
        primaryCta={{
          text: "View My Work",
          href: "/projects",
        }}
        secondaryCta={{
          text: "Download Resume",
          href: "/resume.pdf",
        }}
      />

      {/* Featured Projects Section */}
      {featuredProjects.length > 0 && (
        <section className="py-16 bg-secondary-50 dark:bg-secondary-900/50">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-secondary-900 dark:text-white sm:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-400">
                A selection of my most impactful work
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Recent Blog Posts Section */}
      {recentPosts.length > 0 && (
        <section className="py-16">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-secondary-900 dark:text-white sm:text-4xl">
                Latest Blog Posts
              </h2>
              <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-400">
                Thoughts on technology, development, and innovation
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((post) => (
                <BlogPostCard key={post.slug} post={post} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Recent Research Section */}
      {recentResearch.length > 0 && (
        <section className="py-16 bg-secondary-50 dark:bg-secondary-900/50">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-secondary-900 dark:text-white sm:text-4xl">
                Recent Research
              </h2>
              <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-400">
                Academic contributions and publications
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {recentResearch.map((research) => (
                <ResearchCard key={research.slug} research={research} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

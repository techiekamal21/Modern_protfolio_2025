import { Container } from "@/components/layout";
import { ProjectCard } from "@/components/ui";
import { getAllProjects } from "@/lib/mdx";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "A showcase of my development projects and technical work.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <Container className="py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-secondary-900 dark:text-white sm:text-5xl">
          Projects
        </h1>
        <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
          A collection of projects showcasing my skills in web development, 
          software engineering, and technical problem-solving.
        </p>
      </div>

      {projects.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-secondary-600 dark:text-secondary-400">
            No projects found. Check back soon for updates!
          </p>
        </div>
      )}
    </Container>
  );
}
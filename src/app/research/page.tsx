import { Container } from "@/components/layout";
import { ResearchCard } from "@/components/ui";
import { getAllResearch } from "@/lib/mdx";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research",
  description: "Academic research, publications, and contributions to the field.",
};

export default function ResearchPage() {
  const research = getAllResearch();

  return (
    <Container className="py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-secondary-900 dark:text-white sm:text-5xl">
          Research
        </h1>
        <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
          Academic research, publications, and contributions to web technologies, 
          performance optimization, and user experience design.
        </p>
      </div>

      {research.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2">
          {research.map((item) => (
            <ResearchCard key={item.slug} research={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-secondary-600 dark:text-secondary-400">
            No research publications found. Check back soon for updates!
          </p>
        </div>
      )}
    </Container>
  );
}
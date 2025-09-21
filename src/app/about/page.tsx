import { Container } from "@/components/layout";
import { Card, Button } from "@/components/ui";
import { Download, Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about my background, skills, and experience.",
};

export default function AboutPage() {
  const skills = [
    "JavaScript/TypeScript",
    "React/Next.js",
    "Node.js",
    "Python",
    "PostgreSQL/MongoDB",
    "AWS/Vercel",
    "Docker",
    "Git/GitHub",
  ];

  const experience = [
    {
      title: "Senior Full-Stack Developer",
      company: "Tech Company",
      period: "2022 - Present",
      description: "Leading development of modern web applications using React, Next.js, and Node.js.",
    },
    {
      title: "Full-Stack Developer",
      company: "Startup Inc",
      period: "2020 - 2022",
      description: "Built scalable web applications and APIs, focusing on performance and user experience.",
    },
    {
      title: "Frontend Developer",
      company: "Digital Agency",
      period: "2018 - 2020",
      description: "Developed responsive websites and web applications for various clients.",
    },
  ];

  return (
    <Container className="py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-secondary-900 dark:text-white sm:text-5xl">
            About Me
          </h1>
          <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-400">
            Full-Stack Developer & Researcher passionate about creating exceptional web experiences
          </p>
          <p className="mt-2 text-sm text-secondary-500 dark:text-secondary-500">
            Designed & Developed by techiekamal21 - Connect Kreations
          </p>
        </div>

        {/* Bio Section */}
        <Card className="mb-12" padding="lg">
          <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-6">
            Hello, I'm techiekamal21
          </h2>
          <div className="prose prose-secondary dark:prose-invert max-w-none">
            <p>
              I'm a passionate full-stack developer with over 5 years of experience building 
              modern web applications. I specialize in React, Next.js, and Node.js, with a 
              strong focus on performance, accessibility, and user experience.
            </p>
            <p>
              When I'm not coding, I enjoy contributing to open-source projects, writing 
              technical articles, and conducting research on web performance optimization. 
              I believe in continuous learning and staying up-to-date with the latest 
              technologies and best practices.
            </p>
            <p>
              I'm currently working on several exciting projects involving modern web 
              technologies, and I'm always open to new opportunities and collaborations.
            </p>
          </div>
        </Card>

        {/* Skills Section */}
        <Card className="mb-12" padding="lg">
          <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-6">
            Skills & Technologies
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="bg-secondary-100 dark:bg-secondary-800 rounded-lg p-3 text-center text-sm font-medium text-secondary-900 dark:text-secondary-100"
              >
                {skill}
              </div>
            ))}
          </div>
        </Card>

        {/* Experience Section */}
        <Card className="mb-12" padding="lg">
          <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-6">
            Experience
          </h2>
          <div className="space-y-6">
            {experience.map((job, index) => (
              <div key={index} className="border-l-2 border-primary-500 pl-6">
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                  {job.title}
                </h3>
                <p className="text-primary-600 dark:text-primary-400 font-medium">
                  {job.company} • {job.period}
                </p>
                <p className="mt-2 text-secondary-600 dark:text-secondary-400">
                  {job.description}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Contact & Social */}
        <Card padding="lg">
          <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-6">
            Let's Connect
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Button asChild>
              <Link href="/contact">
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>
          <div className="flex space-x-4">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-500 hover:text-primary-600 dark:text-secondary-400 dark:hover:text-primary-400 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-500 hover:text-primary-600 dark:text-secondary-400 dark:hover:text-primary-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="https://twitter.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-500 hover:text-primary-600 dark:text-secondary-400 dark:hover:text-primary-400 transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="h-6 w-6" />
            </a>
          </div>
        </Card>
      </div>
    </Container>
  );
}
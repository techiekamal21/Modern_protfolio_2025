import { Container } from "@/components/layout";
import { Card, Button } from "@/components/ui";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch for collaborations, opportunities, or just to say hello.",
};

export default function ContactPage() {
  return (
    <Container className="py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-secondary-900 dark:text-white sm:text-5xl">
            Get In Touch
          </h1>
          <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-400">
            I'd love to hear from you. Send me a message and I'll respond as soon as possible.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Form */}
          <Card padding="lg">
            <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-6">
              Send a Message
            </h2>
            <form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-md border border-secondary-300 bg-white px-3 py-2 text-secondary-900 placeholder-secondary-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-secondary-700 dark:bg-secondary-800 dark:text-white dark:placeholder-secondary-400"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-md border border-secondary-300 bg-white px-3 py-2 text-secondary-900 placeholder-secondary-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-secondary-700 dark:bg-secondary-800 dark:text-white dark:placeholder-secondary-400"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full rounded-md border border-secondary-300 bg-white px-3 py-2 text-secondary-900 placeholder-secondary-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-secondary-700 dark:bg-secondary-800 dark:text-white dark:placeholder-secondary-400"
                  placeholder="What's this about?"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full rounded-md border border-secondary-300 bg-white px-3 py-2 text-secondary-900 placeholder-secondary-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-secondary-700 dark:bg-secondary-800 dark:text-white dark:placeholder-secondary-400"
                  placeholder="Your message..."
                />
              </div>
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card padding="lg">
              <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-6">
                Contact Information
              </h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  <span className="text-secondary-700 dark:text-secondary-300">
                    contact@example.com
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  <span className="text-secondary-700 dark:text-secondary-300">
                    +1 (555) 123-4567
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  <span className="text-secondary-700 dark:text-secondary-300">
                    San Francisco, CA
                  </span>
                </div>
              </div>
            </Card>

            <Card padding="lg">
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
                Response Time
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                I typically respond to messages within 24-48 hours. For urgent matters, 
                please mention it in your subject line.
              </p>
            </Card>

            <Card padding="lg">
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
                What I'm Looking For
              </h3>
              <ul className="space-y-2 text-secondary-600 dark:text-secondary-400">
                <li>• Freelance development projects</li>
                <li>• Full-time opportunities</li>
                <li>• Research collaborations</li>
                <li>• Speaking engagements</li>
                <li>• Open source contributions</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </Container>
  );
}
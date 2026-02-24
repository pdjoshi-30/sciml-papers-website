"use client";

import { Linkedin, Github, Mail, BookOpen } from "lucide-react";

const socialLinks = [
  {
    icon: BookOpen,
    href: "https://scholar.google.com/citations?user=uXzuYvgAAAAJ&hl=en",
    label: "Google Scholar",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/prathamesh-joshi-b49b31242/",
    label: "LinkedIn",
  },
  {
    icon: Github,
    href: "https://github.com/VizuaraAI",
    label: "GitHub",
  },
  {
    icon: Mail,
    href: "mailto:hello@vizuara.com",
    label: "Email",
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <span className="text-lg font-bold text-foreground">
              Prathamesh Dinesh Joshi<span className="text-primary">.</span>
            </span>
            <p className="mt-1 text-sm text-muted-foreground">
              AI Research Scientist at Vizuara AI Labs
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="mailto:hello@vizuara.com"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              hello@vizuara.com
            </a>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground transition-colors hover:text-foreground hover:border-primary/30"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Prathamesh Dinesh Joshi &middot; Vizuara AI Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

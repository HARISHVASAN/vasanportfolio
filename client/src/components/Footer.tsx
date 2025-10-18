import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const quickLinks = [
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "timeline", label: "Journey" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <footer className="border-t border-border bg-card/30">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Harish Vasan S</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Full-Stack Developer | AI Engineer | DevOps Enthusiast
            </p>
            <p className="text-sm text-muted-foreground">
              Building the bridge between AI and Human Efficiency.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
                  data-testid={`button-footer-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              <Button
                size="icon"
                variant="ghost"
                asChild
                className="hover-elevate"
                data-testid="button-footer-github"
              >
                <a href="https://github.com/HARISHVASAN" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                asChild
                className="hover-elevate"
                data-testid="button-footer-linkedin"
              >
                <a href="https://linkedin.com/in/harishvasan-98945shv" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                asChild
                className="hover-elevate"
                data-testid="button-footer-email"
              >
                <a href="mailto:sharishvasan@gmail.com">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Harish Vasan S. All rights reserved.</p>
            <p className="flex items-center gap-2">
              Made with <Heart className="h-4 w-4 text-primary fill-primary" /> using React, TypeScript & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

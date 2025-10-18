import { KBarProvider, KBarPortal, KBarPositioner, KBarAnimator, KBarSearch, KBarResults, useMatches, ActionImpl } from "kbar";
import { Home, Briefcase, Code, Clock, Mail, Github, Linkedin } from "lucide-react";

interface CommandPaletteProps {
  children: React.ReactNode;
}

export function CommandPalette({ children }: CommandPaletteProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const actions = [
    {
      id: "home",
      name: "Home",
      shortcut: ["h"],
      keywords: "home hero landing",
      section: "Navigation",
      perform: () => scrollToSection("hero"),
      icon: <Home className="h-4 w-4" />,
    },
    {
      id: "projects",
      name: "Projects",
      shortcut: ["p"],
      keywords: "projects work portfolio",
      section: "Navigation",
      perform: () => scrollToSection("projects"),
      icon: <Briefcase className="h-4 w-4" />,
    },
    {
      id: "skills",
      name: "Skills",
      shortcut: ["s"],
      keywords: "skills technologies tech stack",
      section: "Navigation",
      perform: () => scrollToSection("skills"),
      icon: <Code className="h-4 w-4" />,
    },
    {
      id: "timeline",
      name: "Journey",
      shortcut: ["j"],
      keywords: "timeline journey experience education",
      section: "Navigation",
      perform: () => scrollToSection("timeline"),
      icon: <Clock className="h-4 w-4" />,
    },
    {
      id: "contact",
      name: "Contact",
      shortcut: ["c"],
      keywords: "contact get in touch email",
      section: "Navigation",
      perform: () => scrollToSection("contact"),
      icon: <Mail className="h-4 w-4" />,
    },
    {
      id: "github",
      name: "GitHub",
      shortcut: ["g", "h"],
      keywords: "github social profile code",
      section: "Social",
      perform: () => window.open("https://github.com/HARISHVASAN", "_blank"),
      icon: <Github className="h-4 w-4" />,
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      shortcut: ["l"],
      keywords: "linkedin social profile professional",
      section: "Social",
      perform: () => window.open("https://linkedin.com/in/harishvasan-98945shv", "_blank"),
      icon: <Linkedin className="h-4 w-4" />,
    },
    {
      id: "email",
      name: "Email",
      shortcut: ["e"],
      keywords: "email contact mail",
      section: "Social",
      perform: () => window.location.href = "mailto:sharishvasan@gmail.com",
      icon: <Mail className="h-4 w-4" />,
    },
  ];

  return (
    <KBarProvider actions={actions}>
      <KBarPortal>
        <KBarPositioner className="bg-background/80 backdrop-blur-sm z-50">
          <KBarAnimator className="max-w-2xl w-full bg-card rounded-lg shadow-lg border border-primary/20 overflow-hidden">
            <div className="p-4 border-b border-border">
              <KBarSearch className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none text-base" placeholder="Type a command or search..." />
            </div>
            <div className="p-2 max-h-96 overflow-y-auto">
              <RenderResults />
            </div>
          </KBarAnimator>
        </KBarPositioner>
      </KBarPortal>
      {children}
    </KBarProvider>
  );
}

function RenderResults() {
  const { results } = useMatches();

  return (
    <KBarResults
      items={results}
      onRender={({ item, active }) =>
        typeof item === "string" ? (
          <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            {item}
          </div>
        ) : (
          <ResultItem action={item} active={active} />
        )
      }
    />
  );
}

function ResultItem({ action, active }: { action: ActionImpl; active: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2.5 rounded-md cursor-pointer transition-colors ${
        active ? "bg-primary/10 text-primary" : "text-foreground"
      }`}
    >
      {action.icon && <div className="flex-shrink-0">{action.icon}</div>}
      <div className="flex-1">
        <div className="font-medium">{action.name}</div>
      </div>
      {action.shortcut && action.shortcut.length > 0 && (
        <div className="flex gap-1">
          {action.shortcut.map((sc) => (
            <kbd
              key={sc}
              className="px-2 py-1 text-xs font-mono bg-muted rounded border border-border"
            >
              {sc}
            </kbd>
          ))}
        </div>
      )}
    </div>
  );
}


import React from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Github } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// Project data with translation keys
const projects = [
  {
    titleKey: "projects.agentLab.title",
    descriptionKey: "projects.agentLab.desc",
    featuresKey: "projects.agentLab.features",
    image: "/images/dino-agent-lab-cover.svg",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Docker", "Express", "SQLite", "n8n", "Automation", "Interactive Simulation"],
    github: "https://github.com/Onid89/dino-agent-lab-demo",
    demo: "https://dino-agent-lab-demo.vercel.app/"
  },
  {
    titleKey: "projects.dino.title",
    descriptionKey: "projects.dino.desc",
    image: "/images/dino-job-assistant-sharp.webp",
    featured: true,
    tags: ["React", "TypeScript", "Vite", "i18next", "AI-assisted workflows", "Interactive Demo"],
    demo: "https://dino-job-assistant-demo.vercel.app/"
  },
  {
    titleKey: "projects.supportDesk.title",
    descriptionKey: "projects.supportDesk.desc",
    featuresKey: "projects.supportDesk.features",
    image: "/images/dino-it-support-desk-preview.webp",
    tags: ["React", "TypeScript", "Vite", "i18n", "IT Support", "Ticketing", "Interactive Demo", "Light / Dark Mode"],
    demo: "https://dino-it-support-desk.vercel.app/"
  },
  {
    titleKey: "projects.project1.title",
    descriptionKey: "projects.project1.desc",
    image: "/images/firstportfolio.webp",
    tags: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/Onid89/Web-Dev-Portfolio",
    demo: "https://onid89.github.io/Web-Dev-Portfolio/"
  },
  {
    titleKey: "projects.project2.title",
    descriptionKey: "projects.project2.desc",
    image: "/images/Weather-App.png",
    tags: ["HTML5", "CSS3", "JavaScript","API"],
    github: "https://github.com/Onid89/Weather-App",
    demo: "https://onid89.github.io/Weather-App/"
  },
  {
    titleKey: "projects.project3.title",
    descriptionKey: "projects.project3.desc",
    image: "images/Trivia-game.webp",
    tags: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/Onid89/Trivia-Game",
    demo: "https://onid89.github.io/Trivia-Game/"
  },
  {
    titleKey: "projects.project4.title",
    descriptionKey: "projects.project4.desc",
    image: "images/code-square-img.png",
    tags: ["React", "TypeScript", "SCSS", "Vite", "Node.js", "Express.js", "WebSocket", "MongoDB"],
    github: "https://github.com/Onid89/realtime-chat",
    demo: "https://csc-frontend-2gdx.onrender.com/"
  },
   {
    titleKey: "projects.project5.title",
    descriptionKey: "projects.project5.desc",
    image: "images/website-transformation-studio-card-1200x675.webp",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "AI-assisted", "Vibe Coding", "Responsive Design", "Multilingual UI"],
    github: "https://github.com/Onid89/website-transformation-studio",
    demo: "https://website-transformation-studio.vercel.app/"
  },
  {
  titleKey: "projects.project6.title",
  descriptionKey: "projects.project6.desc",
  image: "/images/workflow-overview.png",
  tags: [
  "n8n",
    "Automation",
    "No-Code / Low-Code",
    "Google Sheets",
    "Gmail",
    "Form Trigger",
    "Wait Node",
    "Data Mapping",
    "Workflow Automation"
  ],
  github: "https://github.com/Onid89/n8n-job-application-tracker",
 
},


];

export default function Projects() {
  const { t } = useLanguage();
  
  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col items-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-gradient text-center">
            {t('projects.title')}
          </h2>
          <Separator className="w-16 sm:w-20 bg-accent h-1 rounded-full" />
          <p className="text-muted-foreground mt-4 text-center max-w-2xl text-sm sm:text-base">
            {t('projects.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="glass overflow-hidden border-accent/20 hover:italian-border transition-all group"
            >
              {"featured" in project && project.featured ? (
                <div className="relative flex h-40 sm:h-48 items-center gap-5 overflow-hidden bg-[#101c38] px-6 sm:px-8">
                  <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full border border-[#2859ed]/25" aria-hidden="true" />
                  <div className="absolute -right-4 -bottom-24 h-52 w-52 rounded-full border border-[#2859ed]/25" aria-hidden="true" />
                  <img
                    src={project.image}
                    alt="Dino Job Assistant"
                    className="relative z-10 h-20 w-20 shrink-0 rounded-2xl object-contain shadow-lg sm:h-24 sm:w-24"
                    loading="lazy"
                  />
                  <div className="relative z-10 min-w-0 text-white">
                    <span className="mb-2 inline-block rounded-full border border-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-blue-200">
                      Interactive Demo
                    </span>
                    <div className="text-xl font-bold leading-tight sm:text-2xl">Dino Job Assistant</div>
                    <p className="mt-1 text-xs text-blue-100/80 sm:text-sm">Job search · Applications · Follow-ups</p>
                  </div>
                </div>
              ) : (
                <div className="h-40 sm:h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={t(project.titleKey)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
              )}
              <CardHeader className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-accent">{t(project.titleKey)}</h3>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                <p className="text-muted-foreground mb-4 text-sm sm:text-base">{t(project.descriptionKey)}</p>
                {project.featuresKey && (
                  <p className="text-muted-foreground mb-4 text-sm sm:text-base">{t(project.featuresKey)}</p>
                )}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag, i) => (
                    <Badge key={i} variant="outline" className="border-accent/30 text-accent text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex flex-col xs:flex-row gap-3 xs:gap-4 p-4 sm:p-6">
                {"github" in project && project.github && (
                  <Button asChild variant="outline" size="sm" className="border-primary text-primary hover:bg-primary/10 w-full xs:w-auto">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                      <Github className="mr-2 h-4 w-4" />
                      {t('projects.github')}
                    </a>
                  </Button>
                )}
                {project.demo && (
                  <Button asChild size="sm" className="bg-accent hover:bg-accent/80 text-white w-full xs:w-auto">
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      {t('projects.liveDemo')}
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { timelineData } from "@/data/timeline";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const typeConfig = {
  experience: {
    icon: Briefcase,
    color: "hsl(var(--chart-2))",
    label: "Experience",
  },
  education: {
    icon: GraduationCap,
    color: "hsl(var(--primary))",
    label: "Education",
  },
  achievement: {
    icon: Award,
    color: "hsl(var(--chart-4))",
    label: "Achievement",
  },
};

export function Timeline() {
  return (
    <section id="timeline" className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Journey & Milestones</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey, education, and key achievements in technology and innovation.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20" />

            {timelineData.map((item, index) => {
              const Icon = typeConfig[item.type].icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative mb-12 ${
                    isEven ? "md:pr-[calc(50%+2rem)] md:text-right" : "md:pl-[calc(50%+2rem)]"
                  } pl-16 md:pl-0 md:pr-0`}
                >
                  <div
                    className="absolute left-4 md:left-1/2 top-6 w-8 h-8 rounded-full flex items-center justify-center -ml-4 z-10 shadow-lg"
                    style={{ backgroundColor: typeConfig[item.type].color }}
                  >
                    <Icon className="h-4 w-4 text-primary-foreground" />
                  </div>

                  <Card className="hover-elevate border-primary/20" data-testid={`timeline-${item.id}`}>
                    <CardHeader>
                      <div className={`flex items-center gap-2 mb-2 ${isEven ? "md:justify-end" : ""}`}>
                        <Badge variant="secondary" className="text-xs">
                          {typeConfig[item.type].label}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {item.period}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                      <CardDescription className="text-base">
                        <div className="font-medium text-foreground">{item.organization}</div>
                        <div className="text-sm">{item.location}</div>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{item.description}</p>
                      {item.highlights && item.highlights.length > 0 && (
                        <ul className={`space-y-2 text-sm ${isEven ? "md:text-right" : ""}`}>
                          {item.highlights.map((highlight, i) => (
                            <li
                              key={i}
                              className={`flex items-start gap-2 ${isEven ? "md:flex-row-reverse" : ""}`}
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                              <span className="text-muted-foreground">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

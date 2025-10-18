import { motion } from "framer-motion";
import { skills } from "@/data/skills";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

const categoryColors = {
  frontend: "hsl(var(--chart-3))",
  backend: "hsl(var(--chart-2))",
  "ai-ml": "hsl(var(--primary))",
  devops: "hsl(var(--chart-4))",
  tools: "hsl(var(--chart-5))",
};

const categoryLabels = {
  frontend: "Frontend",
  backend: "Backend",
  "ai-ml": "AI/ML",
  devops: "DevOps",
  tools: "Tools",
};

export function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const orbitRadius = {
    1: 140,
    2: 220,
    3: 300,
  };

  const getPosition = (index: number, total: number, level: 1 | 2 | 3) => {
    const angle = (index / total) * 2 * Math.PI;
    const radius = orbitRadius[level];
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  };

  const skillsByOrbit = {
    1: skills.filter((s) => s.orbitLevel === 1),
    2: skills.filter((s) => s.orbitLevel === 2),
    3: skills.filter((s) => s.orbitLevel === 3),
  };

  return (
    <section id="skills" className="py-20 md:py-32 bg-card/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Tech Universe</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My technology stack spans across multiple domains, from frontend frameworks to AI/ML libraries.
            Hover over any skill to learn more.
          </p>
        </motion.div>

        <div className="flex justify-center mb-16">
          <div className="flex flex-wrap gap-3 justify-center max-w-2xl">
            {Object.entries(categoryLabels).map(([key, label]) => (
              <div key={key} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: categoryColors[key as keyof typeof categoryColors] }}
                />
                <span className="text-sm text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full max-w-4xl mx-auto aspect-square flex items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            {[1, 2, 3].map((level) => (
              <motion.div
                key={level}
                className="absolute rounded-full border border-primary/10"
                style={{
                  width: orbitRadius[level as 1 | 2 | 3] * 2,
                  height: orbitRadius[level as 1 | 2 | 3] * 2,
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: level * 0.1, duration: 0.6 }}
              />
            ))}
          </div>

          <div className="absolute inset-0">
            {Object.entries(skillsByOrbit).map(([level, levelSkills]) =>
              levelSkills.map((skill, index) => {
                const pos = getPosition(index, levelSkills.length, parseInt(level) as 1 | 2 | 3);
                const isHovered = hoveredSkill === skill.id;

                return (
                  <motion.div
                    key={skill.id}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      x: pos.x,
                      y: pos.y,
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.3 + index * 0.05,
                      duration: 0.4,
                    }}
                    onHoverStart={() => setHoveredSkill(skill.id)}
                    onHoverEnd={() => setHoveredSkill(null)}
                  >
                    <div className="relative -translate-x-1/2 -translate-y-1/2">
                      <motion.div
                        animate={{
                          scale: isHovered ? 1.2 : 1,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <Badge
                          variant="secondary"
                          className="cursor-pointer whitespace-nowrap text-xs py-2 px-3 transition-all duration-300"
                          style={{
                            backgroundColor: isHovered
                              ? categoryColors[skill.category]
                              : undefined,
                            color: isHovered ? "hsl(var(--primary-foreground))" : undefined,
                            boxShadow: isHovered
                              ? `0 0 20px ${categoryColors[skill.category]}40`
                              : undefined,
                          }}
                          data-testid={`skill-${skill.id}`}
                        >
                          {skill.name}
                        </Badge>
                      </motion.div>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-popover border border-primary/20 rounded-md px-3 py-2 text-xs whitespace-nowrap z-10 backdrop-blur-sm"
                        >
                          {categoryLabels[skill.category]}
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10 w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/50"
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-foreground">{skills.length}</div>
              <div className="text-xs text-primary-foreground/80">Skills</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

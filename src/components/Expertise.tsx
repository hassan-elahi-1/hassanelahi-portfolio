import { useEffect, useRef, useState } from "react";

const skills = [
  { name: "Lenardo.ai", percentage: 90 },
  { name: "Loveable", percentage: 80 },
  { name: "Piclumen", percentage: 100 },
  { name: "seaart.ai", percentage: 70 },
  { name: "Runway", percentage: 90 },
  { name: "Gemini", percentage: 100 },
  { name: "Next.js", percentage: 90 },
  { name: "VEO3", percentage: 70 },
  { name: "Meta AI", percentage: 100 },
  { name: "Canva", percentage: 100 },
  { name: "Python", percentage: 80 },
  { name: "CapCut", percentage: 90 },
  { name: "YouTube", percentage: 80 },
  { name: "VidIQ", percentage: 100 },
];

const SkillBar = ({ name, percentage, delay }: { name: string; percentage: number; delay: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={barRef} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm sm:text-base font-medium text-foreground">{name}</span>
        <span className="text-sm sm:text-base font-semibold text-primary">{percentage}%</span>
      </div>
      <div className="h-2 sm:h-3 bg-secondary rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-hero rounded-full transition-all duration-1500 ease-out ${
            isVisible ? "" : "w-0"
          }`}
          style={{ width: isVisible ? `${percentage}%` : "0%" }}
        />
      </div>
    </div>
  );
};

const Expertise = () => {
  return (
    <section
      id="expertise"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-subtle"
    >
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 sm:mb-16">
          My <span className="bg-gradient-hero bg-clip-text text-transparent">Expertise</span>
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
          {skills.map((skill, index) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              percentage={skill.percentage}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;

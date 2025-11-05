import { useEffect, useRef, useState } from "react";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="container mx-auto max-w-4xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-12">
            About{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <div className="bg-card rounded-2xl p-6 sm:p-8 lg:p-10 shadow-soft border border-border">
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground text-center">
              👋 Hi, I’m{" "}
              <span className="text-primary font-semibold">Hassan Elahi</span> — a{" "}
              <span className="text-primary font-semibold">
                Full Stack Developer
              </span>{" "}
              and creative mind with 1 year of professional experience. 💻  
              I specialize in{" "}
              <span className="text-primary font-semibold">
                AI Agent Development
              </span>
              ,{" "}
              <span className="text-primary font-semibold">Video Editing</span>
              ,{" "}
              <span className="text-primary font-semibold">Graphic Design</span>
              , and{" "}
              <span className="text-primary font-semibold">
                Content Creation
              </span>{" "}
              for YouTube 🎥.  
              My passion lies in building smart, visually captivating, and
              user-focused digital experiences that inspire and engage. 🚀  
              <span className="text-foreground font-semibold">
                Let’s create something extraordinary together!
              </span>{" "}
              ✨
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

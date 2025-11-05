import { Button } from "@/components/ui/button";
import profileImage from "@/assets/hassan-profile.jpg";
import { ReactTyped as Typed } from "react-typed"; // ✅ Correct import for your version

const skills = [
  "Agentic AI Developer",
  "Full Stack Developer",
  "Content Creator",
  "Video Editor",
  "Graphic Designer",
];

const Hero = () => {
  const handleHireMe = () => {
    window.open("https://wa.me/03164377950", "_blank");
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-subtle px-4 sm:px-6 lg:px-8 pt-20"
    >
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="space-y-6 sm:space-y-8 animate-fade-in-up order-2 lg:order-1">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">
                Hi, I'm{" "}
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  Hassan Elahi
                </span>
              </h1>

              <div className="h-16 sm:h-20 flex items-center">
                <Typed
                  strings={skills}
                  typeSpeed={70}
                  backSpeed={40}
                  loop
                  className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-primary"
                />
              </div>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground max-w-xl">
              I’m a full-stack developer, AI innovator, and content creator — 
              transforming imagination into intelligent, expertly designed 
              realities.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                onClick={handleHireMe}
                size="lg"
                className="bg-gradient-hero hover:opacity-90 transition-all shadow-glow text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6"
              >
                Hire Me
              </Button>
            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2 animate-slide-in-right">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-hero rounded-full opacity-70 group-hover:opacity-100 blur group-hover:blur-xl transition-all duration-500 animate-glow"></div>
              <img
                src={profileImage}
                alt="Hassan Elahi - Professional Portfolio"
                className="relative rounded-full w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 object-cover shadow-soft animate-float border-4 border-background"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

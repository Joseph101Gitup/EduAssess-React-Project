import { Button } from "@/components/ui/button";
import { ArrowRight, Play, BookOpen, Users, Award } from "lucide-react";

const HeroSection = () => {
  const stats = [
    { icon: BookOpen, value: "500+", label: "Courses" },
    { icon: Users, value: "50K+", label: "Students" },
    { icon: Award, value: "98%", label: "Success Rate" },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-hero opacity-5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-accent/5 blur-3xl rounded-full" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6 animate-fade-up">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              New: AI-Powered Assessments
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-up delay-100">
              Transform Learning with{" "}
              <span className="text-gradient bg-gradient-hero">
                Smart Assessments
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-up delay-200">
              Empower educators and students with our comprehensive learning
              platform. Create courses, conduct quizzes, and track progress—all
              in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12 animate-fade-up delay-300">
              <Button variant="accent" size="xl">
                Start Learning Free
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="xl">
                <Play className="w-5 h-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex justify-center lg:justify-start gap-8 md:gap-12 animate-fade-up delay-400">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <stat.icon className="w-5 h-5 text-accent" />
                    <span className="text-2xl md:text-3xl font-bold text-foreground">
                      {stat.value}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative animate-fade-up delay-200">
            <div className="relative">
              {/* Main Card */}
              <div className="bg-card rounded-2xl shadow-card-hover p-6 md:p-8 animate-float">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Advanced Python Course
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      12 Modules • 48 Lessons
                    </p>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-semibold text-foreground">67%</span>
                  </div>
                  <div className="h-3 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-accent rounded-full transition-all duration-1000"
                      style={{ width: "67%" }}
                    />
                  </div>
                </div>

                {/* Quiz Preview */}
                <div className="bg-secondary/50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-foreground">
                      Module Quiz
                    </span>
                    <span className="text-xs px-2 py-1 bg-success/20 text-success rounded-full">
                      Passed
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-2xl font-bold text-accent">92%</div>
                    <span className="text-sm text-muted-foreground">
                      Score achieved
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-card rounded-xl shadow-card p-4 animate-float" style={{ animationDelay: "1s" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Certificate Ready!
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Download now
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-card rounded-xl shadow-card p-4 animate-float" style={{ animationDelay: "2s" }}>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-hero border-2 border-card"
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    +2.5k enrolled
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

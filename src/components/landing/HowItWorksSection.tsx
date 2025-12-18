import { UserPlus, BookPlus, ClipboardList, Trophy } from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      icon: UserPlus,
      step: "01",
      title: "Create Your Account",
      description:
        "Sign up as a student or teacher. Access your personalized dashboard instantly.",
      color: "from-primary to-primary/70",
    },
    {
      icon: BookPlus,
      step: "02",
      title: "Explore or Create Courses",
      description:
        "Students browse courses. Teachers create engaging content with multimedia materials.",
      color: "from-accent to-accent/70",
    },
    {
      icon: ClipboardList,
      step: "03",
      title: "Take Assessments",
      description:
        "Attempt timed quizzes and assignments. Get instant results with detailed feedback.",
      color: "from-success to-success/70",
    },
    {
      icon: Trophy,
      step: "04",
      title: "Earn Certificates",
      description:
        "Complete courses and download verified PDF certificates with unique IDs.",
      color: "from-warning to-warning/70",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Start Learning in{" "}
            <span className="text-gradient bg-gradient-hero">4 Simple Steps</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our streamlined process makes it easy to get started with online
            learning and assessment.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-1/2 -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-primary via-accent to-success" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Step Card */}
                <div className="text-center">
                  {/* Icon Container */}
                  <div className="relative inline-block mb-6">
                    <div
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <step.icon className="w-10 h-10 text-primary-foreground" />
                    </div>
                    {/* Step Number */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-card shadow-md flex items-center justify-center">
                      <span className="text-sm font-bold text-foreground">
                        {step.step}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow - Mobile/Tablet */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <div className="w-0.5 h-8 bg-gradient-to-b from-border to-transparent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

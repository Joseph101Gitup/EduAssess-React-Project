import {
  BookOpen,
  FileText,
  ClipboardCheck,
  BarChart3,
  Award,
  Users,
  Clock,
  Shield,
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Course Management",
      description:
        "Create and organize courses with modules, lessons, and rich multimedia content.",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: FileText,
      title: "Learning Materials",
      description:
        "Upload PDFs, videos, documents, and interactive content for comprehensive learning.",
      color: "bg-accent/10 text-accent",
    },
    {
      icon: ClipboardCheck,
      title: "MCQ Assessments",
      description:
        "Design timed quizzes with multiple choice questions and instant auto-evaluation.",
      color: "bg-success/10 text-success",
    },
    {
      icon: BarChart3,
      title: "Progress Analytics",
      description:
        "Track student performance with detailed reports and actionable insights.",
      color: "bg-warning/10 text-warning",
    },
    {
      icon: Award,
      title: "Certificates",
      description:
        "Auto-generate PDF certificates with unique IDs upon course completion.",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: Users,
      title: "Role-Based Access",
      description:
        "Separate dashboards for students, teachers, and administrators.",
      color: "bg-accent/10 text-accent",
    },
    {
      icon: Clock,
      title: "Timed Quizzes",
      description:
        "Set time limits for assessments to simulate real exam conditions.",
      color: "bg-success/10 text-success",
    },
    {
      icon: Shield,
      title: "Secure Platform",
      description:
        "Encrypted data, secure file uploads, and role-based permissions.",
      color: "bg-warning/10 text-warning",
    },
  ];

  return (
    <section id="features" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-subtle" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need for{" "}
            <span className="text-gradient bg-gradient-hero">
              Modern Education
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive suite of tools designed to make online learning
            effective, engaging, and measurable.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

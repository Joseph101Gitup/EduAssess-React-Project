import { Button } from "@/components/ui/button";
import { Clock, Users, Star, ArrowRight } from "lucide-react";

const CoursesPreview = () => {
  const courses = [
    {
      title: "Complete Web Development",
      category: "Programming",
      instructor: "Dr. Sarah Johnson",
      duration: "48 hours",
      students: 12500,
      rating: 4.9,
      modules: 15,
      image: "from-primary to-primary/60",
    },
    {
      title: "Data Science Fundamentals",
      category: "Data Science",
      instructor: "Prof. Michael Chen",
      duration: "36 hours",
      students: 8900,
      rating: 4.8,
      modules: 12,
      image: "from-accent to-accent/60",
    },
    {
      title: "Digital Marketing Mastery",
      category: "Marketing",
      instructor: "Emma Williams",
      duration: "24 hours",
      students: 6700,
      rating: 4.7,
      modules: 10,
      image: "from-success to-success/60",
    },
  ];

  return (
    <section id="courses" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Popular Courses
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Explore Top{" "}
              <span className="text-gradient bg-gradient-hero">Courses</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              Join thousands of learners in our most popular courses taught by
              industry experts.
            </p>
          </div>
          <Button variant="outline" className="mt-6 md:mt-0">
            View All Courses
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2"
            >
              {/* Course Image Placeholder */}
              <div
                className={`h-48 bg-gradient-to-br ${course.image} relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-foreground/10" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-card/90 backdrop-blur-sm rounded-full text-sm font-medium text-foreground">
                    {course.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="px-3 py-1 bg-card/90 backdrop-blur-sm rounded-full text-sm font-medium text-foreground">
                    {course.modules} Modules
                  </span>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {course.title}
                </h3>
                <p className="text-muted-foreground mb-4">{course.instructor}</p>

                {/* Course Meta */}
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {course.students.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-1 text-warning">
                    <Star className="w-4 h-4 fill-current" />
                    {course.rating}
                  </div>
                </div>

                {/* Action */}
                <Button variant="secondary" className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  Enroll Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesPreview;

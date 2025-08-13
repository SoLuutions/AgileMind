import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Check } from "lucide-react";

export default function Hero() {
  const scrollToCourses = () => {
    const element = document.getElementById("courses");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Master Lean Agile & 
              <span className="text-accent"> Business Excellence</span>
            </h1>
            <p className="text-xl mb-8 text-blue-100 leading-relaxed">
              Transform your career with expert-led courses in Lean methodologies, Agile practices, and strategic business management. Learn from industry professionals and apply knowledge immediately.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToCourses}
                className="bg-accent hover:bg-amber-500 text-white px-8 py-3 font-semibold"
              >
                <Play className="mr-2 h-4 w-4" />
                Explore Courses
              </Button>
              <Button 
                variant="outline"
                onClick={scrollToAbout}
                className="border-white text-white hover:bg-white hover:text-primary px-8 py-3 font-semibold"
              >
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Professional team collaboration" 
              className="rounded-xl shadow-2xl w-full"
            />
            <div className="absolute -bottom-4 -left-4 bg-white rounded-lg p-4 shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="text-green-600 h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">500+ Students</p>
                  <p className="text-sm text-gray-600">Successfully Certified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

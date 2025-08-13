import { Award, TrendingUp, GraduationCap } from "lucide-react";

export default function InstructorProfile() {
  const achievements = [
    {
      icon: Award,
      title: "Certified Agile Coach",
      subtitle: "ICAgile & Scrum Alliance Certified",
      color: "bg-primary"
    },
    {
      icon: TrendingUp,
      title: "Lean Six Sigma Master Black Belt",
      subtitle: "Process Optimization Expert",
      color: "bg-green-600"
    },
    {
      icon: GraduationCap,
      title: "MBA in Strategic Management",
      subtitle: "Business Strategy & Leadership",
      color: "bg-purple-600"
    }
  ];

  const stats = [
    { value: "2,500+", label: "Students Trained" },
    { value: "50+", label: "Companies Helped" },
    { value: "15+", label: "Years Experience" }
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">Meet Your Instructor</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              With over 15 years of experience in lean agile transformation and business strategy, 
              I've helped hundreds of organizations optimize their processes and achieve operational excellence.
            </p>
            
            <div className="space-y-4 mb-8">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <div key={index} className="flex items-center">
                    <div className={`w-12 h-12 ${achievement.color} rounded-lg flex items-center justify-center mr-4`}>
                      <IconComponent className="text-white h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-900">{achievement.title}</h4>
                      <p className="text-sm text-gray-600">{achievement.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-6 text-center">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=700" 
              alt="Professional instructor" 
              className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
            />
            
            <div className="absolute -bottom-6 -right-6 bg-white rounded-lg p-4 shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <p className="text-sm font-semibold">4.9/5 Rating</p>
                  <p className="text-xs text-gray-600">from 1,200+ reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

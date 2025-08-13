import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { TrendingUp, RotateCcw, Target, Users } from "lucide-react";
import type { CourseCategory } from "@shared/schema";

const iconMap = {
  "fas fa-chart-line": TrendingUp,
  "fas fa-sync-alt": RotateCcw,
  "fas fa-chess": Target,
  "fas fa-users": Users,
};

const colorMap = {
  blue: "from-blue-50 to-blue-100 border-blue-200 text-blue-600",
  green: "from-green-50 to-green-100 border-green-200 text-green-600",
  purple: "from-purple-50 to-purple-100 border-purple-200 text-purple-600",
  amber: "from-amber-50 to-amber-100 border-amber-200 text-amber-600",
};

export default function CourseCategories() {
  const { data: categories = [], isLoading } = useQuery<CourseCategory[]>({
    queryKey: ["/api/categories"],
  });

  const handleCategoryClick = (categoryName: string) => {
    window.location.href = `/courses?category=${encodeURIComponent(categoryName)}`;
  };

  if (isLoading) {
    return (
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="h-8 w-64 bg-gray-200 rounded mx-auto mb-4 animate-pulse"></div>
            <div className="h-4 w-96 bg-gray-200 rounded mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array(4).fill(0).map((_, i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="w-12 h-12 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-5 w-32 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 w-40 bg-gray-200 rounded mb-1"></div>
                <div className="h-3 w-20 bg-gray-200 rounded"></div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-4">Course Categories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our comprehensive curriculum designed for modern business professionals
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const IconComponent = iconMap[category.icon as keyof typeof iconMap] || TrendingUp;
            const colorClasses = colorMap[category.color as keyof typeof colorMap] || colorMap.blue;
            
            return (
              <Card
                key={category.id}
                className={`bg-gradient-to-br ${colorClasses} p-6 hover:shadow-lg transition-all duration-200 cursor-pointer border`}
                onClick={() => handleCategoryClick(category.name)}
              >
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <IconComponent className="text-white h-6 w-6" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{category.description}</p>
                <span className={`text-xs font-medium ${category.color === 'blue' ? 'text-primary' : category.color === 'green' ? 'text-green-600' : category.color === 'purple' ? 'text-purple-600' : 'text-accent'}`}>
                  {category.courseCount} courses
                </span>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

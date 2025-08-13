import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRoute } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Clock, Users, Star, Award, ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertEnrollmentSchema } from "@shared/schema";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import type { Course } from "@shared/schema";

const enrollmentFormSchema = insertEnrollmentSchema.extend({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
});

type EnrollmentFormData = z.infer<typeof enrollmentFormSchema>;

export default function CourseDetail() {
  const [, params] = useRoute("/courses/:id");
  const courseId = params?.id;
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: course, isLoading } = useQuery<Course>({
    queryKey: ["/api/courses", courseId],
    enabled: !!courseId,
  });

  const form = useForm<EnrollmentFormData>({
    resolver: zodResolver(enrollmentFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      courseId: courseId || "",
    },
  });

  const enrollmentMutation = useMutation({
    mutationFn: async (data: EnrollmentFormData) => {
      return apiRequest("POST", "/api/enrollments", data);
    },
    onSuccess: () => {
      toast({
        title: "Enrollment Successful!",
        description: "We'll contact you soon with course details and payment information.",
      });
      setIsEnrollmentOpen(false);
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/courses"] });
    },
    onError: () => {
      toast({
        title: "Enrollment Failed",
        description: "Please try again or contact support if the problem persists.",
        variant: "destructive",
      });
    },
  });

  const handleEnrollClick = () => {
    if (courseId) {
      form.setValue("courseId", courseId);
      setIsEnrollmentOpen(true);
    }
  };

  const onSubmit = (data: EnrollmentFormData) => {
    enrollmentMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-6 w-24 bg-gray-200 rounded mb-4"></div>
            <div className="h-10 w-96 bg-gray-200 rounded mb-4"></div>
            <div className="h-64 w-full bg-gray-200 rounded mb-6"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="h-6 w-32 bg-gray-200 rounded mb-4"></div>
                <div className="space-y-2 mb-6">
                  <div className="h-4 w-full bg-gray-200 rounded"></div>
                  <div className="h-4 w-full bg-gray-200 rounded"></div>
                  <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                </div>
              </div>
              <div>
                <div className="h-64 w-full bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h1>
            <p className="text-gray-600 mb-6">The course you're looking for doesn't exist.</p>
            <Link href="/courses">
              <Button>Browse All Courses</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Link href="/courses" className="inline-flex items-center text-primary hover:text-primary-dark mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </Link>

        {/* Course Header */}
        <div className="mb-8">
          <Badge variant="secondary" className="bg-blue-100 text-primary mb-4">
            {course.category}
          </Badge>
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">{course.title}</h1>
          <div className="flex items-center space-x-6 text-gray-600">
            <div className="flex items-center">
              <Star className="h-5 w-5 text-amber-500 fill-current mr-1" />
              <span className="font-medium">{course.rating}</span>
            </div>
            <div className="flex items-center">
              <Users className="h-5 w-5 mr-1" />
              <span>{course.studentCount} students</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-5 w-5 mr-1" />
              <span>{course.duration}</span>
            </div>
          </div>
        </div>

        {/* Course Image */}
        <img 
          src={course.imageUrl} 
          alt={course.title} 
          className="w-full h-64 object-cover rounded-xl mb-8"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Course Content */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">Course Description</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {course.description}
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mb-4">What You'll Learn</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start">
                <Award className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-1">Industry Best Practices</h4>
                  <p className="text-gray-600 text-sm">Learn proven methodologies used by leading organizations</p>
                </div>
              </div>
              <div className="flex items-start">
                <Award className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-1">Practical Implementation</h4>
                  <p className="text-gray-600 text-sm">Apply concepts immediately in your work environment</p>
                </div>
              </div>
              <div className="flex items-start">
                <Award className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-1">Expert Guidance</h4>
                  <p className="text-gray-600 text-sm">Learn from experienced practitioners with real-world expertise</p>
                </div>
              </div>
              <div className="flex items-start">
                <Award className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-1">Certification Ready</h4>
                  <p className="text-gray-600 text-sm">Prepare for industry-recognized certification exams</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enrollment Card */}
          <div>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-neutral-900 mb-2">
                    ${course.price}
                  </div>
                  <p className="text-gray-600">One-time payment</p>
                </div>

                <Button 
                  onClick={handleEnrollClick}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-3 font-semibold mb-4"
                  size="lg"
                >
                  Enroll Now
                </Button>

                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Students:</span>
                    <span className="font-medium">{course.studentCount} enrolled</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Category:</span>
                    <span className="font-medium">{course.category}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Rating:</span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-amber-500 fill-current mr-1" />
                      <span className="font-medium">{course.rating}/5</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <h4 className="font-semibold text-neutral-900 mb-2">Course Includes:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Lifetime access to content</li>
                    <li>• Certificate of completion</li>
                    <li>• Downloadable resources</li>
                    <li>• Community access</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Enrollment Dialog */}
      <Dialog open={isEnrollmentOpen} onOpenChange={setIsEnrollmentOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Enroll in Course</DialogTitle>
          </DialogHeader>
          
          <div className="mb-4 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold">{course.title}</h4>
            <p className="text-sm text-gray-600">${course.price}</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="john.doe@company.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full"
                disabled={enrollmentMutation.isPending}
              >
                {enrollmentMutation.isPending ? "Processing..." : "Submit Enrollment"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}

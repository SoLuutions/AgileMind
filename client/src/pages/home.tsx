import Header from "@/components/header";
import Hero from "@/components/hero";
import CourseCategories from "@/components/course-categories";
import FeaturedCourses from "@/components/featured-courses";
import InstructorProfile from "@/components/instructor-profile";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      <Hero />
      <CourseCategories />
      <FeaturedCourses />
      <InstructorProfile />
      <ContactSection />
      <Footer />
    </div>
  );
}

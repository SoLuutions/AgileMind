import { type Course, type InsertCourse, type CourseCategory, type InsertCourseCategory, type ContactInquiry, type InsertContactInquiry, type Enrollment, type InsertEnrollment } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Course operations
  getAllCourses(): Promise<Course[]>;
  getCourseById(id: string): Promise<Course | undefined>;
  getFeaturedCourses(): Promise<Course[]>;
  getCoursesByCategory(category: string): Promise<Course[]>;
  searchCourses(query: string): Promise<Course[]>;
  createCourse(course: InsertCourse): Promise<Course>;
  
  // Category operations
  getAllCategories(): Promise<CourseCategory[]>;
  getCategoryByName(name: string): Promise<CourseCategory | undefined>;
  
  // Contact operations
  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
  getAllContactInquiries(): Promise<ContactInquiry[]>;
  
  // Enrollment operations
  createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment>;
  getEnrollmentsByCourse(courseId: string): Promise<Enrollment[]>;
}

export class MemStorage implements IStorage {
  private courses: Map<string, Course> = new Map();
  private categories: Map<string, CourseCategory> = new Map();
  private contactInquiries: Map<string, ContactInquiry> = new Map();
  private enrollments: Map<string, Enrollment> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const categories: CourseCategory[] = [
      {
        id: randomUUID(),
        name: "Lean Methodology",
        description: "Streamline processes and eliminate waste",
        icon: "fas fa-chart-line",
        color: "blue",
        courseCount: 8
      },
      {
        id: randomUUID(),
        name: "Agile Practices",
        description: "Master iterative development approaches",
        icon: "fas fa-sync-alt",
        color: "green",
        courseCount: 12
      },
      {
        id: randomUUID(),
        name: "Business Strategy",
        description: "Strategic planning and execution",
        icon: "fas fa-chess",
        color: "purple",
        courseCount: 6
      },
      {
        id: randomUUID(),
        name: "Leadership",
        description: "Build and lead high-performing teams",
        icon: "fas fa-users",
        color: "amber",
        courseCount: 5
      }
    ];

    categories.forEach(category => {
      this.categories.set(category.id, category);
    });

    // Seed courses
    const courses: Course[] = [
      {
        id: randomUUID(),
        title: "Certified Scrum Master (CSM) Fundamentals",
        description: "Master the fundamentals of Scrum methodology and become a certified Scrum Master. Learn to facilitate effective team collaboration and deliver value consistently.",
        category: "Agile Practices",
        price: "149.00",
        duration: "8 hours",
        studentCount: 1240,
        rating: "4.8",
        imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        featured: true,
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        title: "Lean Six Sigma Green Belt Certification",
        description: "Develop expertise in process improvement using Lean Six Sigma methodologies. Learn to identify waste, optimize workflows, and drive operational excellence.",
        category: "Lean Methodology",
        price: "199.00",
        duration: "12 hours",
        studentCount: 890,
        rating: "4.9",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        featured: true,
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        title: "Strategic Business Analysis & Planning",
        description: "Master strategic thinking and business analysis techniques. Learn to develop comprehensive business strategies and execute them effectively in competitive markets.",
        category: "Business Strategy",
        price: "179.00",
        duration: "10 hours",
        studentCount: 650,
        rating: "4.7",
        imageUrl: "https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        featured: true,
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        title: "Agile Project Management",
        description: "Learn to manage projects using agile methodologies. Understand sprint planning, backlog management, and team coordination.",
        category: "Agile Practices",
        price: "129.00",
        duration: "6 hours",
        studentCount: 980,
        rating: "4.6",
        imageUrl: "https://images.unsplash.com/photo-1553028826-f4804a6dfd3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        featured: false,
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        title: "Leadership in Agile Organizations",
        description: "Develop leadership skills for agile environments. Learn servant leadership principles and how to guide self-organizing teams.",
        category: "Leadership",
        price: "159.00",
        duration: "8 hours",
        studentCount: 520,
        rating: "4.8",
        imageUrl: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        featured: false,
        createdAt: new Date()
      }
    ];

    courses.forEach(course => {
      this.courses.set(course.id, course);
    });
  }

  async getAllCourses(): Promise<Course[]> {
    return Array.from(this.courses.values());
  }

  async getCourseById(id: string): Promise<Course | undefined> {
    return this.courses.get(id);
  }

  async getFeaturedCourses(): Promise<Course[]> {
    return Array.from(this.courses.values()).filter(course => course.featured);
  }

  async getCoursesByCategory(category: string): Promise<Course[]> {
    return Array.from(this.courses.values()).filter(course => course.category === category);
  }

  async searchCourses(query: string): Promise<Course[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.courses.values()).filter(course =>
      course.title.toLowerCase().includes(searchTerm) ||
      course.description.toLowerCase().includes(searchTerm) ||
      course.category.toLowerCase().includes(searchTerm)
    );
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const id = randomUUID();
    const course: Course = {
      ...insertCourse,
      id,
      createdAt: new Date()
    };
    this.courses.set(id, course);
    return course;
  }

  async getAllCategories(): Promise<CourseCategory[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryByName(name: string): Promise<CourseCategory | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.name === name);
  }

  async createContactInquiry(insertInquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const id = randomUUID();
    const inquiry: ContactInquiry = {
      ...insertInquiry,
      id,
      createdAt: new Date()
    };
    this.contactInquiries.set(id, inquiry);
    return inquiry;
  }

  async getAllContactInquiries(): Promise<ContactInquiry[]> {
    return Array.from(this.contactInquiries.values());
  }

  async createEnrollment(insertEnrollment: InsertEnrollment): Promise<Enrollment> {
    const id = randomUUID();
    const enrollment: Enrollment = {
      ...insertEnrollment,
      id,
      createdAt: new Date()
    };
    this.enrollments.set(id, enrollment);
    return enrollment;
  }

  async getEnrollmentsByCourse(courseId: string): Promise<Enrollment[]> {
    return Array.from(this.enrollments.values()).filter(enrollment => enrollment.courseId === courseId);
  }
}

export const storage = new MemStorage();

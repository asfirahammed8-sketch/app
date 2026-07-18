export type CourseCategory = 'Graphic Design' | 'Web Development' | 'Digital Marketing';

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  label: string;
  image: string;
  rating: number;
  reviewCount: string;
  duration: string;
  originalPrice: number;
  price: number;
  description: string;
  features: string[];
  syllabus: string[];
}

export interface Enrollment {
  courseId: string;
  enrolledAt: string;
  progress: number;
  status: 'active' | 'completed';
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

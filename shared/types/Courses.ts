export interface Course {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  image?: string;
  icon?: string;
  price: number;
  durationHours?: number;
  level: CourseLevel;
  status: CourseStatus;
  category: CourseCategory;
}

export interface TrainingSession {
  id: number;
  course: Course;
  type: SessionType;
  maxCapacity: number;
  enrolledCount: number;
  slots?: TrainingSessionSlot[];
}

export interface TrainingSessionSlot {
  id: number;
  trainingSessionId: number;
  startAt: string;
  endAt: string;
}

export interface CourseCategory {
  id: number;
  slug: string;
  name: string;
}

export const CourseLevel = {
  BEGINNER: "beginner",
  INTERMEDIATE: "intermediate",
  ADVANCED: "advanced",
} as const;

export type CourseLevel = (typeof CourseLevel)[keyof typeof CourseLevel];

export const CourseStatus = {
  DRAFT: "draft",
  PUBLISHED: "published",
  ARCHIVED: "archived",
} as const;

export type CourseStatus = (typeof CourseStatus)[keyof typeof CourseStatus];

export const SessionType = {
  IN_PERSON: "in-person",
  ONLINE: "online",
} as const;

export type SessionType = (typeof SessionType)[keyof typeof SessionType];

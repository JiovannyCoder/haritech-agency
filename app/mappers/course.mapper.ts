import { CourseCategoryMapper } from "./courseCategory.mapper";

export const CourseMapper = {
  toDomain(raw: any): Course {
    return {
      id: raw.id,
      slug: raw.slug,
      title: raw.title,
      excerpt: raw.excerpt,
      description: raw.description,
      image: raw.image ?? undefined,
      icon: raw.icon ?? undefined,
      price: raw.price,
      durationHours: raw.duration_hours ?? undefined,
      level: raw.level,
      status: raw.status,
      category: CourseCategoryMapper.toDomain(raw.category),
    };
  },

  toDomainList(rawList: any[]): Course[] {
    return rawList.map((item) => this.toDomain(item));
  },
};

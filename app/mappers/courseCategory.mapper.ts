export const CourseCategoryMapper = {
  toDomain(raw: any): CourseCategory {
    return {
      id: raw.id,
      slug: raw.slug,
      name: raw.name,
    };
  },

  toDomainList(rawList: any[]): CourseCategory[] {
    return rawList.map((item) => this.toDomain(item));
  },
};

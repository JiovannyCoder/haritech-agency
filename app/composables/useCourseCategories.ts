import { useCourseCategoryRepository } from "~/repositories/courseCategory.repository";

export const useCourseCategories = () => {
  const repo = useCourseCategoryRepository();

  const {
    data: categories,
    pending,
    error,
    refresh,
  } = useAsyncData("course-categories", () => repo.getAll());

  const getCategoryBySlug = (slug: string) => {
    return useAsyncData(`course-category-${slug}`, () => repo.getBySlug(slug));
  };

  return {
    categories,
    pending,
    error,
    refresh,
    getCategoryBySlug,
  };
};

import { useCourseRepository } from "~/repositories/course.repository";

export const useCourses = () => {
  const repo = useCourseRepository();

  const {
    data: courses,
    pending,
    error,
    refresh,
  } = useAsyncData("courses-published", () => repo.getAllPublished());

  const getCourseBySlug = (slug: string) => {
    return useAsyncData(`course-${slug}`, () => repo.getBySlug(slug));
  };

  const getCoursesByCategory = (categorySlug: string) => {
    return useAsyncData(`courses-cat-${categorySlug}`, () =>
      repo.getByCategorySlug(categorySlug),
    );
  };

  return {
    courses,
    pending,
    error,
    refresh,
    getCourseBySlug,
    getCoursesByCategory,
  };
};

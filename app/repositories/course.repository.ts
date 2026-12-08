import { CourseMapper } from "~/mappers/course.mapper";
import { CourseStatus } from "~~/shared/types/Courses";

export const useCourseRepository = () => {
  const supabase = useSupabaseClient();

  const baseSelect = `
    *,
    category:course_categories (*)
  `;

  const getAllPublished = async (): Promise<Course[]> => {
    const { data, error } = await supabase
      .from("courses")
      .select(baseSelect)
      .eq("status", CourseStatus.PUBLISHED)
      .order("id", { ascending: true });

    if (error) throw error;
    return CourseMapper.toDomainList(data ?? []);
  };

  const getBySlug = async (slug: string): Promise<Course | null> => {
    const { data, error } = await supabase
      .from("courses")
      .select(baseSelect)
      .eq("slug", slug)
      .eq("status", CourseStatus.PUBLISHED)
      .maybeSingle();

    if (error) throw error;
    return data ? CourseMapper.toDomain(data) : null;
  };

  const getByCategorySlug = async (categorySlug: string): Promise<Course[]> => {
    const { data, error } = await supabase
      .from("courses")
      .select(
        `
        *,
        category:course_categories!inner (*)
      `,
      )
      .eq("status", CourseStatus.PUBLISHED)
      .eq("category.slug", categorySlug)
      .order("id", { ascending: false });

    if (error) throw error;
    return CourseMapper.toDomainList(data ?? []);
  };

  return {
    getAllPublished,
    getBySlug,
    getByCategorySlug,
  };
};

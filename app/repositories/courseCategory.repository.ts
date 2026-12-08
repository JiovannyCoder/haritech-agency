import { CourseCategoryMapper } from "~/mappers/courseCategory.mapper";

export const useCourseCategoryRepository = () => {
  const supabase = useSupabaseClient();

  const getAll = async (): Promise<CourseCategory[]> => {
    const { data, error } = await supabase
      .from("course_categories")
      .select("*")
      .order("name", { ascending: true });

    if (error) throw error;
    return CourseCategoryMapper.toDomainList(data ?? []);
  };

  const getBySlug = async (slug: string): Promise<CourseCategory | null> => {
    const { data, error } = await supabase
      .from("course_categories")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (error) throw error;
    return data ? CourseCategoryMapper.toDomain(data) : null;
  };

  return {
    getAll,
    getBySlug,
  };
};

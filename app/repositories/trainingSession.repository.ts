import { TrainingSessionMapper } from "~/mappers/trainingSession.mapper";
import { CourseStatus } from "~~/shared/types/Courses";

export const useTrainingSessionRepository = () => {
  const supabase = useSupabaseClient();

  const baseSelect = `
    *,
    course:courses!inner (
      *,
      category:course_categories (*)
    ),
    slots:training_session_slots (*)
  `;

  const getAll = async (): Promise<TrainingSession[]> => {
    const { data, error } = await supabase
      .from("training_sessions")
      .select(baseSelect)
      .eq("course.status", CourseStatus.PUBLISHED)
      .order("start_at", {
        referencedTable: "training_session_slots",
        ascending: true,
      });

    if (error) throw error;
    return TrainingSessionMapper.toDomainList(data ?? []);
  };

  const getByCourseSlug = async (
    courseSlug: string,
  ): Promise<TrainingSession[]> => {
    const { data, error } = await supabase
      .from("training_sessions")
      .select(baseSelect)
      .eq("course.slug", courseSlug)
      .eq("course.status", CourseStatus.PUBLISHED)
      .order("start_at", {
        referencedTable: "training_session_slots",
        ascending: true,
      });

    if (error) throw error;
    return TrainingSessionMapper.toDomainList(data ?? []);
  };

  const subscribeToSeatsUpdates = (
    onUpdate: (sessionId: number, newEnrolledCount: number) => void,
  ) => {
    const channel = supabase
      .channel("public:training_sessions")
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "training_sessions" },
        (payload) => {
          onUpdate(payload.new.id, payload.new.enrolled_count);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  return {
    getAll,
    getByCourseSlug,
    subscribeToSeatsUpdates,
  };
};

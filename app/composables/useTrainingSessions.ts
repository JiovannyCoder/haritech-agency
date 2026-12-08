import { useTrainingSessionRepository } from "~/repositories/trainingSession.repository";

export const useTrainingSessions = () => {
  const repo = useTrainingSessionRepository();

  const {
    data: sessions,
    pending,
    error,
    refresh,
  } = useAsyncData("training-sessions", () => repo.getAll());

  const getSessionsByCourseSlug = (courseSlug: string) => {
    return useAsyncData(`sessions-course-${courseSlug}`, () =>
      repo.getByCourseSlug(courseSlug),
    );
  };

  let unsubscribe: (() => void) | null = null;

  onMounted(() => {
    unsubscribe = repo.subscribeToSeatsUpdates(
      (sessionId, newEnrolledCount) => {
        if (!sessions.value) return;
        const target = sessions.value.find((s) => s.id === sessionId);
        if (target) {
          target.enrolledCount = newEnrolledCount;
        }
      },
    );
  });

  onUnmounted(() => {
    if (unsubscribe) unsubscribe();
  });

  return {
    sessions,
    pending,
    error,
    refresh,
    getSessionsByCourseSlug,
  };
};

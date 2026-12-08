import { CourseMapper } from "./course.mapper";

export const TrainingSessionMapper = {
  toSlotDomain(raw: any): TrainingSessionSlot {
    return {
      id: raw.id,
      trainingSessionId: raw.training_session_id,
      startAt: raw.start_at,
      endAt: raw.end_at,
    };
  },

  toDomain(raw: any): TrainingSession {
    return {
      id: raw.id,
      type: raw.type,
      maxCapacity: raw.max_capacity,
      enrolledCount: raw.enrolled_count,
      course: CourseMapper.toDomain(raw.course),
      slots: raw.slots ? raw.slots.map((s: any) => this.toSlotDomain(s)) : [],
    };
  },

  toDomainList(rawList: any[]): TrainingSession[] {
    return rawList.map((item) => this.toDomain(item));
  },
};

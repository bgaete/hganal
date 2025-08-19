import { ScheduleEventsRepository } from '../repositories/ScheduleEventsRepository';
import { ScheduleEventEntity } from '../../domain/entities/ScheduleEventEntity';
import { ScheduleEventsUseCase } from '../../application/ScheduleEventsUseCase';

export default class ProcedureController {
    static async getScheduleEvents(
        surgeon_id: number,
        date: string
    ): Promise<ScheduleEventEntity> {
        return new ScheduleEventsUseCase(
            new ScheduleEventsRepository()
        ).getScheduleEvents(surgeon_id, date);
    }
}

import { SurgeonTeamEntity } from '../entities/SurgeonTeamEntity';
import { ScheduleEventEntity } from '../entities/ScheduleEventEntity';

export interface ScheduleEventsInterface {
    getScheduleEvents(
        surgeon_id: number,
        date: string
    ): Promise<ScheduleEventEntity>;
}

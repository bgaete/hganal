import { GeneralFetch } from '../../../shared/infrastructure/fetch/GeneralFetch';
import { UnauthorizedException } from '../../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../../shared/infrastructure/exceptions/ForbiddenException';
import { ErrorException } from '../../../shared/domain/entities/ErrorException';
import { NotFoundException } from '../../../shared/infrastructure/exceptions/NotFoundException';
import { ServicePavilionReservation } from '../../../../services/Service';
import { FieldsValidationException } from '../../../shared/infrastructure/exceptions/FieldsValidationException';
import { ScheduleEventsInterface } from '../../domain/interfaces/ScheduleEventsInterface';
import { ScheduleEventEntity } from '../../domain/entities/ScheduleEventEntity';
import { EventAvailableBlockEntity } from '../../domain/entities/EventAvailableBlockEntity';
import { EventLockedEntity } from '../../domain/entities/EventLockedEntity';

export class ScheduleEventsRepository implements ScheduleEventsInterface {
    async getScheduleEvents(
        surgeon_id: number,
        date: string
    ): Promise<ScheduleEventEntity> {
        const options = {
            url:
                ServicePavilionReservation.PAVILION_SCHEDULES_WEEKLY +
                '/?surgeon_id=' +
                surgeon_id +
                '&date=' +
                date,
            method: 'get',
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const fetch = new GeneralFetch(options);
        const response = await fetch.doFetch();
        const json = await response.json();

        if (response.status == 200) {
            const pavilion_ranges = json.data?.pavilion_ranges;
            const pavilion_locked_slots = json.data?.pavilion_locked_slots;

            if (json.status == 'fields_validation') {
                throw new FieldsValidationException(
                    json.message ?? 'Fields Validation',
                    json.data
                );
            }
            const schedule_event_entity = new ScheduleEventEntity(
                null,
                pavilion_locked_slots as EventLockedEntity[],
                pavilion_ranges as EventAvailableBlockEntity[]
            );

            if (!schedule_event_entity) {
                throw new NotFoundException(json.message ?? 'Not found');
            }

            return Promise.resolve(schedule_event_entity);
        } else if (response.status == 401) {
            throw new UnauthorizedException(json.message ?? 'Unauthorized');
        } else if (response.status == 403) {
            throw new ForbiddenException(json.message ?? 'Forbidden');
        } else {
            throw new ErrorException(json.message ?? 'Error');
        }
    }
}

import { UnauthorizedException } from '../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../shared/infrastructure/exceptions/ForbiddenException';
import { NotFoundException } from '../../shared/infrastructure/exceptions/NotFoundException';
import { ErrorException } from '../../shared/domain/entities/ErrorException';
import { FieldsValidationException } from '../../shared/infrastructure/exceptions/FieldsValidationException';
import { SurgeonTeamRepository } from '../infrastructure/repositories/SurgeonTeamRepository';
import { ScheduleEventsRepository } from '../infrastructure/repositories/ScheduleEventsRepository';

export class ScheduleEventsUseCase {
    private scheduleEventsRepository;

    constructor(scheduleEventsRepository: ScheduleEventsRepository) {
        this.scheduleEventsRepository = scheduleEventsRepository;
    }

    async getScheduleEvents(surgeon_id: number, date: string) {
        try {
            return await this.scheduleEventsRepository.getScheduleEvents(
                surgeon_id,
                date
            );
        } catch (exception) {
            switch (exception) {
                case exception instanceof FieldsValidationException:
                case exception instanceof UnauthorizedException:
                case exception instanceof ForbiddenException:
                case exception instanceof NotFoundException:
                case exception instanceof ErrorException:
                    return exception;
                default:
                    return exception;
            }
        }
    }
}

import { UnauthorizedException } from '../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../shared/infrastructure/exceptions/ForbiddenException';
import { NotFoundException } from '../../shared/infrastructure/exceptions/NotFoundException';
import { ErrorException } from '../../shared/domain/entities/ErrorException';
import { FieldsValidationException } from '../../shared/infrastructure/exceptions/FieldsValidationException';
import { RoomRequestRepository } from '../infrastructure/repositories/RoomRequestRepository';

export class RoomUseCase {
    private repository;

    constructor(roomRequestRepository: RoomRequestRepository) {
        this.repository = roomRequestRepository;
    }

    async getRooms() {
        try {
            return await this.repository.getRooms();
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

import { UnauthorizedException } from '../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../shared/infrastructure/exceptions/ForbiddenException';
import { NotFoundException } from '../../shared/infrastructure/exceptions/NotFoundException';
import { ErrorException } from '../../shared/domain/entities/ErrorException';
import { FieldsValidationException } from '../../shared/infrastructure/exceptions/FieldsValidationException';
import { SurgeonTeamRepository } from '../infrastructure/repositories/SurgeonTeamRepository';

export class SurgeonTeamUseCase {
    private surgeonTeamRepository;

    constructor(surgeonTeamRepository: SurgeonTeamRepository) {
        this.surgeonTeamRepository = surgeonTeamRepository;
    }

    async getSurgeonTeam(id: number) {
        try {
            return await this.surgeonTeamRepository.getSurgeonTeam(id);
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

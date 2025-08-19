import { UnauthorizedException } from '../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../shared/infrastructure/exceptions/ForbiddenException';
import { NotFoundException } from '../../shared/infrastructure/exceptions/NotFoundException';
import { ErrorException } from '../../shared/domain/entities/ErrorException';
import { FieldsValidationException } from '../../shared/infrastructure/exceptions/FieldsValidationException';
import { ProcedureRepository } from '../infrastructure/repositories/ProcedureRepository';

export class ProcedureCategoryUseCase {
    private procedureRepository;

    constructor(procedureRepository: ProcedureRepository) {
        this.procedureRepository = procedureRepository;
    }

    async getProcedurePavilion() {
        try {
            return await this.procedureRepository.getProcedurePavilion();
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

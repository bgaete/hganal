import { UnauthorizedException } from '../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../shared/infrastructure/exceptions/ForbiddenException';
import { NotFoundException } from '../../shared/infrastructure/exceptions/NotFoundException';
import { ErrorException } from '../../shared/domain/entities/ErrorException';
import { FieldsValidationException } from '../../shared/infrastructure/exceptions/FieldsValidationException';
import { TotalsPriceRepository } from '../infrastructure/repositories/TotalsPriceRepository';

export class TotalPriceUseCase {
    private totalsPriceRepository;

    constructor(totalsPriceRepository: TotalsPriceRepository) {
        this.totalsPriceRepository = totalsPriceRepository;
    }

    async getTotalPrice(procedures) {
        try {
            return await this.totalsPriceRepository.getTotalPrice(procedures);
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

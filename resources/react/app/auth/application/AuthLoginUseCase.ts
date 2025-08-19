import { AuthRepository } from '../infrastructure/repositories/AuthRepository';
import { UnauthorizedException } from '../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../shared/infrastructure/exceptions/ForbiddenException';
import { NotFoundException } from '../../shared/infrastructure/exceptions/NotFoundException';
import { ErrorException } from '../../shared/domain/entities/ErrorException';
import { UserType } from '../../shared/domain/enums/UserType';
import { AuthEntity } from '../domain/entities/AuthEntity';
import { FieldsValidationException } from '../../shared/infrastructure/exceptions/FieldsValidationException';

export class AuthLoginUseCase {
    private authRepository;

    constructor(authRepository: AuthRepository) {
        this.authRepository = authRepository;
    }

    async login(email: string, password: string) {
        try {
            return await this.authRepository.login(email, password);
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

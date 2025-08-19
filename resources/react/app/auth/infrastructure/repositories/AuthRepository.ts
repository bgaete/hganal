import { AuthInterface } from '../../domain/interfaces/AuthInterface';
import { AuthEntity } from '../../domain/entities/AuthEntity';
import { GeneralFetch } from '../../../shared/infrastructure/fetch/GeneralFetch';
import { UnauthorizedException } from '../../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../../shared/infrastructure/exceptions/ForbiddenException';
import { ErrorException } from '../../../shared/domain/entities/ErrorException';
import { NotFoundException } from '../../../shared/infrastructure/exceptions/NotFoundException';
import { ServiceAuth } from '../../../../services/Service';
import { FieldsValidationException } from '../../../shared/infrastructure/exceptions/FieldsValidationException';

export class AuthRepository implements AuthInterface {
    async login(email: string, password: string): Promise<AuthEntity> {
        const options = {
            url: ServiceAuth.LOGIN,
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                password: password,
            }),
        };

        const fetch = new GeneralFetch(options);
        const response = await fetch.doFetch();
        const json = await response.json();

        if (response.status == 200) {
            const _auth = json.data?.auth;

            if (json.status == 'fields_validation') {
                throw new FieldsValidationException(
                    json.message ?? 'Fields Validation',
                    json.data
                );
            }

            const auth = new AuthEntity(
                _auth.id,
                _auth.firstName,
                _auth.lastName,
                _auth.email,
                null,
                _auth.token,
                _auth.userType,
                _auth.roles,
                _auth.permissions,
                _auth.isBlock,
                null,
                _auth.is_staff_anesthetist
            );

            if (!auth) {
                throw new NotFoundException(json.message ?? 'Not found');
            }

            return Promise.resolve(auth);
        } else if (response.status == 401) {
            throw new UnauthorizedException(json.message ?? 'Unauthorized');
        } else if (response.status == 403) {
            throw new ForbiddenException(json.message ?? 'Forbidden');
        } else {
            throw new ErrorException(json.message ?? 'Error');
        }
    }
}

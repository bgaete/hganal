import { ErrorException } from '../../domain/entities/ErrorException';
import { ExceptionTypes } from '../../domain/enums/ExceptionTypes';

export class UnauthorizedException extends ErrorException {
    constructor(message: string) {
        super(message);
        this.title = ExceptionTypes.Unauthorized;
    }
}

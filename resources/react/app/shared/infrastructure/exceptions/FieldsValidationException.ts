import { ErrorException } from '../../domain/entities/ErrorException';
import { ExceptionTypes } from '../../domain/enums/ExceptionTypes';

export class FieldsValidationException extends ErrorException {
    constructor(message: string, errors: object) {
        super(message);
        this.title = ExceptionTypes.FieldsValidation;
        this.data = errors;
    }
}

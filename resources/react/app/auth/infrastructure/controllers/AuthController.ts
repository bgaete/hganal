import { AuthRepository } from '../repositories/AuthRepository';
import { AuthLoginUseCase } from '../../application/AuthLoginUseCase';

export default class AuthController {
    static async login(email, password): Promise<AuthLoginUseCase> {
        return new AuthLoginUseCase(new AuthRepository()).login(
            email,
            password
        );
    }
}

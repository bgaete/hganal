import { AuthRepository } from '../infrastructure/repositories/AuthRepository';

export class AuthLogoutUseCase {
    private authRepository;

    constructor(authRepository: AuthRepository) {
        this.authRepository = authRepository;
    }

    logout(): any {
        return this.authRepository.logout();
    }
}

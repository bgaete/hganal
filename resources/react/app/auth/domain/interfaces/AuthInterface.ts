import { AuthEntity } from '../entities/AuthEntity';

export interface AuthInterface {
    login(email: string, password: string): Promise<AuthEntity>;
}

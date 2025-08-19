import { ProcedurePavilionEntity } from '../entities/ProcedurePavilionEntity';

export interface ProcedureInterface {
    getProcedurePavilion(): Promise<ProcedurePavilionEntity>;
}

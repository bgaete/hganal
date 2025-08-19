import { ProcedurePavilionEntity } from '../../domain/entities/ProcedurePavilionEntity';
import { ProcedureRepository } from '../repositories/ProcedureRepository';
import { ProcedureCategoryUseCase } from '../../application/ProcedureCategoryUseCase';
import { TotalsPriceRepository } from '../repositories/TotalsPriceRepository';
import { TotalsEntity } from '../../domain/entities/TotalsEntity';
import { TotalPriceUseCase } from '../../application/TotalPriceUseCase';

export default class ProcedureController {
    static async getProcedurePavilion(): Promise<ProcedurePavilionEntity> {
        return new ProcedureCategoryUseCase(
            new ProcedureRepository()
        ).getProcedurePavilion();
    }

    static async getTotalPrice(data): Promise<TotalsEntity> {
        return new TotalPriceUseCase(new TotalsPriceRepository()).getTotalPrice(
            data
        );
    }

    getTotalPrice;
}

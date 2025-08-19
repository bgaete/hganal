import { ProcedureInterface } from '../../domain/interfaces/ProcedureInterface';
import { GeneralFetch } from '../../../shared/infrastructure/fetch/GeneralFetch';
import { UnauthorizedException } from '../../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../../shared/infrastructure/exceptions/ForbiddenException';
import { ErrorException } from '../../../shared/domain/entities/ErrorException';
import { NotFoundException } from '../../../shared/infrastructure/exceptions/NotFoundException';
import { ServicePavilionReservation } from '../../../../services/Service';
import { FieldsValidationException } from '../../../shared/infrastructure/exceptions/FieldsValidationException';
import { ProcedurePavilionEntity } from '../../domain/entities/ProcedurePavilionEntity';
import { ProcedureEntity } from '../../domain/entities/ProcedureEntity';
import { ProcedureCategoryEntity } from '../../domain/entities/ProcedureCategoryEntity';
import { PavilionEntity } from '../../domain/entities/PavilionEntity';
import { js } from 'laravel-mix';
import { RoomEntity } from '../../domain/entities/RoomEntity';

export class ProcedureRepository implements ProcedureInterface {
    async getProcedurePavilion(): Promise<ProcedurePavilionEntity> {
        const options = {
            url: ServicePavilionReservation.RESOURCES,
            method: 'get',
            headers: {
                'Content-Type': 'application/json',
            },
        };
        const fetch = new GeneralFetch(options);
        const response = await fetch.doFetch();
        const json = await response.json();

        if (response.status == 200) {
            const procedures = json.data?.procedures;
            const procedure_categories = json.data?.procedure_categories;
            const pavilions = json.data?.pavilions;
            const rooms = json.data?.rooms;
            if (json.status == 'fields_validation') {
                throw new FieldsValidationException(
                    json.message ?? 'Fields Validation',
                    json.data
                );
            }

            const procedures_categories_entity = new ProcedurePavilionEntity(
                null,
                procedures as ProcedureEntity[],
                procedure_categories as ProcedureCategoryEntity[],
                pavilions as PavilionEntity[],
                rooms as RoomEntity[]
            );
            if (!procedures_categories_entity) {
                throw new NotFoundException(json.message ?? 'Not found');
            }

            return Promise.resolve(procedures_categories_entity);
        } else if (response.status == 401) {
            throw new UnauthorizedException(json.message ?? 'Unauthorized');
        } else if (response.status == 403) {
            throw new ForbiddenException(json.message ?? 'Forbidden');
        } else {
            throw new ErrorException(json.message ?? 'Error');
        }
    }
}

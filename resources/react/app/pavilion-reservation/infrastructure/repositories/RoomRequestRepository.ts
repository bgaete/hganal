import { ProcedureInterface } from '../../domain/interfaces/ProcedureInterface';
import { GeneralFetch } from '../../../shared/infrastructure/fetch/GeneralFetch';
import { UnauthorizedException } from '../../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../../shared/infrastructure/exceptions/ForbiddenException';
import { ErrorException } from '../../../shared/domain/entities/ErrorException';
import { NotFoundException } from '../../../shared/infrastructure/exceptions/NotFoundException';
import { ServicePavilionReservation } from '../../../../services/Service';
import { FieldsValidationException } from '../../../shared/infrastructure/exceptions/FieldsValidationException';
import { RoomEntity } from '../../domain/entities/RoomEntity';

export class RoomRequestRepository {
    async getRooms(): Promise<RoomEntity> {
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
            const rooms = json.data?.rooms;
            if (json.status == 'fields_validation') {
                throw new FieldsValidationException(
                    json.message ?? 'Fields Validation',
                    json.data
                );
            }
            /*const rooms_entity = new RoomEntity(
                null,
                rooms as RoomEntity[],
            );*/
            let _rooms_entity = rooms.map((item: RoomEntity) => {
                return new RoomEntity(
                    item.id,
                    item.code,
                    item.type,
                    item.is_active,
                    item.price
                );
            });
            if (!_rooms_entity) {
                throw new NotFoundException(json.message ?? 'Not found');
            }

            return Promise.resolve(_rooms_entity);
        } else if (response.status == 401) {
            throw new UnauthorizedException(json.message ?? 'Unauthorized');
        } else if (response.status == 403) {
            throw new ForbiddenException(json.message ?? 'Forbidden');
        } else {
            throw new ErrorException(json.message ?? 'Error');
        }
    }
}

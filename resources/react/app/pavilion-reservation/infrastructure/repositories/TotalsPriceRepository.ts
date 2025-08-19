import { GeneralFetch } from '../../../shared/infrastructure/fetch/GeneralFetch';
import { UnauthorizedException } from '../../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../../shared/infrastructure/exceptions/ForbiddenException';
import { ErrorException } from '../../../shared/domain/entities/ErrorException';
import { NotFoundException } from '../../../shared/infrastructure/exceptions/NotFoundException';
import { ServicePavilionReservation } from '../../../../services/Service';
import { FieldsValidationException } from '../../../shared/infrastructure/exceptions/FieldsValidationException';
import { TotalsEntity } from '../../domain/entities/TotalsEntity';

export class TotalsPriceRepository {
    async getTotalPrice(data): Promise<TotalsEntity> {
        const options = {
            url: ServicePavilionReservation.VERIFICATION.TOTALS,
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        };
        const fetch = new GeneralFetch(options);
        const response = await fetch.doFetch();

        const json = await response.json();

        if (response.status == 200) {
            const totals = json.data?.totals;
            if (json.status == 'fields_validation') {
                throw new FieldsValidationException(
                    json.message ?? 'Fields Validation',
                    json.data
                );
            }

            if (!totals) {
                throw new NotFoundException(json.message ?? 'Not found');
            }

            const _totals = new TotalsEntity(
                totals.sub_total,
                totals.total_discount_procedure,
                totals.discount_anesthesia,
                totals.total_extra_time,
                totals.total
            );

            return Promise.resolve(_totals);
        } else if (response.status == 401) {
            throw new UnauthorizedException(json.message ?? 'Unauthorized');
        } else if (response.status == 403) {
            throw new ForbiddenException(json.message ?? 'Forbidden');
        } else {
            throw new ErrorException(json.message ?? 'Error');
        }
    }
}

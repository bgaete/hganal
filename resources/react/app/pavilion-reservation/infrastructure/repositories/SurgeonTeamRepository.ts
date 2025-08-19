import { GeneralFetch } from '../../../shared/infrastructure/fetch/GeneralFetch';
import { UnauthorizedException } from '../../../shared/infrastructure/exceptions/UnauthorizedException';
import { ForbiddenException } from '../../../shared/infrastructure/exceptions/ForbiddenException';
import { ErrorException } from '../../../shared/domain/entities/ErrorException';
import { NotFoundException } from '../../../shared/infrastructure/exceptions/NotFoundException';
import { ServicePavilionReservation } from '../../../../services/Service';
import { FieldsValidationException } from '../../../shared/infrastructure/exceptions/FieldsValidationException';
import { SurgeonTeamEntity } from '../../domain/entities/SurgeonTeamEntity';
import { SurgeonTeamInterface } from '../../domain/interfaces/SurgeonTeamInterface';
import { AuthContext } from '../../../../context/AuthContext';
import { useContext } from 'react';

export class SurgeonTeamRepository implements SurgeonTeamInterface {
    async getSurgeonTeam(id): Promise<SurgeonTeamEntity[]> {
        const options = {
            url:
                ServicePavilionReservation.SURGEON_TEAM_BY_SURGEON_ID +
                '/?surgeon_id=' +
                id,
            method: 'get',
            headers: {
                'Content-Type': 'application/json',
            },
        };
        const fetch = new GeneralFetch(options);
        const response = await fetch.doFetch();

        const json = await response.json();

        if (response.status == 200) {
            const surgeonTeams = json.data?.surgeon_teams;

            if (json.status == 'fields_validation') {
                throw new FieldsValidationException(
                    json.message ?? 'Fields Validation',
                    json.data
                );
            }

            if (!surgeonTeams) {
                throw new NotFoundException(json.message ?? 'Not found');
            }

            let _surgeonTeams = surgeonTeams.map((item: SurgeonTeamEntity) => {
                return new SurgeonTeamEntity(
                    item.id,
                    item.id_number,
                    item.id_number_type,
                    item.first_name,
                    item.last_name,
                    item.address,
                    item.role,
                    item.surgeon_id
                );
            });

            return Promise.resolve(_surgeonTeams);
        } else if (response.status == 401) {
            throw new UnauthorizedException(json.message ?? 'Unauthorized');
        } else if (response.status == 403) {
            throw new ForbiddenException(json.message ?? 'Forbidden');
        } else {
            throw new ErrorException(json.message ?? 'Error');
        }
    }
}

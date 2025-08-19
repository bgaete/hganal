import { SurgeonTeamEntity } from '../../domain/entities/SurgeonTeamEntity';
import { SurgeonTeamUseCase } from '../../application/SurgeonTeamUseCase';
import { SurgeonTeamRepository } from '../repositories/SurgeonTeamRepository';

export default class SurgeonTeamController {
    static async getSurgeonTeam(id: number): Promise<SurgeonTeamEntity[]> {
        return new SurgeonTeamUseCase(
            new SurgeonTeamRepository()
        ).getSurgeonTeam(id);
    }
}

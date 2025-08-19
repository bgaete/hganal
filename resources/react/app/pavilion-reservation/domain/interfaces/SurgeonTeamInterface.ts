import { SurgeonTeamEntity } from '../entities/SurgeonTeamEntity';

export interface SurgeonTeamInterface {
    getSurgeonTeam(id: number): Promise<SurgeonTeamEntity[]>;
}

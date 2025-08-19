import { Entity } from '../../../shared/domain/entities/Entity';

export class SurgeonTeamEntity extends Entity {
    id: number | null;
    id_number: string;
    id_number_type: string;
    first_name: string;
    last_name: string;
    address: string;
    role: string;
    surgeon_id: boolean;

    constructor(
        id: number | null,
        id_number: string,
        id_number_type: string,
        first_name: string,
        last_name: string,
        address: string,
        role: string,
        surgeon_id: boolean
    ) {
        super();
        this.id = id ? id : this.generateId();
        this.id_number = id_number;
        this.id_number_type = id_number_type;
        this.first_name = first_name;
        this.last_name = last_name;
        this.address = address;
        this.role = role;
        this.surgeon_id = surgeon_id;
    }
    fullName() {
        return this.first_name + ' ' + this.last_name;
    }
}

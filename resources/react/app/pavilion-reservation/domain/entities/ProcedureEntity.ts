import { Entity } from '../../../shared/domain/entities/Entity';

export class ProcedureEntity extends Entity {
    code: string;
    is_active: boolean;
    iso: string;
    name: string;
    price_base: number;
    price_anesthetist: number;
    price_individual_room: number;
    price_shared_room: number;
    procedure_category_id: number;
    time_block: string;

    constructor(
        id: number | null,
        code: string,
        iso: string,
        name: string,
        price_base: number,
        price_anesthetist: number,
        price_individual_room: number,
        price_shared_room: number,
        procedure_category_id: number,
        time_block: string
    ) {
        super();
        this.id = id ? (this.id = id) : this.generateId();
        this.code = code;
        this.iso = iso;
        this.name = name;
        this.price_base = price_base;
        this.price_anesthetist = price_anesthetist;
        this.price_individual_room = price_individual_room;
        this.price_shared_room = price_shared_room;
        this.procedure_category_id = procedure_category_id;
        this.time_block = time_block;
    }
}

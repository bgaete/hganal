import { Entity } from '../../../shared/domain/entities/Entity';

export class RoomEntity extends Entity {
    code: string;
    type: string;
    is_active: boolean;
    price: number;

    constructor(
        id: number | null,
        code: string,
        type: string,
        is_active: boolean,
        price: number
    ) {
        super();
        this.id = id ? (this.id = id) : this.generateId();
        this.code = code;
        this.type = type;
        this.is_active = is_active;
        this.price = price;
    }
}

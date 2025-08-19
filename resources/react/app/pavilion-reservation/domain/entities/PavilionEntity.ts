import { Entity } from '../../../shared/domain/entities/Entity';

export class PavilionEntity extends Entity {
    code: string;
    name: string;
    description: string;

    constructor(
        id: number | null,
        code: string,
        name: string,
        description: string
    ) {
        super();
        this.id = id ? (this.id = id) : this.generateId();
        this.code = code;
        this.name = name;
        this.description = description;
    }
}

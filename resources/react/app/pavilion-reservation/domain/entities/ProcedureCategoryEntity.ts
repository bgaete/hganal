import { Entity } from '../../../shared/domain/entities/Entity';

export class ProcedureCategoryEntity extends Entity {
    id: number | null;
    name: string;
    code: string;

    constructor(id: number | null, name: string, code: string) {
        super();
        this.id = id ? id : this.generateId();
        this.name = name;
        this.code = code;
    }
}

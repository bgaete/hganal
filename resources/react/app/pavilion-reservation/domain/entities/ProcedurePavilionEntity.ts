import { Entity } from '../../../shared/domain/entities/Entity';
import { ProcedureEntity } from './ProcedureEntity';
import { ProcedureCategoryEntity } from './ProcedureCategoryEntity';
import { PavilionEntity } from './PavilionEntity';
import { RoomEntity } from '../../domain/entities/RoomEntity';

export class ProcedurePavilionEntity extends Entity {
    procedures: ProcedureEntity[];
    procedure_categories: ProcedureCategoryEntity[];
    pavilions: PavilionEntity[];
    rooms: RoomEntity[];

    constructor(
        id: number | null,
        procedures: ProcedureEntity[],
        procedure_categories: ProcedureCategoryEntity[],
        pavilions: PavilionEntity[],
        rooms: RoomEntity[]
    ) {
        super();
        this.id = id ? id : this.generateId();
        this.procedures = procedures;
        this.procedure_categories = procedure_categories;
        this.pavilions = pavilions;
        this.rooms = rooms;
    }
}

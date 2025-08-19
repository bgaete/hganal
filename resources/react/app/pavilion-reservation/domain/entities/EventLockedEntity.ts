import { Entity } from '../../../shared/domain/entities/Entity';

export class EventLockedEntity extends Entity {
    title: string;
    pavilion_id: number;
    start: string;
    end: string;
    editable: boolean;
    groupId: string;
    display: string;
    textColor: string;
    backgroundColor: string;
    eventOverlap: boolean;

    constructor(
        id: number | null,
        title: string,
        pavilion_id: number,
        start: string,
        end: string,
        editable: boolean,
        groupId: string,
        display: string,
        textColor: string,
        backgroundColor: string,
        eventOverlap: boolean
    ) {
        super();
        this.id = id ? (this.id = id) : this.generateId();
        this.title = title;
        this.pavilion_id = pavilion_id;
        this.start = start;
        this.end = end;
        this.editable = editable;
        this.groupId = groupId;
        this.display = display;
        this.textColor = textColor;
        this.backgroundColor = backgroundColor;
        this.eventOverlap = eventOverlap;
    }
}

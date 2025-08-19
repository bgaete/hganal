import { Entity } from '../../../shared/domain/entities/Entity';

export class EventAvailableBlockEntity extends Entity {
    title: string;
    start: string;
    end: string;
    editable: boolean;
    groupId: string;
    textColor: string;
    backgroundColor: string;
    eventOverlap: boolean;

    constructor(
        id: number | null,
        title: string,
        start: string,
        end: string,
        editable: boolean,
        groupId: string,
        textColor: string,
        backgroundColor: string,
        eventOverlap: boolean
    ) {
        super();
        this.id = id ? (this.id = id) : this.generateId();
        this.title = title;
        this.start = start;
        this.end = end;
        this.editable = editable;
        this.groupId = groupId;
        this.textColor = textColor;
        this.backgroundColor = backgroundColor;
        this.eventOverlap = eventOverlap;
    }
}

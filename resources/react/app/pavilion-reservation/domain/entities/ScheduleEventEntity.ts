import { Entity } from '../../../shared/domain/entities/Entity';
import { EventAvailableBlockEntity } from './EventAvailableBlockEntity';
import { EventLockedEntity } from './EventLockedEntity';

export class ScheduleEventEntity extends Entity {
    event_locked: EventLockedEntity[];
    event_available_block: EventAvailableBlockEntity[];

    constructor(
        id: number | null,
        event_locked: EventLockedEntity[],
        event_available_block: EventAvailableBlockEntity[]
    ) {
        super();
        this.id = id ? id : this.generateId();
        this.event_locked = event_locked;
        this.event_available_block = event_available_block;
    }
}

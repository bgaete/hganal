import { Uid } from '../interfaces/Uid';

export class Entity implements Uid {
    id: number;

    constructor() {
        this.id = this.generateId();
    }

    generateId(): number {
        return (
            new Date().getUTCMilliseconds() + Math.floor(Math.random() * 100)
        );
    }
}

import { Entity } from '../../../shared/domain/entities/Entity';

export class TotalsEntity extends Entity {
    sub_total: number;
    total_discount_procedure: number;
    discount_anesthesia: number;
    total_extra_time: number;
    total: number;

    constructor(
        sub_total: number,
        total_discount_procedure: number,
        discount_anesthesia: number,
        total_extra_time: number,
        total: number
    ) {
        super();
        this.sub_total = sub_total;
        this.total_discount_procedure = total_discount_procedure;
        this.discount_anesthesia = discount_anesthesia;
        this.total_extra_time = total_extra_time;
        this.total = total;
    }
}

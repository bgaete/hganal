import React, { Fragment, useContext, useEffect, useState } from 'react';
import { v4 as uuid } from 'uuid';
import { formatMoney } from '../../../../helpers/globalUtils';
import { PavilionReservationRequestContext } from '../../../../context/Admin/PavilionReservationRequest';

const ResumePrice = () => {
    const {
        selectedStep,
        prices,
        selectedRoom,
        getCalculePrice,
        selectedProcedures,
        selectedSupplies,
        selectedSurgeon,
        selectedOtherInfo,
        getTotalHoursSelectedProcedures,
    } = useContext(PavilionReservationRequestContext);

    useEffect(() => {
        console.log('price', selectedOtherInfo);
        const ids = selectedProcedures.map((procedure) => procedure.id);

        if (selectedStep.tag == 'STEP_OTHER_INFO') {
            console.log('aqui', selectedOtherInfo.time_surgeon);
            getCalculePrice({
                surgeon_id: selectedSurgeon.id,
                procedures_ids: ids,
                selectedSupplies: selectedSupplies,
                require_anesthesia: selectedOtherInfo.require_anesthetist_staff,
                room_type: selectedOtherInfo.room_type,
                day_hospitalized: selectedOtherInfo.hospitalized_days,
                is_biopsia: selectedOtherInfo.is_biopsia,
                clinical_samples_quantity:
                    selectedOtherInfo.clinical_samples_quantity,
                time_procedure: getTotalHoursSelectedProcedures().normalized,
                time_surgeon: selectedOtherInfo.time_surgeon,
            });
        }
    }, [selectedOtherInfo]);

    useEffect(() => {
        const ids = selectedProcedures.map((procedure) => procedure.id);

        if (
            selectedStep.tag == 'STEP_PROCEDURE' ||
            selectedStep.tag == 'STEP_SUPPLY'
        ) {
            getCalculePrice({
                surgeon_id: selectedSurgeon.id,
                procedures_ids: ids,
                selectedSupplies: selectedSupplies,
                require_anesthesia: selectedOtherInfo
                    ? selectedOtherInfo.require_anesthetist_staff
                    : 0,
                room_type: '',
                day_hospitalized: 0,
                clinical_samples_quantity: 0,
                time_procedure: getTotalHoursSelectedProcedures().normalized,
                time_surgeon: '',
            });
        }
    }, [selectedProcedures, selectedSupplies]);
    // @ts-ignore
    return (
        <table className="table table-bordered">
            <tbody>
                {(prices ? prices.procedures : []).map((procedure) => {
                    return (
                        <tr key={uuid()}>
                            <td>
                                <div className="font-12 bold text-muted">
                                    {'Procedimiento'}
                                </div>
                                <div className="font-10 text-muted">
                                    {procedure.name}
                                </div>
                                {selectedOtherInfo ? (
                                    selectedOtherInfo.require_anesthetist_staff ==
                                    1 ? (
                                        <div className="font-12 bold text-muted">
                                            {'Anestesista'}
                                        </div>
                                    ) : null
                                ) : null}
                            </td>
                            <td className="text-end">
                                <div className="text-align-right">
                                    {formatMoney(procedure.subtotal)}
                                </div>
                                {selectedOtherInfo ? (
                                    selectedOtherInfo.require_anesthetist_staff ==
                                    1 ? (
                                        <div>
                                            {formatMoney(
                                                procedure.price_anesthetist
                                            )}
                                        </div>
                                    ) : null
                                ) : null}
                            </td>
                        </tr>
                    );
                })}

                {(prices ? prices.supplies : []).map((supply) => {
                    return (
                        <tr key={uuid()}>
                            <td>
                                <div className="font-12 bold text-muted">
                                    {'Insumo'}
                                </div>
                                <div className="font-10 text-muted">
                                    {supply.code}
                                </div>
                            </td>
                            <td className="text-end">
                                <div className="text-align-right">
                                    {formatMoney(supply.subtotal)}
                                </div>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
            {prices ? (
                <tfoot>
                    <tr className="table-primary">
                        <th>
                            <div
                                className="font-12 regular text-uppercase"
                                style={{ fontWeight: 600 }}
                            >
                                Costos adicionales
                            </div>
                            <div className="font-10 regular text-muted mt-2">
                                {prices.totals.total_overtime_anesthetist !== 0
                                    ? 'Hora extra anestesista'
                                    : null}
                            </div>
                            {prices ? (
                                prices.totals.total_extra_time !== 0 ? (
                                    <div className="font-10 regular text-muted mt-2">
                                        Derecho a pabellón adicional
                                    </div>
                                ) : null
                            ) : null}

                            {selectedOtherInfo && prices ? (
                                selectedOtherInfo.is_hospitalized == 1 &&
                                prices.totals.total_extra_night !== 0 ? (
                                    <div className="font-10 regular text-muted mt-2">
                                        {selectedOtherInfo.is_hospitalized == 1
                                            ? selectedRoom.type === 'INDIVIDUAL'
                                                ? 'Hospitalización con noche (habitación individual)'
                                                : 'Hospitalización con noche (habitación compartida)'
                                            : ''}
                                    </div>
                                ) : null
                            ) : null}

                            {selectedOtherInfo && prices ? (
                                selectedOtherInfo.is_biopsia == 1 &&
                                prices.totals.total_clinical_samples_prices !==
                                    0 ? (
                                    <div className="font-10 regular text-muted mt-2">
                                        Muestras
                                    </div>
                                ) : null
                            ) : null}
                        </th>
                        <th className="text-end">
                            {prices.totals.total_overtime_anesthetist !== 0 ? (
                                <div className="font-10 regular text-muted mt-2">
                                    {formatMoney(
                                        prices.totals.total_overtime_anesthetist
                                    )}
                                </div>
                            ) : null}
                            {prices ? (
                                prices.totals.total_extra_time !== 0 ? (
                                    <div className="font-10 regular text-muted mt-2">
                                        {formatMoney(
                                            prices.totals.total_extra_time
                                        )}
                                    </div>
                                ) : null
                            ) : null}
                            {selectedOtherInfo && prices ? (
                                selectedOtherInfo.is_hospitalized == 1 &&
                                prices.totals.total_extra_night !== 0 ? (
                                    <div className="font-10 regular text-muted mt-2">
                                        {formatMoney(
                                            prices.totals.total_extra_night
                                        )}
                                    </div>
                                ) : null
                            ) : null}
                            {selectedOtherInfo && prices ? (
                                selectedOtherInfo.is_biopsia == 1 &&
                                prices.totals.total_clinical_samples_prices !==
                                    0 ? (
                                    <div className="font-10 regular text-muted mt-2">
                                        {formatMoney(
                                            prices.totals
                                                .total_clinical_samples_prices
                                        )}
                                    </div>
                                ) : null
                            ) : null}
                        </th>
                    </tr>
                    <tr className="table-primary">
                        <th className="font-12 regular text-uppercase">
                            Sub Total
                        </th>
                        <th className="text-end">
                            {formatMoney(prices.totals.sub_total)}
                        </th>
                    </tr>
                    <tr className="table-primary">
                        <th>
                            <div
                                className="font-12 regular text-uppercase"
                                style={{ fontWeight: 600 }}
                            >
                                Descuentos
                            </div>
                            <div className="font-10 regular text-muted">
                                {prices.totals.total_discount_procedure !== 0
                                    ? 'Procedimiento'
                                    : null}
                            </div>
                            <div className="font-10 regular text-muted mt-2">
                                {prices.totals.discount_anesthetist !== 0
                                    ? 'Anestesista'
                                    : null}
                            </div>
                        </th>
                        <th className="text-end">
                            {prices.totals.total_discount_procedure !== 0 ? (
                                <div className="font-10 regular text-muted mt-2">
                                    {formatMoney(
                                        prices.totals.total_discount_procedure
                                    )}
                                </div>
                            ) : null}

                            {prices.totals.discount_anesthetist !== 0 ? (
                                <div className="font-10 regular text-muted mt-2">
                                    {formatMoney(
                                        prices.totals.discount_anesthetist
                                    )}
                                </div>
                            ) : null}
                        </th>
                    </tr>

                    <tr className="table-primary">
                        <th className="font-14 bold text-uppercase">Total</th>
                        <th className="text-end">
                            {formatMoney(prices.totals.total)}
                        </th>
                    </tr>
                </tfoot>
            ) : null}
        </table>
    );
};

export default ResumePrice;

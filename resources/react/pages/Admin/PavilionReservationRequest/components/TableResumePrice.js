import React, { Fragment, useContext, useEffect, useState } from 'react';
import { v4 as uuid } from 'uuid';
import { formatMoney } from '../../../../helpers/globalUtils';
import { PavilionReservationRequestContext } from '../../../../context/Admin/PavilionReservationRequest';
import usePrices from '../../../../hooks/usePrices';

const TableResumePrice = ({
    selectedProcedures,
    selectedOtherInfo,
    selectedSupplies,
}) => {
    const { prices, total, getCalculePrice } = usePrices();
    useEffect(() => {
        const ids = selectedProcedures.map((procedure) => procedure.id);

        let data = {
            procedures_ids: ids,
            require_anesthesia: selectedOtherInfo.require_anesthetist_staff,
            selectedSupplies: selectedSupplies,
            room_type: selectedOtherInfo.room_type,
            day_hospitalized: selectedOtherInfo.hospitalized_days,
            is_biopsia: selectedOtherInfo.is_biopsia,
            clinical_samples_quantity:
                selectedOtherInfo.clinical_samples_quantity,
            time_surgeon: selectedOtherInfo.time_surgeon,
        };
        console.log('price data', data);

        getCalculePrice(data);
    }, [selectedOtherInfo]);

    useEffect(() => {
        selectedOtherInfo.price = prices;
        selectedOtherInfo.total = total;
    }, [prices]);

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
                {selectedOtherInfo && prices ? (
                    selectedOtherInfo.is_hospitalized == 1 &&
                    prices.totals.total_extra_night !== 0 ? (
                        <tr>
                            <td>
                                <div className="font-12 bold text-muted">
                                    {selectedOtherInfo.is_hospitalized == 1
                                        ? selectedOtherInfo.room_type ==
                                          'INDIVIDUAL'
                                            ? 'Hospitalización con noche (habitación individual)'
                                            : 'Hospitalización con noche (habitación compartida)'
                                        : ''}
                                </div>
                            </td>
                            <td className="text-end">
                                <div className="text-align-right">
                                    {formatMoney(
                                        prices.totals.total_extra_night
                                    )}
                                </div>
                            </td>
                        </tr>
                    ) : null
                ) : null}

                {selectedOtherInfo && prices ? (
                    selectedOtherInfo.is_biopsia == 1 &&
                    prices.totals.total_clinical_samples_prices !== 0 ? (
                        <tr>
                            <td>
                                <div className="font-12 bold text-muted">
                                    Muestras
                                </div>
                            </td>
                            <td className="text-end">
                                <div className="text-align-right">
                                    {formatMoney(
                                        prices.totals
                                            .total_clinical_samples_prices
                                    )}
                                </div>
                            </td>
                        </tr>
                    ) : null
                ) : null}
                {prices ? (
                    prices.totals.total_extra_time !== 0 ? (
                        <tr>
                            <td>
                                <div className="font-12 bold text-muted">
                                    Derecho a pabellón adicional
                                </div>
                            </td>
                            <td className="text-end">
                                <div className="text-align-right">
                                    {formatMoney(
                                        prices.totals.total_extra_time
                                    )}
                                </div>
                            </td>
                        </tr>
                    ) : null
                ) : null}

                {prices ? (
                    prices.totals.total_overtime_anesthetist !== 0 ? (
                        <tr>
                            <td>
                                <div className="font-12 bold text-muted">
                                    Horas extra anestesista
                                </div>
                            </td>
                            <td className="text-end">
                                <div className="text-align-right">
                                    {formatMoney(
                                        prices.totals.total_overtime_anesthetist
                                    )}
                                </div>
                            </td>
                        </tr>
                    ) : null
                ) : null}
            </tbody>
            {prices ? (
                <tfoot>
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

export default TableResumePrice;

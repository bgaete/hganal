import React, { useContext, useEffect, useState } from 'react';
import { v4 as uuid } from 'uuid';
import { PavilionReservationRequestContext } from '../../../../../context/Admin/PavilionReservationRequest';
import { formatMoney } from '../../../../../helpers/globalUtils';

const ResumeSupplies = () => {
    const { selectedSupplies } = useContext(PavilionReservationRequestContext);

    return (
        <table className="table table-bordered">
            <tbody>
                {selectedSupplies.map((Supply) => {
                    return (
                        <tr key={uuid()}>
                            <td>
                                <div className="font-15 bold text-uppercase">
                                    {}
                                </div>
                                <div className="font-10 text-muted">
                                    {Supply.code}
                                </div>
                            </td>
                            <td className="align-middle">{Supply.quantity}</td>
                            <td className="align-middle">
                                {formatMoney(Supply.price)}
                            </td>
                        </tr>
                    );
                })}
            </tbody>
            <tfoot>
                <tr className="table-primary">
                    <th>Total Insumos</th>
                    <th> </th>
                    <th>
                        {' '}
                        {selectedSupplies.reduce((total, s) => {
                            return formatMoney(total + s.price * s.quantity);
                        }, 0)}
                    </th>
                </tr>
            </tfoot>
        </table>
    );
};

export default ResumeSupplies;

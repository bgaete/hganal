import React, { useContext } from 'react';
import { v4 as uuid } from 'uuid';
import { PavilionReservationContext } from '../../../../context/PavilionReservation';
import { formatMoney } from '../../../../helpers/forms';

const ResumeSupplies = () => {
    const { selectedSupplies } = useContext(PavilionReservationContext);

    return (
        <table className="table table-bordered">
            <tbody>
                {selectedSupplies &&
                    selectedSupplies.map((Supply) => {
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
                                <td className="align-middle">
                                    {Supply.quantity}
                                </td>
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
                        {selectedSupplies &&
                            selectedSupplies.reduce((total, s) => {
                                return formatMoney(
                                    total + s.price * s.quantity
                                );
                            }, 0)}
                    </th>
                </tr>
            </tfoot>
        </table>
    );
};

export default ResumeSupplies;

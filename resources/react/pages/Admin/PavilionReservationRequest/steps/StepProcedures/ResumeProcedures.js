import React, { useContext, useEffect, useState } from 'react';
import { v4 as uuid } from 'uuid';
import { PavilionReservationRequestContext } from '../../../../../context/Admin/PavilionReservationRequest';

const ResumeProcedures = () => {
    const [totalTime, setTotalTime] = useState('00:00:00');

    const { selectedProcedures, getTotalHoursSelectedProcedures } = useContext(
        PavilionReservationRequestContext
    );

    useEffect(() => {
        setTotalTime(getTotalHoursSelectedProcedures().normalized);
    }, [selectedProcedures]);

    return (
        <table className="table table-bordered">
            <tbody>
                {selectedProcedures.map((procedure) => {
                    return (
                        <tr key={uuid()}>
                            <td>
                                <div className="font-15 bold text-uppercase">
                                    {}
                                </div>
                                <div className="font-10 text-muted">
                                    {procedure.name}
                                </div>
                            </td>
                            <td className="align-middle">
                                {procedure.time_block}
                            </td>
                        </tr>
                    );
                })}
            </tbody>
            <tfoot>
                <tr className="table-primary">
                    <th>Total Horas Propuestas</th>
                    <th>{totalTime}</th>
                </tr>
            </tfoot>
        </table>
    );
};

export default ResumeProcedures;

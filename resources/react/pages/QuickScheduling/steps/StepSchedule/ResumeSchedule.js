import React, { Fragment, useContext } from 'react';
import { PavilionReservationContext } from '../../../../context/PavilionReservation';
import moment from 'moment';

const ResumeSchedule = () => {
    const { selectedEvent, selectedPavilion } = useContext(
        PavilionReservationContext
    );

    return (
        <div className="row">
            <div className="col">
                <table className="table table-bordered">
                    <tbody>
                        <tr>
                            <td>Pabellón</td>
                            <td>
                                {selectedPavilion ? (
                                    <Fragment>
                                        {selectedPavilion ? (
                                            <p>
                                                {' '}
                                                {selectedPavilion.code} -{' '}
                                                {selectedPavilion.name}
                                            </p>
                                        ) : null}
                                    </Fragment>
                                ) : null}
                            </td>
                        </tr>
                        <tr>
                            <td>Fecha</td>
                            <td>
                                {moment(selectedEvent.start).format(
                                    'DD-MM-YYYY'
                                )}
                            </td>
                        </tr>
                        <tr>
                            <td>Desde</td>
                            <td>
                                {moment(selectedEvent.start).format('HH:mm:ss')}
                            </td>
                        </tr>
                        <tr>
                            <td>Hasta</td>
                            <td>
                                {moment(selectedEvent.end).format('HH:mm:ss')}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ResumeSchedule;

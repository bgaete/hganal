import React, { Fragment, useContext } from 'react';
import { PavilionReservationRequestContext } from '../../../../../context/Admin/PavilionReservationRequest';
import moment from 'moment';

const ResumeSchedule = () => {
    const { selectedEvent, selectedPavilion } = useContext(
        PavilionReservationRequestContext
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

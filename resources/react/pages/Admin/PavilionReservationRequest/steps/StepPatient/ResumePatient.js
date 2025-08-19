import React, { useContext } from 'react';
import { PavilionReservationRequestContext } from '../../../../../context/Admin/PavilionReservationRequest';

import moment from 'moment';

const getFullName = (first_name, last_name, second_last_name) => {
    const parts = first_name.trim().split(/\s+/);
    return parts.length === 1
        ? [first_name, last_name, second_last_name].filter(Boolean).join(' ')
        : first_name.trim();
};

const ResumePatient = () => {
    const { selectedPatient } = useContext(PavilionReservationRequestContext);

    return (
        <div className="row">
            <div className="col">
                <table className="table table-bordered">
                    <tbody>
                        {selectedPatient.id_number && (
                            <tr>
                                <th>RUT</th>
                                <td className="text-right">
                                    {selectedPatient.id_number}
                                </td>
                            </tr>
                        )}

                        {selectedPatient.first_name && (
                            <tr>
                                <th>Nombre Completo</th>
                                <td className="text-right">
                                    {getFullName(
                                        selectedPatient.first_name,
                                        selectedPatient.last_name,
                                        selectedPatient.second_last_name
                                    )}
                                </td>
                            </tr>
                        )}

                        {selectedPatient.birthdate && (
                            <>
                                <tr>
                                    <th>F. de Nacimiento</th>
                                    <td className="text-right">
                                        {moment(selectedPatient.birthdate).format('DD-MM-YYYY')}
                                    </td>
                                </tr>
                                <tr>
                                    <th>Edad</th>
                                    <td className="text-right">
                                        {selectedPatient.age} años
                                    </td>
                                </tr>
                            </>
                        )}

                        {selectedPatient.email && (
                            <tr>
                                <th>Email</th>
                                <td className="text-right">
                                    {selectedPatient.email}
                                </td>
                            </tr>
                        )}

                        {selectedPatient.phone && (
                            <tr>
                                <th>Teléfono</th>
                                <td className="text-right">
                                    {selectedPatient.phone_code} {selectedPatient.phone}
                                </td>
                            </tr>
                        )}

                        {selectedPatient.contact_name && (
                            <tr>
                                <th>Nombre Contacto</th>
                                <td className="text-right">
                                    {selectedPatient.contact_name}
                                </td>
                            </tr>
                        )}

                        {selectedPatient.contact_phone && (
                            <tr>
                                <th>Teléfono Contacto</th>
                                <td className="text-right">
                                    {selectedPatient.contact_phone_code} {selectedPatient.contact_phone}
                                </td>
                            </tr>
                        )}

                        {selectedPatient.address && (
                            <tr>
                                <th>Dirección</th>
                                <td className="text-right">
                                    {selectedPatient.address}
                                </td>
                            </tr>
                        )}

                        {selectedPatient.allergies && (
                            <tr>
                                <th>Alergias</th>
                                <td className="text-right">
                                    {selectedPatient.allergies}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ResumePatient;

import React, { useContext } from 'react';
import { PavilionBudgetContext } from '../../../../../context/PavilionBudget';
import moment from 'moment';

const ResumePatient = () => {
    const { selectedPatient } = useContext(PavilionBudgetContext);

    return (
        <div className="row">
            <div className="col">
                <table className="table table-bordered">
                    <tbody>
                        {selectedPatient.id_number ? (
                            <tr>
                                <th>RUT</th>
                                <td className="text-right">
                                    {selectedPatient.id_number}
                                </td>
                            </tr>
                        ) : null}

                        {selectedPatient.first_name ? (
                            <tr>
                                <th>Nombre Completo</th>
                                <td className="text-right">
                                    {
                                        (() => {
                                            const parts = selectedPatient.first_name.trim().split(/\s+/);
                                            return parts.length === 1
                                            // Si solo hay un nombre, agrego apellidos
                                            ? [ 
                                                selectedPatient.first_name, 
                                                selectedPatient.last_name, 
                                                selectedPatient.second_last_name 
                                                ]
                                                .filter(Boolean)
                                                .join(' ')
                                            // Si es nombre compuesto, lo dejo tal cual
                                            : selectedPatient.first_name;
                                        })()
                                    }
                                </td>
                            </tr>
                        ) : null}
                        {selectedPatient.birthdate ? (
                            <tr>
                                <th>F. de Nacimiento</th>
                                <td className="text-right">
                                    {moment(selectedPatient.birthdate).format(
                                        'DD-MM-YYYY'
                                    )}
                                </td>
                            </tr>
                        ) : null}
                        {selectedPatient.birthdate ? (
                            <tr>
                                <th>Edad</th>
                                <td className="text-right">
                                    {selectedPatient.age} años
                                </td>
                            </tr>
                        ) : null}
                        {selectedPatient.email ? (
                            <tr>
                                <th>Email</th>
                                <td className="text-right">
                                    {selectedPatient.email}
                                </td>
                            </tr>
                        ) : null}

                        {selectedPatient.phone ? (
                            <tr>
                                <th>Teléfono</th>
                                <td className="text-right">
                                    {selectedPatient.phone_code}{' '}
                                    {selectedPatient.phone}
                                </td>
                            </tr>
                        ) : null}
                        {selectedPatient.contact_name ? (
                            <tr>
                                <th>Nombre Contacto</th>
                                <td className="text-right">
                                    {selectedPatient.contact_name}
                                </td>
                            </tr>
                        ) : null}
                        {selectedPatient.contact_phone ? (
                            <tr>
                                <th>Teléfono Contacto</th>
                                <td className="text-right">
                                    {selectedPatient.contact_phone_code}{' '}
                                    {selectedPatient.contact_phone}
                                </td>
                            </tr>
                        ) : null}
                        {selectedPatient.address ? (
                            <tr>
                                <th>Dirección</th>
                                <td className="text-right">
                                    {selectedPatient.address}
                                </td>
                            </tr>
                        ) : null}
                        {selectedPatient.allergies ? (
                            <tr>
                                <th>Alergias</th>
                                <td className="text-right">
                                    {selectedPatient.allergies}
                                </td>
                            </tr>
                        ) : null}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ResumePatient;

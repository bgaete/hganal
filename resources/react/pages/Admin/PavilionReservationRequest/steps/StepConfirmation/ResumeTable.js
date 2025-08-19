import React, { useContext, useEffect, useState } from 'react';
import { v4 as uuid, v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import { formatMoney } from '../../../../../helpers/globalUtils';
import { PavilionReservationRequestContext } from '../../../../../context/Admin/PavilionReservationRequest';
import { AuthContext } from '../../../../../context/AuthContext';

const ResumeTable = () => {
    const {
        prices,
        selectedPavilion,
        selectedProcedures,
        selectedEvent,
        selectedOtherInfo,
        selectedPatient,
        selectedSurgeonTeams,
        selectedSurgeon,
    } = useContext(PavilionReservationRequestContext);
    const { auth } = useContext(AuthContext);

    return (
        <table className="table table-bordered">
            <tbody>
                <tr className="table-primary">
                    <th colSpan={2}>Procedimientos</th>
                </tr>

                {selectedProcedures.map((procedure) => {
                    return (
                        <tr key={uuid()}>
                            <td>
                                {procedure.iso} - {procedure.name}
                            </td>
                            <td className="align-middle">
                                {procedure.time_block}
                            </td>
                        </tr>
                    );
                })}

                <tr className="table-primary">
                    <th colSpan={2}>Datos Paciente</th>
                </tr>

                {selectedPatient.id_number ? (
                    <tr>
                        <td>RUT</td>
                        <td>{selectedPatient.id_number}</td>
                    </tr>
                ) : null}

                {selectedPatient.first_name ? (
                    <tr>
                        <td>Nombre Completo</td>
                        <td>
                            {
                                (() => {
                                    const parts = selectedPatient.first_name.trim().split(/\s+/);
                                    return parts.length === 1
                                    ? [ 
                                        selectedPatient.first_name, 
                                        selectedPatient.last_name, 
                                        selectedPatient.second_last_name 
                                        ]
                                        .filter(Boolean)
                                        .join(' ')
                                    : selectedPatient.first_name;
                                })()
                            }
                        </td>
                    </tr>
                ) : null}

                {selectedPatient.birthdate ? (
                    <tr>
                        <td>F. de Nacimiento</td>
                        <td>
                            {moment(selectedPatient.birthdate).format(
                                'DD-MM-YYYY'
                            )}
                        </td>
                    </tr>
                ) : null}

                {selectedPatient.birthdate ? (
                    <tr>
                        <td>Edad</td>
                        <td>{selectedPatient.age} años</td>
                    </tr>
                ) : null}
                {selectedPatient.email ? (
                    <tr>
                        <td>Email</td>
                        <td>{selectedPatient.email}</td>
                    </tr>
                ) : null}
                {selectedPatient.phone ? (
                    <tr>
                        <td>Teléfono</td>
                        <td>
                            {selectedPatient.phone_code} {selectedPatient.phone}
                        </td>
                    </tr>
                ) : null}
                {selectedPatient.contact_name ? (
                    <tr>
                        <td>Nombre Contacto</td>
                        <td>{selectedPatient.contact_name}</td>
                    </tr>
                ) : null}
                {selectedPatient.contact_phone ? (
                    <tr>
                        <td>Teléfono Contacto</td>
                        <td>
                            {selectedPatient.contact_phone_code}{' '}
                            {selectedPatient.contact_phone}
                        </td>
                    </tr>
                ) : null}
                {selectedPatient.address ? (
                    <tr>
                        <td>Dirección</td>
                        <td>{selectedPatient.address}</td>
                    </tr>
                ) : null}
                {selectedPatient.allergies ? (
                    <tr>
                        <td>Alergias</td>
                        <td>{selectedPatient.allergies}</td>
                    </tr>
                ) : null}

                <tr className="table-primary">
                    <th colSpan={2}>Datos del cirujano</th>
                </tr>
                <tr>
                    <td>Nombre</td>
                    <td>{(() => {
                            const parts = selectedSurgeon.first_name.trim().split(/\s+/);
                            return parts.length === 1
                            ? [ 
                                selectedSurgeon.first_name, 
                                selectedSurgeon.last_name, 
                                selectedSurgeon.second_last_name 
                                ]
                                .filter(Boolean)
                                .join(' ')
                            : selectedSurgeon.first_name;
                        })()}
                    </td>
                </tr>
                <tr>
                    <td>Email</td>
                    <td>{selectedSurgeon.email}</td>
                </tr>

                <tr className="table-primary">
                    <th colSpan={2}>Datos Equipo</th>
                </tr>
                {selectedSurgeonTeams.map((surgeonTeam) => (
                    <tr key={uuid()}>
                        <td>{surgeonTeam.full_name}</td>
                        <td>{surgeonTeam.role}</td>
                    </tr>
                ))}

                <tr className="table-primary">
                    <th colSpan={2}>Información Adicional</th>
                </tr>

                {
                    <tr>
                        <td>Requiere anestesista de staff</td>
                        <td>
                            {selectedOtherInfo.require_anesthetist_staff == 1
                                ? 'SI'
                                : 'NO'}
                        </td>
                    </tr>
                }

                {
                    <tr>
                        <td>Requiere Hospitalización</td>
                        <td>
                            {selectedOtherInfo.is_hospitalized == 1
                                ? 'SI'
                                : 'NO'}
                        </td>
                    </tr>
                }

                {selectedOtherInfo.is_hospitalized == 1 ? (
                    <tr>
                        <td>Noches de Hospitalización</td>
                        <td>{selectedOtherInfo.hospitalized_days}</td>
                    </tr>
                ) : null}

                {selectedOtherInfo.is_hospitalized == 1 ? (
                    <tr>
                        <td>Tipo de Habitación</td>
                        <td>
                            {selectedOtherInfo.room_type == 'INDIVIDUAL'
                                ? 'Individual'
                                : 'Compartida'}
                        </td>
                    </tr>
                ) : null}
                {
                    <tr>
                        <td>Alergia al Látex</td>
                        <td>
                            {selectedOtherInfo.latex_allergy == 1 ? 'SI' : 'NO'}
                        </td>
                    </tr>
                }
                {selectedOtherInfo.other_allergies ? (
                    <tr>
                        <td>Otras Alergias</td>
                        <td>{selectedOtherInfo.other_allergies}</td>
                    </tr>
                ) : null}

                {selectedOtherInfo.surgical_instruments ? (
                    <tr>
                        <td>
                            Requerimiento específico de instrumental quirúrgico
                            solicitado a la clinica
                        </td>
                        <td>{selectedOtherInfo.surgical_instruments}</td>
                    </tr>
                ) : null}

                {selectedOtherInfo.special_clinical_supplies_equipment ? (
                    <tr>
                        <td>
                            Requerimientos Especiales de Insumos Clínicos y/o
                            Equipos
                        </td>
                        <td>
                            {
                                selectedOtherInfo.special_clinical_supplies_equipment
                            }
                        </td>
                    </tr>
                ) : null}

                {selectedOtherInfo.other_observations ? (
                    <tr>
                        <td>Otras Observaciones</td>
                        <td>{selectedOtherInfo.other_observations}</td>
                    </tr>
                ) : null}

                <tr className="table-primary">
                    <th colSpan={2}>Agendamiento</th>
                </tr>

                <tr>
                    <td>Pabellón</td>
                    <td>
                        {selectedPavilion ? (
                            <p>
                                {' '}
                                {selectedPavilion.code} -{' '}
                                {selectedPavilion.name}
                            </p>
                        ) : null}{' '}
                    </td>
                </tr>
                <tr>
                    <td>Fecha</td>
                    <td>{moment(selectedEvent.start).format('DD-MM-YYYY')}</td>
                </tr>
                <tr>
                    <td>Desde</td>
                    <td>{moment(selectedEvent.start).format('HH:mm:ss')}</td>
                </tr>
                <tr>
                    <td>Hasta</td>
                    <td>{moment(selectedEvent.end).format('HH:mm:ss')}</td>
                </tr>
            </tbody>
        </table>
    );
};

export default ResumeTable;

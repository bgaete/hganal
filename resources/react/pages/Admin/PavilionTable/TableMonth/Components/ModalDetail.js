import React from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import LazyLoading from '../../../../../components/LazyLoading';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';

const ModalDetail = ({ pavilionReservation, show, handleClose }) => {
    return (
        <DefaultModal
            title={`Detalle de reserva #${pavilionReservation.id}`}
            show={show}
            handleClose={handleClose}
            size={'lg'}
            cancelButtonText="Salir"
        >
            {pavilionReservation ? (
                <div>
                    <table className="table table-bordered">
                        <tbody>
                            <tr className="table-primary">
                                <th colSpan={2}>Procedimientos</th>
                            </tr>

                            {pavilionReservation.procedures.map((surgery) => {
                                return (
                                    <tr key={uuidv4()}>
                                        <td>
                                            {surgery.abbreviation} -{' '}
                                            {surgery.name}
                                        </td>
                                        <td className="align-middle">
                                            {surgery.time_block}
                                        </td>
                                    </tr>
                                );
                            })}

                            <tr className="table-primary">
                                <th colSpan={2}>Datos Paciente</th>
                            </tr>

                            {pavilionReservation.patient.id_number ? (
                                <tr>
                                    <td>RUT</td>
                                    <td>
                                        {pavilionReservation.patient.id_number}
                                    </td>
                                </tr>
                            ) : null}

                            {pavilionReservation.patient.first_name ? (
                                <tr>
                                    <td>Nombre Completo</td>
                                    <td>
                                        {
                                            (() => {
                                                const parts = pavilionReservation.patient.first_name.trim().split(/\s+/);
                                                return parts.length === 1
                                                ? [ 
                                                    pavilionReservation.patient.first_name, 
                                                    pavilionReservation.patient.last_name, 
                                                    pavilionReservation.patient.second_last_name 
                                                    ]
                                                    .filter(Boolean)
                                                    .join(' ')
                                                : pavilionReservation.patient.first_name;
                                            })()
                                        }
                                        
                                    </td>
                                </tr>
                            ) : null}
                            {pavilionReservation.patient.birthdate ? (
                                <tr>
                                    <td>F. de Nacimiento</td>
                                    <td>
                                        {moment(
                                            pavilionReservation.patient
                                                .birthdate
                                        ).format('DD-MM-YYYY')}
                                    </td>
                                </tr>
                            ) : null}

                            {pavilionReservation.patient.birthdate ? (
                                <tr>
                                    <td>Edad</td>
                                    <td>
                                        {pavilionReservation.patient.age} años
                                    </td>
                                </tr>
                            ) : null}
                            {pavilionReservation.patient.email ? (
                                <tr>
                                    <td>Email</td>
                                    <td>{pavilionReservation.patient.email}</td>
                                </tr>
                            ) : null}
                            {pavilionReservation.patient.phone ? (
                                <tr>
                                    <td>Teléfono</td>
                                    <td>
                                        {pavilionReservation.patient.phone_code}{' '}
                                        {pavilionReservation.patient.phone}
                                    </td>
                                </tr>
                            ) : null}
                            {pavilionReservation.patient.contact_name ? (
                                <tr>
                                    <td>Nombre Contacto</td>
                                    <td>
                                        {
                                            pavilionReservation.patient
                                                .contact_name
                                        }
                                    </td>
                                </tr>
                            ) : null}
                            {pavilionReservation.patient.contact_phone ? (
                                <tr>
                                    <td>Teléfono Contacto</td>
                                    <td>
                                        {
                                            pavilionReservation.patient
                                                .contact_phone_code
                                        }{' '}
                                        {
                                            pavilionReservation.patient
                                                .contact_phone
                                        }
                                    </td>
                                </tr>
                            ) : null}
                            {pavilionReservation.patient.address ? (
                                <tr>
                                    <td>Dirección</td>
                                    <td>
                                        {pavilionReservation.patient.address}
                                    </td>
                                </tr>
                            ) : null}
                            {pavilionReservation.patient.allergies ? (
                                <tr>
                                    <td>Alergias</td>
                                    <td>
                                        {pavilionReservation.patient.allergies}
                                    </td>
                                </tr>
                            ) : null}
                            {pavilionReservation.patient_reception ? (
                                <>
                                    <tr className="table-primary">
                                        <th colSpan={2}>
                                            Datos Paciente Recepcionado
                                        </th>
                                    </tr>
                                    <tr>
                                        <td>Temperatura de ingreso</td>
                                        <td>
                                            {pavilionReservation
                                                .patient_reception
                                                .inlet_temperature + ' °C'}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Fecha de ingreso</td>
                                        <td>
                                            {moment(
                                                pavilionReservation
                                                    .patient_reception
                                                    .date_admission
                                            ).format('YYYY-MM-DD HH:mm')}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>PCR</td>
                                        <td>
                                            {pavilionReservation
                                                .patient_reception
                                                .is_pcr_positive
                                                ? 'Positivo'
                                                : 'Negativo'}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>¿Tiene vacunas al día?</td>
                                        <td>
                                            {pavilionReservation
                                                .patient_reception
                                                .has_mobility_pass_enabled
                                                ? 'Si'
                                                : 'No'}
                                        </td>
                                    </tr>
                                    {pavilionReservation.patient_reception
                                        .patient_reception_exams ? (
                                        <tr>
                                            <td>Archivos</td>
                                            <td>
                                                <ul>
                                                    {pavilionReservation.patient_reception.patient_reception_exams.map(
                                                        (item) => {
                                                            return (
                                                                <li>
                                                                    <a
                                                                        href={
                                                                            item.url
                                                                        }
                                                                        target="_blank"
                                                                    >
                                                                        {
                                                                            item.name
                                                                        }
                                                                    </a>
                                                                </li>
                                                            );
                                                        }
                                                    )}
                                                </ul>
                                            </td>
                                        </tr>
                                    ) : null}
                                </>
                            ) : null}
                            <tr className="table-primary">
                                <th colSpan={2}>Datos Equipo</th>
                            </tr>

                            {pavilionReservation.surgeon.full_name ? (
                                <tr>
                                    <td>Cirujano</td>
                                    <td>
                                        {pavilionReservation.surgeon.full_name}
                                    </td>
                                </tr>
                            ) : null}
                            {pavilionReservation.surgeon.full_name ? (
                                <tr>
                                    <td>Teléfono</td>
                                    <td>
                                        {pavilionReservation.surgeon
                                            .phone_code +
                                            ' ' +
                                            pavilionReservation.surgeon.phone}
                                    </td>
                                </tr>
                            ) : null}
                            <tr className="text-black">
                                <td colSpan={2}>Team</td>
                            </tr>
                            {pavilionReservation.surgeon_team.map(
                                (surgeonTeam) => (
                                    <tr>
                                        <td>
                                            {surgeonTeam.first_name +
                                                ' ' +
                                                surgeonTeam.last_name}
                                        </td>
                                        <td>{surgeonTeam.role}</td>
                                    </tr>
                                )
                            )}

                            <tr className="table-primary">
                                <th colSpan={2}>Información Adicional</th>
                            </tr>

                            {
                                <tr>
                                    <td>Requiere anestesista de staff</td>
                                    <td>
                                        {pavilionReservation.require_anesthetist_staff ==
                                        1
                                            ? 'SI'
                                            : 'NO'}
                                    </td>
                                </tr>
                            }

                            {
                                <tr>
                                    <td>Requiere Hospitalización</td>
                                    <td>
                                        {pavilionReservation.is_hospitalized ==
                                        1
                                            ? 'SI'
                                            : 'NO'}
                                    </td>
                                </tr>
                            }

                            {pavilionReservation.is_hospitalized == 1 ? (
                                <tr>
                                    <td>Noches de Hospitalización</td>
                                    <td>
                                        {pavilionReservation.hospitalized_days}
                                    </td>
                                </tr>
                            ) : null}

                            {pavilionReservation.is_hospitalized == 1 ? (
                                <tr>
                                    <td>Tipo de Habitación</td>
                                    <td>
                                        {pavilionReservation.room_type ==
                                        'INDIVIDUAL'
                                            ? 'Individual'
                                            : 'Compartida'}
                                    </td>
                                </tr>
                            ) : null}
                            {
                                <tr>
                                    <td>Alergia al Látex</td>
                                    <td>
                                        {pavilionReservation.latex_allergy == 1
                                            ? 'SI'
                                            : 'NO'}
                                    </td>
                                </tr>
                            }
                            {pavilionReservation.other_allergies ? (
                                <tr>
                                    <td>Otras Alergias</td>
                                    <td>
                                        {pavilionReservation.other_allergies}
                                    </td>
                                </tr>
                            ) : null}

                            {pavilionReservation.surgical_instruments ? (
                                <tr>
                                    <td>
                                        Requerimiento específico de instrumental
                                        quirúrgico
                                    </td>
                                    <td>
                                        {
                                            pavilionReservation.surgical_instruments
                                        }
                                    </td>
                                </tr>
                            ) : null}

                            {pavilionReservation.special_clinical_supplies_equipment ? (
                                <tr>
                                    <td>
                                        Requerimientos Especiales de Insumos
                                        Clínicos y/o Equipos
                                    </td>
                                    <td>
                                        {
                                            pavilionReservation.special_clinical_supplies_equipment
                                        }
                                    </td>
                                </tr>
                            ) : null}

                            {pavilionReservation.other_observations ? (
                                <tr>
                                    <td>Otras Observaciones</td>
                                    <td>
                                        {pavilionReservation.other_observations}
                                    </td>
                                </tr>
                            ) : null}

                            <tr className="table-primary">
                                <th colSpan={2}>Agendamiento</th>
                            </tr>

                            <tr>
                                <td>Pabellón</td>
                                <td>
                                    {pavilionReservation.code} -{' '}
                                    {pavilionReservation.name}
                                </td>
                            </tr>
                            <tr>
                                <td>Fecha</td>
                                <td>
                                    {moment(pavilionReservation.start).format(
                                        'DD-MM-YYYY'
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td>Desde</td>
                                <td>
                                    {moment(pavilionReservation.start).format(
                                        'HH:mm:ss'
                                    )}
                                </td>
                            </tr>
                            <tr>
                                <td>Hasta</td>
                                <td>
                                    {moment(pavilionReservation.end).format(
                                        'HH:mm:ss'
                                    )}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalDetail;

import React, { useContext, useEffect } from 'react';

import { PavilionReservationRequestContext } from '../../../../../context/Admin/PavilionReservationRequest';

const ResumeOtherInfo = () => {
    const { selectedOtherInfo, selectedRoom } = useContext(
        PavilionReservationRequestContext
    );

    return (
        <div className="row">
            <div className="col">
                <table className="table table-bordered">
                    <tbody>
                        {
                            <tr>
                                <th>Requiere anestesista de staff</th>
                                <td className="text-right">
                                    {selectedOtherInfo.require_anesthetist_staff ==
                                    1
                                        ? 'SI'
                                        : 'NO'}
                                </td>
                            </tr>
                        }

                        <tr>
                            <th>Requiere Hospitalización</th>
                            <td className="text-right">
                                {selectedOtherInfo.is_hospitalized == 1
                                    ? 'SI'
                                    : 'NO'}
                            </td>
                        </tr>

                        {selectedOtherInfo.is_hospitalized == 1 ? (
                            <tr>
                                <th>Noches de Hospitalización</th>
                                <td className="text-right">
                                    {selectedOtherInfo.hospitalized_days}
                                </td>
                            </tr>
                        ) : null}

                        {selectedOtherInfo.is_hospitalized == 1 ? (
                            <tr>
                                <th>Tipo de Habitación</th>
                                <td className="text-right">
                                    {selectedOtherInfo.room_type == 'INDIVIDUAL'
                                        ? 'Individual'
                                        : 'Compartida'}
                                </td>
                            </tr>
                        ) : null}
                        {
                            <tr>
                                <th>Alergia al Látex</th>
                                <td className="text-right">
                                    {selectedOtherInfo.latex_allergy == 1
                                        ? 'SI'
                                        : 'NO'}
                                </td>
                            </tr>
                        }
                        {selectedOtherInfo.other_allergies ? (
                            <tr>
                                <th>Otras Alergias</th>
                                <td className="text-right">
                                    {selectedOtherInfo.other_allergies}
                                </td>
                            </tr>
                        ) : null}
                        {selectedOtherInfo.surgical_instruments ? (
                            <tr>
                                <th>
                                    Requerimiento específico de instrumental
                                    quirúrgico"
                                </th>
                                <td className="text-right">
                                    {selectedOtherInfo.surgical_instruments}
                                </td>
                            </tr>
                        ) : null}
                        {selectedOtherInfo.special_clinical_supplies_equipment ? (
                            <tr>
                                <th>
                                    Requerimientos Especiales de Insumos
                                    Clínicos y/o Equipos
                                </th>
                                <td className="text-right">
                                    {
                                        selectedOtherInfo.special_clinical_supplies_equipment
                                    }
                                </td>
                            </tr>
                        ) : null}
                        {selectedOtherInfo.other_observations ? (
                            <tr>
                                <th>Otras Observaciones</th>
                                <td className="text-right">
                                    {selectedOtherInfo.other_observations}
                                </td>
                            </tr>
                        ) : null}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ResumeOtherInfo;

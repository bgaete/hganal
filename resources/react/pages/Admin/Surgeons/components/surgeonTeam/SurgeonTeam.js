import React, { useContext, useEffect, useState } from 'react';
import useSurgeonTeam from '../../../../../hooks/admin/useSurgeonTeam';
import CardSurgeonTeamSurgeon from './CardSurgeonTeam';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';

const SurgeonTeam = ({ surgeon_id }) => {
    const { surgeonTeams, getSurgeonTeams } = useSurgeonTeam();
    const { showModalSurgeonTeamCreate } = useContext(SurgeonContext);

    useEffect(() => {
        getAllSurgeonTeams();
    }, []);

    const getAllSurgeonTeams = () => {
        getSurgeonTeams(surgeon_id).then();
    };

    return (
        <div className="col-md-12">
            <div className="row mt-4">
                <div className="col-md">
                    <h4 className="mb-4">Equipo Medico</h4>
                </div>
                <div className="col text-right">
                    <div
                        onClick={() =>
                            showModalSurgeonTeamCreate(
                                surgeon_id,
                                getAllSurgeonTeams
                            )
                        }
                        className="icon-pointer mx-2"
                        title="Crear"
                    >
                        Agregar un miembro al equipo
                        <i className="ms-2 mdi mdi-plus-circle font-size-18" />
                    </div>
                </div>
                <div className="row">
                    {surgeonTeams && surgeonTeams.length > 0
                        ? surgeonTeams.map((surgeonTeam) => {
                              return (
                                  <CardSurgeonTeamSurgeon
                                      surgeonTeam={surgeonTeam}
                                      getAllSurgeonTeams={getAllSurgeonTeams}
                                  />
                              );
                          })
                        : null}
                </div>
            </div>
        </div>
    );
};

export default SurgeonTeam;

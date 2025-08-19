import React, { useContext, useEffect, useState } from 'react';
import moment from 'moment';
import useSurgeonTeam from '../../../../../hooks/admin/useSurgeonTeam';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';

const CardSurgeonTeamSurgeon = ({ surgeonTeam, getAllSurgeonTeams }) => {
    const { destroySurgeonTeam } = useSurgeonTeam();
    const { showModalSurgeonTeamEdit } = useContext(SurgeonContext);

    return (
        <div className="col-md-4">
            <div className={`card-surgery-selection card border`}>
                <div className="card-body">
                    <div className="row">
                        <div className="col">
                            <div className="h5 mt-0 card-title">
                                {surgeonTeam.first_name} {surgeonTeam.last_name}{' '}
                                {surgeonTeam.second_last_name}
                            </div>

                            <div>
                                <h6 className="text-uppercase">
                                    {surgeonTeam.role}
                                </h6>
                            </div>
                        </div>
                        <div className="col-auto">
                            <span
                                onClick={() =>
                                    showModalSurgeonTeamEdit(
                                        surgeonTeam.id,
                                        getAllSurgeonTeams
                                    )
                                }
                                className="text-warning icon-pointer mx-2"
                                title="Editar"
                            >
                                <i className="ms-2 mdi mdi-pencil font-size-18" />
                            </span>
                            <span
                                onClick={() =>
                                    destroySurgeonTeam(
                                        surgeonTeam.id,
                                        surgeonTeam.first_name +
                                            ' ' +
                                            surgeonTeam.last_name,
                                        getAllSurgeonTeams
                                    )
                                }
                                className="text-danger icon-pointer mx-2"
                                title="Eliminar"
                            >
                                <i className="mdi mdi-delete font-size-18" />
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        //
        // <div className="card">
        //     <div className="row">
        //         <div className="col-md-4">
        //             <label className="font-size-18 bold" >
        //                 {surgeonTeam.first_name} {surgeonTeam.last_name} {surgeonTeam.second_last_name}
        //             </label>
        //         </div>
        //         <div className="col-auto">
        //             <span
        //                 onClick={() =>
        //                     showModalSurgeonTeamEdit(surgeonTeam.id, getAllSurgeonTeams)
        //                 }
        //                 className="text-warning icon-pointer mx-2"
        //                 title="Editar"
        //             >
        //                 <i className="ms-2 mdi mdi-pencil font-size-18" />
        //             </span>
        //             <span
        //                 onClick={() => destroySurgeonTeam(surgeonTeam.id, surgeonTeam.first_name +' '+ surgeonTeam.last_name, getAllSurgeonTeams)}
        //                 className="text-danger icon-pointer mx-2"
        //                 title="Eliminar"
        //             >
        //                 <i className="mdi mdi-delete font-size-18" />
        //             </span>
        //         </div>
        //     </div>
        //
        //     <div className="col-md-12">
        //         <div className="mx-auto">
        //             <label className="font-size-18" >
        //                 {surgeonTeam.institution}
        //             </label>
        //         </div>
        //     </div>
        //     <div className="col-md-12">
        //         <div className="mx-auto">
        //             <label className="font-size-18" >
        //                 {moment(surgeonTeam.start_date).format("MM/YYYY")} -
        //                 {' '}{surgeonTeam.end_date ? moment(surgeonTeam.end_date).format("MM/YYYY") : 'Actualidad'}
        //             </label>
        //         </div>
        //     </div>
        // </div>
    );
};

export default CardSurgeonTeamSurgeon;

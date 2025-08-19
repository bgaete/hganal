import React, { useContext } from 'react';
import { PavilionReservationRequestContext } from '../../../../../context/Admin/PavilionReservationRequest';
import { v4 as uuid } from 'uuid';

const ResumeSurgeonTeams = () => {
    const { selectedSurgeonTeams } = useContext(
        PavilionReservationRequestContext
    );

    return (
        <div className="row">
            <div className="col">
                <table className="table table-bordered">
                    <tbody>
                        {selectedSurgeonTeams.map((surgeonTeam) => (
                            <tr key={uuid()}>
                                <td>{surgeonTeam.full_name}</td>
                                <td>{surgeonTeam.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ResumeSurgeonTeams;

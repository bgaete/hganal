import React, { useContext } from 'react';
import { PavilionReservationContext } from '../../../../context/PavilionReservation';
import { v4 as uuid } from 'uuid';

const ResumeSurgeonTeams = () => {
    const { selectedSurgeonTeams } = useContext(PavilionReservationContext);

    console.log('surgeonTeam', surgeonTeam);
    return (
        <div className="row">
            <div className="col">
                <table className="table table-bordered">
                    <tbody>
                        {selectedSurgeonTeams.map((surgeonTeam) => (
                            <tr key={uuid()}>
                                <td>{surgeon.full_name}</td>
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

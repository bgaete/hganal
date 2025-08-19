import React, { useEffect } from 'react';
import CardCount from './components/CardCount';
import useDashBoardSurgeon from '../../hooks/useDashboardSurgeon';
import ChartReservationPaid from './components/surgeon/ChartReservation';
import SchedulePavilion from './components/surgeon/SchedulePavilion';
import HistoryReservationTable from './components/surgeon/HistoryReservationTable';
import PavilionTable from "../Surgeon/PavilionTable";

const SurgeonDashboard = ({ surgeon_id }) => {
    const {
        getCounters,
        counterData,
        getReservations,
        reservations,
        loadingReservations,
    } = useDashBoardSurgeon();
    useEffect(() => {
        getCounters(surgeon_id).then();
        getReservations(surgeon_id).then();
    }, []);

    return (
        <>
            {/*<div className="row">*/}
            {/*    <div className="col-md-4">*/}
            {/*        <CardCount*/}
            {/*            title="Intervenciones"*/}
            {/*            count={counterData.countReservationPaid}*/}
            {/*            icon={' bx bx-plus-medical'}*/}
            {/*        />*/}
            {/*    </div>*/}
            {/*</div>*/}
            {/*<div className="row">*/}
            {/*    <ChartReservationPaid surgeon_id={surgeon_id} />*/}
            {/*</div>*/}
            {/*<div className="row">*/}
            {/*    <SchedulePavilion surgeon_id={surgeon_id} />*/}
            {/*</div>*/}

            {/*<div className="row">*/}
            {/*    {reservations && reservations.length > 0 ? (*/}
            {/*        <HistoryReservationTable*/}
            {/*            objects={reservations}*/}
            {/*            tableLoaded={loadingReservations}*/}
            {/*        />*/}
            {/*    ) : null}*/}
            {/*</div>*/}

            <div className="row">
                <PavilionTable />
            </div>
        </>
    );
};

export default SurgeonDashboard;

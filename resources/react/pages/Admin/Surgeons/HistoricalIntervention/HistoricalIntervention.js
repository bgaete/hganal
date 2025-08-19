import React, { useEffect } from 'react';
import DefaultContainer from '../../../../components/default/DefaultContainer';
import { useParams } from 'react-router-dom';
import HistoryReservationTable from '../../components/HistoryReservationTable';
import useSurgeons from '../../../../hooks/useSurgeons';

const HistoricalIntervention = () => {
    const { surgeon_id } = useParams();
    const { getIntervention, loadingSurgeonId, surgeonIntervention } =
        useSurgeons();

    useEffect(() => {
        getIntervention(surgeon_id);
    }, []);

    return (
        <div className="col-md-12">
            <DefaultContainer
                title="Cirujanos"
                breadcrumbItem="Histórico de intervenciones"
                card
            >
                <HistoryReservationTable
                    objects={surgeonIntervention ? surgeonIntervention : []}
                    tableLoaded={!loadingSurgeonId}
                />
            </DefaultContainer>
        </div>
    );
};

export default HistoricalIntervention;

import React, { useEffect } from 'react';
import usePatients from '../../../../hooks/usePatients';
import DefaultContainer from '../../../../components/default/DefaultContainer';
import DefaultToolBar from '../../../../components/default/DefaultToolBar';
import { useParams } from 'react-router-dom';
import PatientInformation from '../../../components/PersonalInformation';
import HistoryReservationTable from '../../components/HistoryReservationTable';

const Detail = () => {
    const { patient_id } = useParams();

    const { patient, getPatientId } = usePatients();

    useEffect(() => {
        getPatient();
    }, []);

    const getPatient = () => {
        getPatientId(patient_id);
    };

    return (
        <div className="col-md-12">
            <DefaultContainer
                title="Paciente"
                breadcrumbItem={patient.full_name}
                card
            >
                <div className="row">
                    <PatientInformation data={patient} />
                </div>

                <hr />

                <DefaultToolBar left={'Histórico de Intervenciones'} />

                <HistoryReservationTable
                    objects={
                        patient.pavilion_reservations
                            ? patient.pavilion_reservations
                            : []
                    }
                    tableLoaded={!!patient.id_number}
                />
            </DefaultContainer>
        </div>
    );
};

export default Detail;

import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../../components/default/DefaultContainer';
import { useParams } from 'react-router-dom';
import usePavilions from '../../../../hooks/usePavilion';
import { PavilionContext } from '../../../../context/Admin/PavilionContext';
import PavilionInformation from './PavilionInformation';
import SchedulePavilion from '../components/schedulePavilion/SchedulePavilion';
import HistoryReservationTable from '../../components/HistoryReservationTable';
import { AuthContext } from '../../../../context/AuthContext';

const Detail = () => {
    const { auth } = useContext(AuthContext);
    const can = (permission) =>
        !!(auth.permissions || []).find((element) => element === permission);

    const { pavilion_id } = useParams();

    const { pavilion, getPavilionId, loadingPavilionId } = usePavilions();

    useEffect(() => {
        getPavilion();
    }, []);

    const getPavilion = () => {
        getPavilionId(pavilion_id);
    };

    const { showModalPavilionEdit } = useContext(PavilionContext);

    console.log(pavilion);

    return (
        <div className="col-md-12">
            <DefaultContainer
                title="Pabellón"
                breadcrumbItem="Información del pabellón"
                card
            >
                <div className="row">
                    {/*<div className="col-md ">*/}
                    {/*    <h4 className="mb-4">*/}
                    {/*        Información personal del cirujano*/}
                    {/*    </h4>*/}
                    {/*</div>*/}
                    {can('admin.pavilions.update') ? (
                        <div className="col text-right">
                            <div
                                onClick={() =>
                                    showModalPavilionEdit(
                                        pavilion_id,
                                        getPavilion
                                    )
                                }
                                className="text-warning icon-pointer mx-2"
                                title="Editar"
                            >
                                Editar
                                <i className="ms-2 mdi mdi-pencil font-size-18" />
                            </div>
                        </div>
                    ) : null}
                    <div className="col-12 ">
                        <PavilionInformation pavilion={pavilion} />
                    </div>
                </div>

                {can('admin.schedule-pavilion.index') ? (
                    <SchedulePavilion pavilionId={pavilion_id} />
                ) : null}
                <div className="col-md-12 mt-4 mb-3 ">
                    <h4>Intervenciones del pabellón</h4>
                </div>
                <HistoryReservationTable
                    objects={
                        pavilion.pavilion_reservations
                            ? pavilion.pavilion_reservations
                            : []
                    }
                    tableLoaded={!loadingPavilionId}
                />
            </DefaultContainer>
        </div>
    );
};

export default Detail;

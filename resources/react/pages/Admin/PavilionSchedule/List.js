import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import { ServiceAdmin } from '../../../services/Service';
import SweetAlert from 'sweetalert2';
import { ADMIN_ROUTES } from '../../../routes/AdminRoutes';
import SchedulePavilion from './Components/SchedulePavilion';
import { useHistory } from 'react-router-dom';

const List = () => {
    const history = useHistory();

    const goBack = () => {
        let path = `/admin/pavilion-requests`;
        history;
    };
    return (
        <DefaultContainer
            title="Solicitudes de reserva"
            breadcrumbItem="Calendario pabellones"
            card
        >
            <SchedulePavilion />
            <a
                className={'btn btn-primary'}
                onClick={ADMIN_ROUTES.PAVILION_REQUEST.path}
            >
                Volver
            </a>
        </DefaultContainer>
    );
};

export default List;

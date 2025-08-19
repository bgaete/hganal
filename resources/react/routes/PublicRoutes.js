import React from 'react';
import NonAuthLayout from '../template/NonAuthLayout';
import NoAuthMiddleware from './middleware/NoAuthMiddleware';
import PreInscriptionPatient from '../pages/PreInscriptionPatient';

export const PUBLIC_ROUTES = {
    LOGIN: {
        title: 'Formulario de Pre-admisión',
        path: '/pre-inscription/:token',
        exact: true,
        component: PreInscriptionPatient,
        layout: (props) => <NonAuthLayout {...props} />,
        middleware: (props) => <NoAuthMiddleware {...props} />,
    },
};

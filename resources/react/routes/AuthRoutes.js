import React from 'react';
import Login from '../pages/Auth/Login';
import NonAuthLayout from '../template/NonAuthLayout';
import NoAuthMiddleware from './middleware/NoAuthMiddleware';
import RecoveryPassword from '../pages/Auth/recovery-password';

export const AUTH_ROUTES = {
    LOGIN: {
        title: 'Acceso Usuarios',
        path: '/login',
        exact: true,
        component: Login,
        layout: (props) => <NonAuthLayout {...props} />,
        middleware: (props) => <NoAuthMiddleware {...props} />,
    },
    SET_PASSWORD_RECOVERY: {
        title: 'Recuperar Contraseña',
        path: '/recovery-password/:token',
        exact: true,
        component: RecoveryPassword,
        layout: (props) => <NonAuthLayout {...props} />,
        middleware: (props) => <NoAuthMiddleware {...props} />,
    },
};

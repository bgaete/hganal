import React from 'react';
import AuthMiddleware from './middleware/AuthMiddleware';
import DefaultLayout from '../template/DefaultLayout';
import Dashboard from '../pages/Dashboard';
import PavilionReservation from '../pages/PavilionReservation';
import Profile from '../pages/Profile';
import PavilionBudget from '../pages/PavilionBudget';
import QuickScheduling from '../pages/QuickScheduling';

export const SHARED_ROUTES = {
    DASHBOARD: {
        title: 'Dashboard',
        path: '/',
        exact: true,
        component: Dashboard,
        layout: (props) => <DefaultLayout {...props} />,
        middleware: (props) => <AuthMiddleware {...props} />,
    },
    PAVILION_REQUEST: {
        title: 'Solicitar Pabellón',
        path: '/pavilion-reservation',
        exact: true,
        component: PavilionReservation,
        layout: (props) => <DefaultLayout {...props} />,
        middleware: (props) => <AuthMiddleware {...props} />,
    },
    QUICK_SCHEDULING: {
        title: 'Agendamiento Rápido',
        path: '/quick-scheduling',
        exact: true,
        component: QuickScheduling,
        layout: (props) => <DefaultLayout {...props} />,
        middleware: (props) => <AuthMiddleware {...props} />,
    },
    PROFILE: {
        title: 'Perfil',
        path: '/profile',
        exact: true,
        component: Profile,
        layout: (props) => <DefaultLayout {...props} />,
        middleware: (props) => <AuthMiddleware {...props} />,
    },
    SURGEON_PROFILE: {
        title: 'Perfil Medico',
        path: '/profile/surgeon',
        exact: true,
        component: Profile,
        layout: (props) => <DefaultLayout {...props} />,
        middleware: (props) => <AuthMiddleware {...props} />,
    },
    PAVILION_BUDGET: {
        title: 'Solicitudes de presupuesto',
        path: '/pavilion-budget',
        exact: true,
        component: PavilionBudget,
        layout: (props) => <DefaultLayout {...props} />,
        middleware: (props) => <AuthMiddleware {...props} />,
    },
};

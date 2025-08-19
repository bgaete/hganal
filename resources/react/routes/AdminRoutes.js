import React from 'react';

// Layouts
import DefaultLayout from '../template/DefaultLayout';

// Middleware
import AuthMiddleware from './middleware/AuthMiddleware';

// Pages - Admin
import PavilionRequest from '../pages/Admin/PavilionRequest';
import PavilionReception from '../pages/Admin/PatientReception';
import PavilionReservationToConfirmation from '../pages/Admin/PavilionReservationToConfirmation';
import SurgicalTable from '../pages/Admin/SurgicalTable';
import PavilionSchedule from '../pages/Admin/PavilionSchedule';
import Surgeons from '../pages/Admin/Surgeons';
import Assistants from '../pages/Admin/Assistants';
import Patients from '../pages/Admin/Patients';
import DetailPatient from '../pages/Admin/Patients/DetailPatient';
import Admins from '../pages/Admin/Admins';
import Holiday from '../pages/Admin/HolydayCalendar';
import Role from '../pages/Admin/Role';
import Setting from '../pages/Admin/Setting';
import DetailSurgeon from '../pages/Admin/Surgeons/DetailSurgeon';
import Clinics from '../pages/Admin/Clinics';
import DetailClinic from '../pages/Admin/Clinics/DetailClinic';
import HistoricalIntervention from '../pages/Admin/Surgeons/HistoricalIntervention';
import PavilionTable from '../pages/Admin/PavilionTable';
import PavilionBudget from '../pages/Admin/PavilionBudget';
import PavilionReservationRequest from '../pages/Admin/PavilionReservationRequest';
import Pavilions from '../pages/Admin/Pavilions';
import DetailPavilion from '../pages/Admin/Pavilions/DetailPavilion';
import Procedure from '../pages/Admin/Procedure';
import Supply from '../pages/Admin/Supplies';
import PatientRoster from '../pages/Admin/PatientRoster';
import Postoperative from '../pages/Admin/Postoperative';
import AdverseEvents from '../pages/Admin/Postoperative/AdverseEvents';
import SettingPavilionRequestAllowedMonths from '../pages/Admin/SettingPavilionRequestAllowedMonths';

const PREFIX = '/admin';
const defaultLayout = (props) => <DefaultLayout {...props} />;
const authMiddleware = (props) => <AuthMiddleware {...props} />;

export const ADMIN_ROUTES = {
    PAVILION_REQUEST: {
        title: 'Reservas',
        path: `${PREFIX}/pavilion-requests`,
        exact: true,
        component: PavilionRequest,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    PAVILION_RESERVATION_REQUEST: {
        title: 'Solicitud de pabellón',
        path: `${PREFIX}/pavilion-reservation-request`,
        exact: true,
        component: PavilionReservationRequest,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    SURGICAL_TABLE: {
        title: 'Tabla quirúrgica diaria',
        path: `${PREFIX}/surgical-table`,
        exact: true,
        component: SurgicalTable,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    PAVILION_TABLE: {
        title: 'Pabellones comprometidos',
        path: `${PREFIX}/pavilion-table`,
        exact: true,
        component: PavilionTable,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    SURGEONS: {
        title: 'Cirujanos',
        path: `${PREFIX}/surgeons`,
        exact: true,
        component: Surgeons,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    DETAIL_SURGEON: {
        title: 'Detalle del cirujano',
        path: `${PREFIX}/surgeon/detail/:surgeon_id?`,
        exact: true,
        component: DetailSurgeon,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    HISTORICAL_INTERVENTION_SURGEON: {
        title: 'Historial del cirujano',
        path: `${PREFIX}/surgeon/historical-intervention/:surgeon_id?`,
        exact: true,
        component: HistoricalIntervention,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    PAVILIONS: {
        title: 'Pabellones',
        path: `${PREFIX}/pavilions`,
        exact: true,
        component: Pavilions,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    DETAIL_PAVILION: {
        title: 'Detalle del pabellón',
        path: `${PREFIX}/pavilions/:pavilion_id?`,
        exact: true,
        component: DetailPavilion,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    CLINICS: {
        title: 'Clínicas',
        path: `${PREFIX}/clinics`,
        exact: true,
        component: Clinics,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    DETAIL_CLINICS: {
        title: 'Detalle de la clínica',
        path: `${PREFIX}/clinics/:id`,
        exact: true,
        component: DetailClinic,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    HOLIDAY_CALENDAR: {
        title: 'Días bloqueados',
        path: `${PREFIX}/holiday-calendar`,
        exact: true,
        component: Holiday,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    PATIENT_RECEPTION: {
        title: 'Recepción de pacientes',
        path: `${PREFIX}/patient-reception`,
        exact: true,
        component: PavilionReception,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    PAVILION_RESERVATION_TO_CONFIRMATION: {
        title: 'Confirmar cirugía',
        path: `${PREFIX}/reservation-to-confirmation`,
        exact: true,
        component: PavilionReservationToConfirmation,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    PROCEDURE: {
        title: 'Procedimientos',
        path: `${PREFIX}/procedures`,
        exact: true,
        component: Procedure,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    SUPPLY: {
        title: 'Insumos',
        path: `${PREFIX}/supplies`,
        exact: true,
        component: Supply,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    SETTING: {
        title: 'Configuraciones',
        path: `${PREFIX}/settings`,
        exact: true,
        component: Setting,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    SETTING_PAVILION_REQUEST_ALLOWED_MONTHS: {
        title: 'Meses permitidos',
        path: `${PREFIX}/settings/pavilion-request-allowed-months`,
        exact: true,
        component: SettingPavilionRequestAllowedMonths,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    ROLE: {
        title: 'Roles',
        path: `${PREFIX}/roles`,
        exact: true,
        component: Role,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    PATIENTS: {
        title: 'Pacientes',
        path: `${PREFIX}/patients`,
        exact: true,
        component: Patients,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    DETAIL_PATIENT: {
        title: 'Detalle del paciente',
        path: `${PREFIX}/patient/detail/:patient_id`,
        exact: true,
        component: DetailPatient,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    ASSISTANTS: {
        title: 'Asistentes',
        path: `${PREFIX}/assistants`,
        exact: true,
        component: Assistants,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    ADMINS: {
        title: 'Administradores',
        path: `${PREFIX}/admins`,
        exact: true,
        component: Admins,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    PAVILION_BUDGET: {
        title: 'Presupuesto',
        path: `${PREFIX}/pavilion-budget`,
        exact: true,
        component: PavilionBudget,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    PATIENT_ROSTER: {
        title: 'Planilla de pacientes',
        path: `${PREFIX}/patient-roster`,
        exact: true,
        component: PatientRoster,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    POSTOPERATIVE: {
        title: 'Recuperación',
        path: `${PREFIX}/postoperative`,
        exact: true,
        component: Postoperative,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
    POSTOPERATIVE_ADVERSE_EVENTS: {
        title: 'Eventos adversos',
        path: `${PREFIX}/postoperative/adverse-events/:postoperativeId`,
        exact: true,
        component: AdverseEvents,
        layout: defaultLayout,
        middleware: authMiddleware,
    },
};

const URL_BASE = window.location.origin;
const API_PATH = 'api';
const API_VERSION = 'v1';

const FULL_URL = `${URL_BASE}/${API_PATH}/${API_VERSION}`;

const getFullPath = () => {
    return `${FULL_URL}/`;
};

export const ServiceAuth = {
    LOGIN: getFullPath() + 'auth/login',
    CHECK_TOKEN: getFullPath() + 'auth/check-token',
    SEND_TOKEN_RECOVERY_PASSWORD:
        getFullPath() + 'auth/send-token-recovery-password',
    CHECK_TOKEN_RECOVERY_PASSWORD:
        getFullPath() + 'auth/check-token-recovery-password',
    SET_NEW_PASSWORD: getFullPath() + 'auth/set-new-password',
    CHANGE_PASSWORD: getFullPath() + 'auth/set-change-password',
};

export const ServiceAssistant = {
    SURGEONS: getFullPath() + 'assistants/surgeons',
};

export const ServicePatient = {
    INDEX: getFullPath() + 'patients',
    STORE: getFullPath() + 'patients/store',
    UPDATE: getFullPath() + 'patients/update',
};

export const ServiceSurgeon = {
    DASHBOARD: {
        COUNTER: getFullPath() + 'surgeon/dashboard/counter',
        RESERVATIONS: getFullPath() + 'surgeon/dashboard/reservations',
        RESERVATIONS_CHART:
            getFullPath() + 'surgeon/dashboard/reservation-chart',
    },
};

export const ServicePublicPatient = {
    PATIENT_RECEPTION_PRE_INSCRIPTION: {
        BY_TOKEN: getFullPath() + 'patient-reception-pre-inscription/:token',
        STORE: getFullPath() + 'patient-reception-pre-inscription',
    },
};

export const ServiceAdmin = {
    PAVILION_RESERVATION_REQUEST: {
        RESOURCES: getFullPath() + 'pavilion-reservations/resources',
        PAVILION_SCHEDULES_WEEKLY:
            getFullPath() + 'pavilion-reservations/pavilion-schedules-weekly',
        SURGEON_TEAM_BY_SURGEON_ID:
            getFullPath() + 'pavilion-reservations/surgeon-team-by-surgeon-id',
        FIND_PATIENT_BY_ID_NUMBER:
            getFullPath() + 'pavilion-reservations/find-patient-by-id-number',
        FIND_SURGEON_BY_ID_NUMBER:
            getFullPath() + 'pavilion-reservations/find-surgeon-by-id-number',
        STORE: getFullPath() + 'admin/pavilion-reservation-request/store',
        GET_CLINICAL_SAMPLES:
            getFullPath() +
            'pavilion-reservations/get-recommended-minimum-clinical-samples',
        VERIFICATION: {
            CALCULATE_TIME_BOX:
                getFullPath() +
                'pavilion-reservations/verification/calculate-time-box',
            DISCOUNT_AMBULATORY:
                getFullPath() +
                'pavilion-reservations/verification/discount-ambulatory',
            DISCOUNT_ANESTHESIA:
                getFullPath() +
                'pavilion-reservations/verification/discount-anesthesia',
            DISCOUNT_ROOM:
                getFullPath() +
                'pavilion-reservations/verification/discount-room',
            CALCULE_PRICE:
                getFullPath() + 'pavilion-reservations/verification/totals',
        },
    },
    PAVILION_RESERVATION: {
        INDEX: getFullPath() + 'admin/pavilion-reservations',
        GET_PAVILION_RESERVATION_ACCEPT:
            getFullPath() +
            'admin/pavilion-reservations/get-pavilion-reservation-accept',
        ACTIVATE: getFullPath() + 'admin/pavilion-reservations/activate',
        ACCEPT: getFullPath() + 'admin/pavilion-reservations/accept',
        GET_PAVILION_RESERVATION:
            getFullPath() + 'admin/pavilion-reservations/get/:id',
        REJECT: getFullPath() + 'admin/pavilion-reservations/reject',
        CANCEL: getFullPath() + 'admin/pavilion-reservations/cancel',
        MARK_AS_PAID:
            getFullPath() + 'admin/pavilion-reservations/mark-as-paid',
        UPDATE: getFullPath() + 'admin/pavilion-reservations/update',
        SET_ANESTHETIST: getFullPath() + 'admin/pavilion-reservations/set-anesthetist',
    },
    SURGEONS: {
        INDEX: getFullPath() + 'admin/surgeons',
        STORE: getFullPath() + 'admin/surgeons',
        SHOW: getFullPath() + 'admin/surgeons/:id',
        INTERVENTIONS:
            getFullPath() + 'admin/surgeons/intervention/:surgeon_id',
        UPDATE: getFullPath() + 'admin/surgeons/:id',
        DESTROY: getFullPath() + 'admin/surgeons/:id',
        EXPORT: getFullPath() + 'admin/surgeons/export',
        STAFF_ANESTHETIST: getFullPath() + 'admin/surgeons/staff_anesthetist',
    },

    DISCOUNT_SURGEON_PROCEDURES: {
        INDEX: getFullPath() + 'admin/discount-surgeon-procedure/:surgeonId',
        STORE:
            getFullPath() + 'admin/discount-surgeon-procedure/store/:surgeonId',
        EDIT:
            getFullPath() + 'admin/discount-surgeon-procedure/edit/:discountId',
        UPDATE:
            getFullPath() +
            'admin/discount-surgeon-procedure/update/:discountId',
        DESTROY: getFullPath() + 'admin/discount-surgeon-procedure/:id',
    },

    PATIENTS: {
        INDEX: getFullPath() + 'admin/patients',
        STORE: getFullPath() + 'admin/patients',
        SHOW: getFullPath() + 'admin/patients/:id',
        UPDATE: getFullPath() + 'admin/patients/:id',
        DESTROY: getFullPath() + 'admin/patients/:id',
        EXPORT: getFullPath() + 'admin/patients/export',
    },

    CLINICS: {
        INDEX: getFullPath() + 'admin/clinics',
        STORE: getFullPath() + 'admin/clinics',
        SHOW: getFullPath() + 'admin/clinics/:id',
        UPDATE: getFullPath() + 'admin/clinics/:id',
        GET_PAVILION_BY_CLINIC: getFullPath() + 'admin/clinics/pavilions/:id',
        GET_BY_SURGEON: getFullPath() + 'admin/surgeons/:id',
        DESTROY: getFullPath() + 'admin/clinics/:id',
        EXPORT: getFullPath() + 'admin/clinics/export',
    },

    PATIENT_RECEPTION: {
        INDEX: getFullPath() + 'admin/patient-reception/:reservation_status',
        STORE: getFullPath() + 'admin/patient-reception',
        SHOW: getFullPath() + 'admin/patient-reception/:id/show',
        UPDATE: getFullPath() + 'admin/patient-reception/:id',
        DESTROY: getFullPath() + 'admin/patient-reception/:id',
        EXPORT: getFullPath() + 'admin/patient-reception/export',
    },

    PAVILION_REQUEST_TO_CONFIRM: {
        INDEX:
            getFullPath() +
            'admin/pavilion_reservation_to_confirmation/:reservation_status',
        PROCEDURES:
            getFullPath() +
            'admin/pavilion_reservation_to_confirmation/get/procedures',
        STORE: getFullPath() + 'admin/pavilion_reservation_to_confirmation',
        SHOW: getFullPath() + 'admin/pavilion_reservation_to_confirmation/:id',
        UPDATE:
            getFullPath() + 'admin/pavilion_reservation_to_confirmation/:id',
        DESTROY:
            getFullPath() + 'admin/pavilion_reservation_to_confirmation/:id',
        EXPORT:
            getFullPath() + 'admin/pavilion_reservation_to_confirmation/export',
    },

    DASHBOARD: {
        COUNTER: getFullPath() + 'admin/dashboard/counter',
        RESERVATION_PAID_MONTH: getFullPath() + 'admin/dashboard/reservation-paid-month',
        RESERVATIONS_BY_CLINIC: getFullPath() + 'admin/dashboard/reservations-by-clinic',
    },
    ASSISTANTS: {
        INDEX: getFullPath() + 'admin/assistants',
        PERMISSIONS: getFullPath() + 'admin/assistants/get/permissions',
        STORE: getFullPath() + 'admin/assistants',
        SAVE_SURGEON: getFullPath() + 'admin/assistants/save-surgeon',
        SHOW: getFullPath() + 'admin/assistants/:id',
        UPDATE: getFullPath() + 'admin/assistants/:id',
        DESTROY: getFullPath() + 'admin/assistants/:id',
    },

    SURGEON_ASSISTANT: {
        INDEX: getFullPath() + 'admin/surgeon-assistant',
    },

    ADMINS: {
        INDEX: getFullPath() + 'admin/admins',
        STORE: getFullPath() + 'admin/admins',
        SHOW: getFullPath() + 'admin/admins/:id',
        UPDATE: getFullPath() + 'admin/admins/:id',
        DESTROY: getFullPath() + 'admin/admins/:id',
    },
    HOLIDAY_CALENDAR: {
        INDEX: getFullPath() + 'admin/holiday_calendars',
        STORE: getFullPath() + 'admin/holiday_calendars',
        SHOW: getFullPath() + 'admin/holiday_calendars/:id',
        UPDATE: getFullPath() + 'admin/holiday_calendars/:id',
        DESTROY: getFullPath() + 'admin/holiday_calendars/:id',
    },
    PROCEDURE: {
        INDEX: getFullPath() + 'admin/procedures',
        STORE: getFullPath() + 'admin/procedures',
        SHOW: getFullPath() + 'admin/procedures/:id',
        CREATE: getFullPath() + 'admin/procedures/create',
        EDIT: getFullPath() + 'admin/procedures/:id/edit',
        UPDATE: getFullPath() + 'admin/procedures/:id',
        DESTROY: getFullPath() + 'admin/procedures/:id',
        SET_DEFAULT_BIOPSY: getFullPath() + 'admin/procedures/default_biopsy',
        ACTIVE: getFullPath() + 'admin/procedures/active',
    },
    SUPPLY: {
        INDEX: getFullPath() + 'admin/supplies',
        STORE: getFullPath() + 'admin/supplies',
        SHOW: getFullPath() + 'admin/supplies/:id',
        CREATE: getFullPath() + 'admin/supplies/create',
        EDIT: getFullPath() + 'admin/supplies/:id/edit',
        UPDATE: getFullPath() + 'admin/supplies/:id',
        DESTROY: getFullPath() + 'admin/supplies/:id',
        ACTIVE: getFullPath() + 'admin/supplies/active',
    },
    SETTING: {
        INDEX: getFullPath() + 'admin/settings',
        STORE: getFullPath() + 'admin/settings',
        SHOW: getFullPath() + 'admin/settings/:id',
        UPDATE: getFullPath() + 'admin/settings/:id',
    },
    ROLE: {
        INDEX: getFullPath() + 'admin/roles',
        STORE: getFullPath() + 'admin/roles',
        SHOW: getFullPath() + 'admin/roles/:id',
        PERMISSIONS: getFullPath() + 'admin/roles/get-all-permissions',
        UPDATE: getFullPath() + 'admin/roles/:id',
        DESTROY: getFullPath() + 'admin/roles/:id',
    },
    ACADEMIC_BACKGROUND: {
        INDEX:
            getFullPath() + 'admin/academic-backgrounds/by-surgeon/:surgeonId',
        STORE: getFullPath() + 'admin/academic-backgrounds',
        SHOW: getFullPath() + 'admin/academic-backgrounds/:id',
        UPDATE: getFullPath() + 'admin/academic-backgrounds/:id',
        DESTROY: getFullPath() + 'admin/academic-backgrounds/:id',
    },
    WORK_EXPERIENCE: {
        INDEX: getFullPath() + 'admin/work-experiences/by-surgeon/:surgeonId',
        STORE: getFullPath() + 'admin/work-experiences',
        SHOW: getFullPath() + 'admin/work-experiences/:id',
        UPDATE: getFullPath() + 'admin/work-experiences/:id',
        DESTROY: getFullPath() + 'admin/work-experiences/:id',
    },
    SURGICAL_TABLE: {
        GET_BY_DATE:
            getFullPath() + 'admin/surgical-table/get_surgical_table_by_date',
        DOWNLOAD: getFullPath() + 'admin/surgical-table/download',
    },
    SCHEDULE_BLOCK: {
        INDEX: getFullPath() + 'admin/schedule-block',
        STORE: getFullPath() + 'admin/schedule-block/store',
        DELETE: getFullPath() + 'admin/schedule-block/delete',
    },
    SCHEDULE_PAVILION_RESERVATION: {
        INDEX: getFullPath() + 'admin/schedule-pavilion-reservation',
        GET_SCHEDULE:
            getFullPath() + 'admin/schedule-pavilion-reservation/get-schedule',
        GET_SCHEDULE_RANGE_DATE:
            getFullPath() +
            'admin/schedule-pavilion-reservation/get-schedule-range-date',
        STORE: getFullPath() + 'admin/schedule-pavilion-reservation/store',
        DELETE: getFullPath() + 'admin/schedule-pavilion-reservation/delete',
    },
    PAVILION: {
        INDEX: getFullPath() + 'admin/pavilions',
        SHOW: getFullPath() + 'admin/pavilions/:id',
        STORE: getFullPath() + 'admin/pavilions',
        UPDATE: getFullPath() + 'admin/pavilions/:id',
        DESTROY: getFullPath() + 'admin/pavilions/:id',
        SCHEDULE_PAVILION: {
            INDEX: getFullPath() + 'admin/schedule-pavilion/:id',
            STORE: getFullPath() + 'admin/schedule-pavilion/store',
            DELETE: getFullPath() + 'admin/schedule-pavilion/delete',
        },
    },
    PAVILION_TABLE: {
        GET_BY_MONTH:
            getFullPath() + 'admin/pavilion-table/get_pavilion_table_by_month',
        GET_BY_WEEK:
            getFullPath() + 'admin/pavilion-table/get_pavilion_table_by_week',
        GET_BY_DAY:
            getFullPath() + 'admin/pavilion-table/get_pavilion_table_by_day',
        DOWNLOAD_MONTH:
            getFullPath() + 'admin/pavilion-table/download_export_month',
        DOWNLOAD_WEEK:
            getFullPath() + 'admin/pavilion-table/download_export_week',
        DOWNLOAD_DAY:
            getFullPath() + 'admin/pavilion-table/download_export_day',
    },
    SURGEON_TEAM: {
        INDEX: getFullPath() + 'admin/surgeon-team/by-surgeon/:surgeonId',
        STORE: getFullPath() + 'admin/surgeon-team',
        SHOW: getFullPath() + 'admin/surgeon-team/:id',
        UPDATE: getFullPath() + 'admin/surgeon-team/:id',
        DESTROY: getFullPath() + 'admin/surgeon-team/:id',
    },
};

export const ServicePavilionReservation = {
    RESOURCES: getFullPath() + 'pavilion-reservations/resources',
    PAVILION_SCHEDULES_WEEKLY:
        getFullPath() + 'pavilion-reservations/pavilion-schedules-weekly',
    SURGEON_TEAM_BY_SURGEON_ID:
        getFullPath() + 'pavilion-reservations/surgeon-team-by-surgeon-id',
    FIND_PATIENT_BY_ID_NUMBER:
        getFullPath() + 'pavilion-reservations/find-patient-by-id-number',
    FIND_SURGEON_BY_ID_NUMBER:
        getFullPath() + 'pavilion-reservations/find-surgeon-by-id-number',
    STORE: getFullPath() + 'pavilion-reservations/store',
    SCHEDULE_PAVILION_RESERVATION: {
        INDEX: getFullPath() + 'admin/schedule-pavilion-reservation',
    },
    GET_CLINICAL_SAMPLES:
        getFullPath() +
        'pavilion-reservations/get-recommended-minimum-clinical-samples',
    VERIFICATION: {
        CALCULATE_TIME_BOX:
            getFullPath() +
            'pavilion-reservations/verification/calculate-time-box',
        DISCOUNT_AMBULATORY:
            getFullPath() +
            'pavilion-reservations/verification/discount-ambulatory',
        DISCOUNT_ANESTHESIA:
            getFullPath() +
            'pavilion-reservations/verification/discount-anesthesia',
        DISCOUNT_ROOM:
            getFullPath() + 'pavilion-reservations/verification/discount-room',
        CALCULE_PRICE:
            getFullPath() + 'pavilion-reservations/verification/totals',
    },
};

export const ServicePavilionBudget = {
    RESOURCES: getFullPath() + 'pavilion-budget/resources',
    FIND_PATIENT_BY_ID_NUMBER:
        getFullPath() + 'pavilion-budget/find-patient-by-id-number',
    FIND_SURGEON_BY_ID_NUMBER:
        getFullPath() + 'pavilion-budget/find-surgeon-by-id-number',
    STORE: getFullPath() + 'pavilion-budget/store',
    STORE_OTHER_USER: getFullPath() + 'pavilion-budget/store-other-user',
    SEND_EMAIL: getFullPath() + 'pavilion-budget/send-email',
    DOWNLOAD: getFullPath() + 'pavilion-budget/download',
    VALIDATION_EMAIL: getFullPath() + 'pavilion-budget/validate/:email',
    VERIFICATION: {
        CALCULATE_TIME_BOX:
            getFullPath() + 'pavilion-budget/verification/calculate-time-box',
        DISCOUNT_AMBULATORY:
            getFullPath() + 'pavilion-budget/verification/discount-ambulatory',
        DISCOUNT_ANESTHESIA:
            getFullPath() + 'pavilion-budget/verification/discount-anesthesia',
        DISCOUNT_ROOM:
            getFullPath() + 'pavilion-budget/verification/discount-room',
        TOTALS: getFullPath() + 'pavilion-budget/verification/totals',
    },
};

export const ServiceVerification = {
    DISCOUNT_ANESTHESIA:
        getFullPath() +
        'pavilion-reservations/verification/discount-anesthesia',
    DISCOUNT_ROOM:
        getFullPath() + 'pavilion-reservations/verification/discount-room',
    DISCOUNT_AMBULATORY:
        getFullPath() +
        'pavilion-reservations/verification/discount-ambulatory',
    TOTALS: getFullPath() + 'pavilion-reservations/verification/totals',
};


export const ServicePatientRoster = {
    INDEX: getFullPath() + 'admin/patient-rosters/:date',
    EXPORT_EXCEL: getFullPath() + 'admin/patient-rosters/export/:date/excel',
    EXPORT_PDF: getFullPath() + 'admin/patient-rosters/export/:date/pdf',
}

export const ServicePostoperative = {
    INDEX: getFullPath() + 'admin/postoperatives/:date',
    DISCHARGE: getFullPath() + 'admin/postoperatives/discharge',
    ADVERSE_EVENTS: {
        INDEX: getFullPath() + 'admin/postoperatives/adverse-events/:postoperativeId',
        STORE: getFullPath() + 'admin/postoperatives/adverse-events/store',
        UPDATE: getFullPath() + 'admin/postoperatives/adverse-events/update/:id',
    }
}

export const ServiceSettingPavilionRequestAllowedMonths = {
    INDEX: getFullPath() + 'admin/setting-pavilion-request-allowed-months',
    ADD_MONTH: getFullPath() + 'admin/setting-pavilion-request-allowed-months/add',
    REMOVE_MONTH: getFullPath() + 'admin/setting-pavilion-request-allowed-months/remove',
}

export const ServicePavilionReservationRequest = {
    EXPORT_EXCEL: getFullPath() + 'admin/schedule-pavilion-reservation/export/excel',
}


// paramUrl(params: object, url: string) {
//     Object.keys(params)
//         .forEach((item, key) => {
//             if (key === 0) {
//                 url += '?';
//             } else {
//                 url += '&';
//             }
//             url += item + '=' + params[item]
//         });
//     return url
// }

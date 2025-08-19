export const steps = [
    {
        id: 1,
        tag: 'STEP_SURGEON',
        title: 'Datos del cirujano',
        description: 'Seleccione el cirujano encargado en la intervención.',
    },
    {
        id: 2,
        tag: 'STEP_PROCEDURE',
        title: 'Selección de procedimientos',
        description: 'Seleccione los procedimientos a realizar.',
    },
    {
        id: 0,
        tag: 'STEP_SUPPLY',
        title: 'Insumos',
        description: 'Seleccione los insumos de la intervención intervención.',
    },
    {
        id: 3,
        tag: 'STEP_PATIENT',
        title: 'Datos del paciente',
        description: 'Ingrese los datos del paciente.',
    },
    {
        id: 4,
        tag: 'STEP_OTHER_INFO',
        title: 'Información adicional',
        description: 'Indique la información adicional requerida.',
    },

    {
        id: 5,
        tag: 'STEP_SCHEDULE',
        title: 'Selección de fecha',
        description:
            'Seleccione la fecha para que se le pueda asignar un pabellon.',
    },
    {
        id: 6,
        tag: 'STEP_REQUEST',
        title: 'Selección de fecha de solicitud',
        description:
            'Seleccione una fecha tentativa para la solicitud de un pabellón.',
    },
    {
        id: 7,
        tag: 'STEP_CONFIRMATION',
        title: 'Paso de confirmación',
        description: null,
    },
    {
        id: 8,
        tag: 'STEP_TEAM_SELECTION',
        title: 'Datos del equipo',
        description:
            'Seleccione el equipo médico que va a participar en la intervención.',
    },
];

export const STEP_SURGEON = 'STEP_SURGEON';
export const STEP_PROCEDURE = 'STEP_PROCEDURE';
export const STEP_SUPPLY = 'STEP_SUPPLY';
export const STEP_REQUEST = 'STEP_REQUEST';
export const STEP_SCHEDULE = 'STEP_SCHEDULE';
export const STEP_PATIENT = 'STEP_PATIENT';
export const SURGEON_INFORMATION = 'SURGEON_INFORMATION';
export const STEP_TEAM_SELECTION = 'STEP_TEAM_SELECTION';
export const STEP_CONFIRMATION = 'STEP_CONFIRMATION';
export const STEP_OTHER_INFO = 'STEP_OTHER_INFO';

import {
    SET_LIST,
    HIDE_MODAL_CLINIC_CREATE,
    HIDE_MODAL_CLINIC_EDIT,
    SHOW_MODAL_CLINIC_CREATE,
    SHOW_MODAL_CLINIC_EDIT,
} from './types';

const ClinicReducer = (state, action) => {
    switch (action.type) {
        // Actualiza la lista seleccionada
        case SET_LIST:
            return {
                ...state,
                selectedList: action.payload,
            };

        // Muestra el modal para crear clínica
        case SHOW_MODAL_CLINIC_CREATE:
            return {
                ...state,
                showingModalClinicCreate: true,
                onSuccessClinicCreate: action.payload?.onSuccessClinicCreate || null,
            };

        // Oculta el modal para crear clínica
        case HIDE_MODAL_CLINIC_CREATE:
            return {
                ...state,
                showingModalClinicCreate: false,
            };

        // Muestra el modal para editar clínica
        case SHOW_MODAL_CLINIC_EDIT:
            return {
                ...state,
                showingModalClinicEdit: true,
                clinicId: action.payload?.clinicId || null,
                onSuccessClinicEdit: action.payload?.onSuccessClinicEdit || null,
            };

        // Oculta el modal para editar clínica
        case HIDE_MODAL_CLINIC_EDIT:
            return {
                ...state,
                showingModalClinicEdit: false,
                clinicId: null,
            };

        // Retorna el estado por defecto si la acción no es reconocida
        default:
            return state;
    }
};

export default ClinicReducer;

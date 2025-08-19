import {
    SHOW_MODAL_PATIENT_CREATE,
    HIDE_MODAL_PATIENT_CREATE,
    SHOW_MODAL_PATIENT_EDIT,
    HIDE_MODAL_PATIENT_EDIT,
} from './types';

export default (state, action) => {
    switch (action.type) {
        case SHOW_MODAL_PATIENT_CREATE:
            return {
                ...state,
                showingModalPatientCreate: true,
                onSuccessPatientCreate: action.payload.onSuccessPatientCreate,
            };

        case HIDE_MODAL_PATIENT_CREATE:
            return {
                ...state,
                showingModalPatientCreate: false,
            };

        case SHOW_MODAL_PATIENT_EDIT:
            return {
                ...state,
                showingModalPatientEdit: true,
                patientId: action.payload.patientId,
                onSuccessPatientEdit: action.payload.onSuccessPatientEdit,
            };
        case HIDE_MODAL_PATIENT_EDIT:
            return {
                ...state,
                showingModalPatientEdit: false,
                patientId: '',
            };

        default:
            return state;
    }
};

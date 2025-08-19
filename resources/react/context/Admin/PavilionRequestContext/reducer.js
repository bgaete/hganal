import {
    SET_PAVILION_RESERVATION,
    SET_SELECTED_PAVILION_RESERVATION,
    SET_STEP,
    SET_FILTERS,
    SET_LOADING,
    SET_SELECTED_RESERVATION,
} from './types';

export default (state, action) => {
    switch (action.type) {
        case SET_STEP:
            return {
                ...state,
                selectedStep: state.steps.find((s) => s.tag === action.payload),
            };
        case SET_PAVILION_RESERVATION:
            return {
                ...state,
                pavilionReservations: action.payload,
            };
        case SET_SELECTED_PAVILION_RESERVATION:
            return {
                ...state,
                selectedPavilionReservation: action.payload,
            };
        case SET_FILTERS:
            return {
                ...state,
                filters: action.payload,
            };

        case SET_SELECTED_RESERVATION:
            return {
                ...state,
                selectedReservation: action.payload,
            };

        case SET_LOADING:
            return {
                ...state,
                loadingSchedulePavilion: action.payload,
            };

        default:
            return state;
    }
};

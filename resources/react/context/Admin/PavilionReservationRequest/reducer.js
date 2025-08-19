import {
    SET_PAVILIONS,
    SET_PROCEDURES,
    SET_ROOMS,
    SET_PRICES,
    SET_PROCEDURE_CATEGORIES,
    SET_SCHEDULE_EVENTS,
    SET_SELECTED_ROOM,
    SET_SELECTED_EVENT,
    SET_SELECTED_PATIENT,
    SET_SELECTED_PAVILION,
    SET_SELECTED_PROCEDURES,
    SET_STEP,
    SET_SELECTED_OTHER_INFO,
    SET_CALENDAR_DATE,
    SET_REQUEST_TYPE,
    SET_SELECTED_SURGEON,
    SET_SUPPLIES,
    SET_SELECTED_SUPPLIES,
} from './types';
import {
    SET_SELECTED_ADDITIONAL_SURGEON_TEAMS,
    SET_SELECTED_SURGEON_TEAMS,
    SET_SURGEON_TEAMS,
} from '../../PavilionReservation/types';

export default (state, action) => {
    switch (action.type) {
        case SET_STEP:
            return {
                ...state,
                selectedStep: state.steps.find((s) => s.tag === action.payload),
            };

        case SET_PAVILIONS:
            return {
                ...state,
                pavilions: action.payload,
            };
        case SET_REQUEST_TYPE:
            return {
                ...state,
                requestType: action.payload,
            };
        case SET_PROCEDURES:
            return {
                ...state,
                procedures: action.payload,
            };
        case SET_SUPPLIES:
            return {
                ...state,
                supplies: action.payload,
            };
        case SET_ROOMS:
            return {
                ...state,
                rooms: action.payload,
            };
        case SET_PRICES:
            return {
                ...state,
                prices: action.payload,
            };
        case SET_SELECTED_ROOM:
            return {
                ...state,
                selectedRoom: action.payload,
            };
        case SET_PROCEDURE_CATEGORIES:
            return {
                ...state,
                proceduresCategories: action.payload,
            };
        case SET_SELECTED_PROCEDURES:
            return {
                ...state,
                selectedProcedures: action.payload,
            };
        case SET_SELECTED_SUPPLIES:
            return {
                ...state,
                selectedSupplies: action.payload,
            };
        case SET_SELECTED_PAVILION:
            return {
                ...state,
                selectedPavilion: action.payload,
            };
        case SET_SELECTED_EVENT:
            return {
                ...state,
                selectedEvent: action.payload,
            };
        case SET_SCHEDULE_EVENTS:
            return {
                ...state,
                scheduleEvents: action.payload,
            };
        case SET_SELECTED_PATIENT:
            return {
                ...state,
                selectedPatient: action.payload,
            };
        case SET_SELECTED_SURGEON:
            return {
                ...state,
                selectedSurgeon: action.payload,
            };
        case SET_SURGEON_TEAMS:
            return {
                ...state,
                surgeonTeams: action.payload,
            };
        case SET_SELECTED_SURGEON_TEAMS:
            return {
                ...state,
                selectedSurgeonTeams: action.payload,
            };
        case SET_SELECTED_ADDITIONAL_SURGEON_TEAMS:
            return {
                ...state,
                selectedAdditionalSurgeonTeams: action.payload,
            };
        case SET_SELECTED_OTHER_INFO:
            return {
                ...state,
                selectedOtherInfo: action.payload,
            };
        case SET_CALENDAR_DATE:
            return {
                ...state,
                calendarDate: action.payload,
            };
        default:
            return state;
    }
};

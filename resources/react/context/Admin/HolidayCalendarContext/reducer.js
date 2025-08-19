import {
    SHOW_MODAL_HOLIDAY_CALENDAR_CREATE,
    HIDE_MODAL_HOLIDAY_CALENDAR_CREATE,
    SHOW_MODAL_HOLIDAY_CALENDAR_EDIT,
    HIDE_MODAL_HOLIDAY_CALENDAR_EDIT,
} from './types';

export default (state, action) => {
    switch (action.type) {
        case SHOW_MODAL_HOLIDAY_CALENDAR_CREATE:
            return {
                ...state,
                showingModalHolidayCalendarCreate: true,
                onSuccessHolidayCalendarCreate:
                    action.payload.onSuccessHolidayCalendarCreate,
            };

        case HIDE_MODAL_HOLIDAY_CALENDAR_CREATE:
            return {
                ...state,
                showingModalHolidayCalendarCreate: false,
            };

        case SHOW_MODAL_HOLIDAY_CALENDAR_EDIT:
            return {
                ...state,
                showingModalHolidayCalendarEdit: true,
                holidayCalendarId: action.payload.holidayCalendarId,
                onSuccessHolidayCalendarEdit:
                    action.payload.onSuccessHolidayCalendarEdit,
            };
        case HIDE_MODAL_HOLIDAY_CALENDAR_EDIT:
            return {
                ...state,
                showingModalHolidayCalendarEdit: false,
                holidayCalendarId: '',
            };

        default:
            return state;
    }
};

import React, { createContext, useReducer } from 'react';

import HolidayCalendarReducer from './reducer';

import {
    SHOW_MODAL_HOLIDAY_CALENDAR_CREATE,
    HIDE_MODAL_HOLIDAY_CALENDAR_CREATE,
    SHOW_MODAL_HOLIDAY_CALENDAR_EDIT,
    HIDE_MODAL_HOLIDAY_CALENDAR_EDIT,
} from './types';

export const HolidayCalendarContext = createContext(null);

const HolidayCalendarProvider = (props) => {
    const initialState = {
        holidayCalendarId: null,
        showingModalHolidayCalendarCreate: false,
        showingModalHolidayCalendarEdit: false,
        onSuccessHolidayCalendarCreate: null,
        onSuccessHolidayCalendarEdit: null,
    };

    const [state, dispatch] = useReducer(HolidayCalendarReducer, initialState);

    const showModalHolidayCalendarCreate = (
        onSuccessHolidayCalendarCreate = null
    ) => {
        dispatch({
            type: SHOW_MODAL_HOLIDAY_CALENDAR_CREATE,
            payload: {
                onSuccessHolidayCalendarCreate: onSuccessHolidayCalendarCreate,
            },
        });
    };

    const hideModalHolidayCalendarCreate = () => {
        dispatch({
            type: HIDE_MODAL_HOLIDAY_CALENDAR_CREATE,
        });
    };

    const showModalHolidayCalendarEdit = (
        holidayCalendarId,
        onSuccessHolidayCalendarEdit = null
    ) => {
        dispatch({
            type: SHOW_MODAL_HOLIDAY_CALENDAR_EDIT,
            payload: {
                holidayCalendarId: holidayCalendarId,
                onSuccessHolidayCalendarEdit: onSuccessHolidayCalendarEdit,
            },
        });
    };

    const hideModalHolidayCalendarEdit = () => {
        dispatch({
            type: HIDE_MODAL_HOLIDAY_CALENDAR_EDIT,
        });
    };

    return (
        <HolidayCalendarContext.Provider
            value={{
                holidayCalendarId: state.holidayCalendarId,
                showingModalHolidayCalendarCreate:
                    state.showingModalHolidayCalendarCreate,
                showModalHolidayCalendarCreate,
                hideModalHolidayCalendarCreate,
                showingModalHolidayCalendarEdit:
                    state.showingModalHolidayCalendarEdit,
                showModalHolidayCalendarEdit,
                hideModalHolidayCalendarEdit,
                onSuccessHolidayCalendarCreate:
                    state.onSuccessHolidayCalendarCreate,
                onSuccessHolidayCalendarEdit:
                    state.onSuccessHolidayCalendarEdit,
            }}
        >
            {props.children}
        </HolidayCalendarContext.Provider>
    );
};
export default HolidayCalendarProvider;

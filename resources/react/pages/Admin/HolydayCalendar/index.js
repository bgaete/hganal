import React from 'react';
import List from './List';
import ModalCreateHolidayCalendar from './components/ModalCreateHolidayCalendar';
import ModalEditHolidayCalendar from './components/ModalEditHolidayCalendar';
import HolidayCalendarProvider from '../../../context/Admin/HolidayCalendarContext';

const HolidayCalendars = () => {
    return (
        <HolidayCalendarProvider>
            <List />
            <ModalCreateHolidayCalendar />
            <ModalEditHolidayCalendar />
        </HolidayCalendarProvider>
    );
};

export default HolidayCalendars;

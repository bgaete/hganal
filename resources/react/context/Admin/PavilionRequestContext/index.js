import React, { createContext, useContext, useEffect, useReducer } from 'react';
import reducer from './reducer';
import { steps } from './data';
import {
    SET_STEP,
    SET_FILTERS,
    SET_PAVILION_RESERVATION,
    SET_SELECTED_PAVILION_RESERVATION,
    SET_LOADING,
    SET_SELECTED_RESERVATION,
} from './types';
import moment from 'moment';
import useSchedulePavilionReservationEvents from '../../../hooks/useSchedulePavilionReservationEvents';
import { set } from 'date-fns';

export const PavilionRequestContext = createContext(null);

// Funciones para obtener fechas por defecto corregidas
const getFirstDayOfCurrentMonth = () => {
    const now = new Date();
    // Siempre el día 1 del mes actual, sin importar en qué día estemos
    return new Date(now.getFullYear(), now.getMonth(), 1);
};

const getLastDayOfNextMonth = () => {
    const now = new Date();
    // Ir al mes siguiente al actual (mes actual + 1)
    const nextMonth = now.getMonth() + 1;
    const year = nextMonth > 11 ? now.getFullYear() + 1 : now.getFullYear();
    const monthIndex = nextMonth > 11 ? 0 : nextMonth;

    // Obtener el primer día del mes después del siguiente
    const firstDayOfMonthAfterNext = new Date(year, monthIndex + 1, 1);
    // Restar un día para obtener el último día del mes siguiente
    return new Date(firstDayOfMonthAfterNext.getTime() - 24 * 60 * 60 * 1000);
};

const formatDateForContext = (date) => {
    return moment(date).format('YYYY-MM-DD');
};

const PavilionRequestProvider = (props) => {
    const { pavilionReservationsResponse, postAllPavilionReservation, getAllPavilionReservation} = useSchedulePavilionReservationEvents();

    // Estado inicial con fechas corregidas
    const initialState = {
        steps: steps,
        filters: {
            // Cambio principal: fechas por defecto corregidas
            start_date: formatDateForContext(getFirstDayOfCurrentMonth()),
            end_date: formatDateForContext(getLastDayOfNextMonth()),
            clinic_id: 'ALL',
            type: 'ALL', // Cambiado de 'CREATED' a 'ALL' para mostrar todas por defecto
            is_paid: 'ALL',
        },
        selectedReservation: null,
        pavilionReservations: [],
        selectedPavilionReservation: [],
        loadingSchedulePavilion: false,
        selectedStep: steps[0],
    };

    const [state, dispatch] = useReducer(reducer, initialState);

    const setStep = (step) => {
        dispatch({ type: SET_STEP, payload: step });
    };

    const setFilters = (filter) => {
        dispatch({ type: SET_FILTERS, payload: filter });
    };

    const setPavilionReservations = (pavilionReservations) => {
        dispatch({ type: SET_PAVILION_RESERVATION, payload: pavilionReservations });
    };

    const setLoadingSchedulePavilion = (loading) => {
        dispatch({ type: SET_LOADING, payload: loading });
    };

    const setSelectedReservation = (reservation) => {
        dispatch({ type: SET_SELECTED_RESERVATION, payload: reservation });
    };

    const setSelectedPavilionReservations = (pavilion) => {
        dispatch({ type: SET_SELECTED_PAVILION_RESERVATION, payload: pavilion });
    };

    // Función para resetear filtros a valores por defecto
    const resetFiltersToDefault = () => {
        const defaultFilters = {
            start_date: formatDateForContext(getFirstDayOfCurrentMonth()),
            end_date: formatDateForContext(getLastDayOfNextMonth()),
            clinic_id: 'ALL',
            type: 'ALL',
            is_paid: 'ALL',
        };
        setFilters(defaultFilters);
    };

    const filterData = () => {
        setLoadingSchedulePavilion(false);
        let filtered = pavilionReservationsResponse;

        if (!Array.isArray(filtered)) {
            filtered = [];
        }

        // Filtrar por fechas
        filtered = filtered.filter((p) =>
            betweenDates(
                moment(p.start_date).format('YYYY-MM-DD'),
                moment(state.filters.start_date).format('YYYY-MM-DD'),
                moment(state.filters.end_date).format('YYYY-MM-DD')
            )
        );

        // Filtrar por tipo
        if (state.filters.type !== 'ALL') {
            filtered = filtered.filter(
                (p) => p.reservation_status === state.filters.type
            );
        }

        // Filtrar por clínica
        if (state.filters.clinic_id && state.filters.clinic_id !== 'ALL') {
            filtered = filtered.filter((p) => {
                return p.pavilion?.clinic_id === parseInt(state.filters.clinic_id);
            });
        }

        // Filtrar por estado de pago
        if (state.filters.is_paid !== 'ALL') {
            filtered = filtered.filter(
                (p) => p.is_paid === parseInt(state.filters.is_paid)
            );
        }

        setLoadingSchedulePavilion(true);
        dispatch({ type: SET_SELECTED_PAVILION_RESERVATION, payload: filtered });
    };

    const betweenDates = (dateVerified, start, end) => {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const date = new Date(dateVerified);
        return date >= startDate && date <= endDate;
    };

    const getSelectedReservation = (id) => {
        return state.pavilionReservations.find((r) => r.id === id);
    }

    // Función para obtener información sobre el rango de fechas actual
    const getCurrentDateRangeInfo = () => {
        const startDate = moment(state.filters.start_date);
        const endDate = moment(state.filters.end_date);

        return {
            start_display: startDate.format('DD/MM/YYYY'),
            end_display: endDate.format('DD/MM/YYYY'),
            start_month: startDate.format('MMMM YYYY'),
            end_month: endDate.format('MMMM YYYY'),
            description: `Del ${startDate.format('DD')} de ${startDate.format('MMMM YYYY')} al ${endDate.format('DD')} de ${endDate.format('MMMM YYYY')}`,
            isDefaultRange: (
                state.filters.start_date === formatDateForContext(getFirstDayOfCurrentMonth()) &&
                state.filters.end_date === formatDateForContext(getLastDayOfNextMonth())
            )
        };
    };

    // Llamar al endpoint cuando cambien los filtros
    useEffect(() => {
        const fetchReservations = async () => {
            try {
                await postAllPavilionReservation({
                    start_date: state.filters.start_date,
                    end_date: state.filters.end_date,
                });
            } catch (error) {
                console.error('Error fetching reservations:', error);
                setPavilionReservations([]); // Establece un estado vacío en caso de error
            }
        };

        fetchReservations();
    }, [state.filters]);

    useEffect(() => {
        if (pavilionReservationsResponse) {
            setPavilionReservations(pavilionReservationsResponse);
            filterData();
        }
    }, [pavilionReservationsResponse]);

    // Función para debug - mostrar información de fechas actuales
    const logCurrentDateRange = () => {
        const info = getCurrentDateRangeInfo();
        console.log('📅 Rango de fechas actual:', {
            start_date: state.filters.start_date,
            end_date: state.filters.end_date,
            ...info
        });
        return info;
    };

    return (
        <PavilionRequestContext.Provider
            value={{
                steps: state.steps,
                selectedStep: state.selectedStep,
                selectedReservation: state.selectedReservation,
                setSelectedReservation,
                getSelectedReservation,
                getAllPavilionReservation,
                setStep,
                setFilters,
                filterData,
                postAllPavilionReservation,
                loadingSchedulePavilion: state.loadingSchedulePavilion,
                selectedPavilionReservation: state.selectedPavilionReservation,
                setSelectedPavilionReservations,
                pavilionReservations: state.pavilionReservations,
                setPavilionReservations,
                filters: state.filters,

                // Nuevas funciones para manejo de fechas
                resetFiltersToDefault,
                getCurrentDateRangeInfo,
                logCurrentDateRange,

                // Funciones auxiliares exportadas
                getFirstDayOfCurrentMonth,
                getLastDayOfNextMonth,
                formatDateForContext,
            }}
        >
            {props.children}
        </PavilionRequestContext.Provider>
    );
};

export default PavilionRequestProvider;

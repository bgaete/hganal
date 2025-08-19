import React, { createContext, useContext, useEffect, useReducer } from 'react';
import reducer from './reducer';
import { steps } from './data';
import toastr from 'toastr';
import moment from 'moment';
import { normalizeTime } from '../../../helpers/dates';
import {
    SET_PAVILIONS,
    SET_ROOMS,
    SET_PRICES,
    SET_SELECTED_ROOM,
    SET_PROCEDURES,
    SET_PROCEDURE_CATEGORIES,
    SET_SCHEDULE_EVENTS,
    SET_SELECTED_EVENT,
    SET_SELECTED_PATIENT,
    SET_SELECTED_PAVILION,
    SET_SELECTED_PROCEDURES,
    SET_STEP,
    SET_SELECTED_OTHER_INFO,
    SET_CALENDAR_DATE,
    SET_REQUEST_TYPE,
    SET_SELECTED_SURGEON,
    SET_SELECTED_SUPPLIES,
    SET_SUPPLIES,
} from './types';
import { ServiceAdmin } from '../../../services/Service';
import { AuthContext } from '../../AuthContext';
import useProceduresPavilions from '../../../hooks/useProceduresPavilions';
import usePrices from '../../../hooks/usePrices';
import useScheduleEvents from '../../../hooks/useScheduleEvents';
import {
    SET_SELECTED_ADDITIONAL_SURGEON_TEAMS,
    SET_SELECTED_SURGEON_TEAMS,
    SET_SURGEON_TEAMS,
} from '../../PavilionReservation/types';
import useSupply from '../../../hooks/useSupply';

export const PavilionReservationRequestContext = createContext(null);

const PavilionReservationRequestProvider = (props) => {
    const { auth } = useContext(AuthContext);

    const { pavilions, procedures, proceduresCategories, rooms } =
        useProceduresPavilions();

    const { supplies, getSupplies } = useSupply();

    const { prices, getCalculePrice } = usePrices();

    const { scheduleEvents, getScheduleEvents } = useScheduleEvents();

    const initialState = {
        steps: steps,
        selectedStep: steps[0],
        pavilions: [],
        procedures: [],
        supplies: [],
        rooms: [],
        prices: null,
        proceduresCategories: [],
        calendarDate: moment().format('YYYY-MM-DD'),
        scheduleEvents: [],
        selectedProcedures: [],
        selectedSupplies: [],
        selectedPavilion: null,
        selectedPatient: null,
        selectedSurgeon: null,
        surgeonTeams: [],
        selectedRoom: null,
        selectedSurgeonTeams: [],
        selectedEvent: null,
        selectedOtherInfo: null,
        selectedTotal: null,
        selectedAdditionalSurgeonTeams: [],
        requestType: 'NORMAL',
    };
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        getSupplies();
    }, []);

    useEffect(() => {
        setProcedures(procedures);
        setProcedureCategories(proceduresCategories);
        setPavilions(pavilions);
        setRooms(rooms);
    }, [procedures, proceduresCategories, pavilions, rooms]);

    useEffect(() => {
        setPrices(prices);
    }, [prices]);

    useEffect(() => {
        setSupplies(supplies);
    }, [supplies]);

    useEffect(() => {
        if (state.selectedSurgeon && state.selectedSurgeon.id) {
            if (state.selectedSurgeon.is_block) {
                setRequestType('BLOCK');
            } else {
                setRequestType('NORMAL');
            }
            getScheduleEvents(state.selectedSurgeon.id, state.calendarDate);
        }
    }, [state.selectedSurgeon]);

    useEffect(() => {
        setScheduleEvents(scheduleEvents);
    }, [scheduleEvents]);

    const setStep = (step) => {
        dispatch({
            type: SET_STEP,
            payload: step,
        });
    };

    const setRequestType = (requestType) => {
        dispatch({
            type: SET_REQUEST_TYPE,
            payload: requestType,
        });
    };

    // resources
    const setPavilions = (pavilions) => {
        dispatch({
            type: SET_PAVILIONS,
            payload: pavilions,
        });
    };

    const setProcedures = (procedures) => {
        dispatch({
            type: SET_PROCEDURES,
            payload: procedures,
        });
    };

    const setSupplies = (supplies) => {
        dispatch({
            type: SET_SUPPLIES,
            payload: supplies,
        });
    };

    const setProcedureCategories = (procedure_categories) => {
        dispatch({
            type: SET_PROCEDURE_CATEGORIES,
            payload: procedure_categories,
        });
    };

    const setRooms = (rooms) => {
        dispatch({
            type: SET_ROOMS,
            payload: rooms,
        });
    };

    const setPrices = (prices) => {
        dispatch({
            type: SET_PRICES,
            payload: prices,
        });
    };
    const setSelectedAdditionalSurgeonTeams = (surgeon_teams) => {
        dispatch({
            type: SET_SELECTED_ADDITIONAL_SURGEON_TEAMS,
            payload: surgeon_teams,
        });
    };

    // procedures
    const isSelectedProcedure = (id) => {
        return !!state.selectedProcedures.find((s) => s.id === id);
    };

    const setSelectedProcedures = async (id) => {
        const _maxAllowed = 5;
        let selections = state.selectedProcedures;

        const procedure = state.procedures.find((s) => s.id === id);

        const newTotals = [];

        if (isSelectedProcedure(procedure.id)) {
            const filtered = state.selectedProcedures.filter(
                (s) => s.id !== id
            );
            selections = [...filtered.sort((a, b) => a.id - b.id)];
        } else {
            if (state.selectedProcedures.length < _maxAllowed) {
                let newList = [...state.selectedProcedures, procedure];
                let ids = [];
                newList.forEach((item) => ids.push(item.id));
                newList = await calculateTimeBoxes(ids);
                selections = [...newList.sort((a, b) => a.id - b.id)];
            } else {
                toastr.warning(
                    `No puede agregar más de ${_maxAllowed} procedimientos.`
                );
            }
        }
        dispatch({
            type: SET_SELECTED_PROCEDURES,
            payload: selections,
        });
    };

    const setSelectedSupplies = async (selectedSupplies) => {
        dispatch({
            type: SET_SELECTED_SUPPLIES,
            payload: selectedSupplies,
        });
    };

    const isSelectedSurgeonTeams = (id) => {
        return !!state.selectedSurgeonTeams.find((s) => s.id === id);
    };

    const setSelectedSurgeonTeams = (id) => {
        const _maxAllowed = 50;

        let selections = state.selectedSurgeonTeams;

        const procedure = state.surgeonTeams.find((s) => s.id === id);

        if (isSelectedSurgeonTeams(procedure.id)) {
            const filtered = state.selectedSurgeonTeams.filter(
                (s) => s.id !== id
            );
            selections = [...filtered.sort((a, b) => a.id - b.id)];
        } else {
            if (state.selectedSurgeonTeams.length < _maxAllowed) {
                const newList = [...state.selectedSurgeonTeams, procedure];
                selections = [...newList.sort((a, b) => a.id - b.id)];
            } else {
                toastr.warning(
                    `No puede agregar más de ${_maxAllowed} procedimientos.`
                );
            }
        }

        dispatch({
            type: SET_SELECTED_SURGEON_TEAMS,
            payload: selections,
        });
    };


    const getRangeTimeBockSurgeon = (procedures = null) => {
        let selectProcedures = state.selectedProcedures;
        if (procedures) {
            selectProcedures = procedures;
        }

        // Si no hay procedimientos seleccionados, retornar array vacío
        if (!selectProcedures || selectProcedures.length === 0) {
            return [];
        }

        const times = selectProcedures.map((procedure) => procedure.time_block);
        const sum = times.reduce(
            (acc, time) => acc.add(moment.duration(time)),
            moment.duration()
        );

        const totalHours = sum.asHours();
        let startOffset = totalHours > 6 ? 6 : 2;

        let startHour = Math.max(totalHours - startOffset, 1); // mínimo 1h
        let endHour = totalHours + 5;

        const arrayHours = [];

        for (let i = startHour; i <= endHour; i += 0.5) {
            const hour = Math.floor(i);
            const minutes = i % 1 !== 0 ? '30' : '00';
            const hourStr = hour < 10 ? '0' + hour : hour;
            arrayHours.push(`${hourStr}:${minutes}`);
        }

        // Formatear duración total como HH:mm
        const totalFormatted = moment.utc(sum.asMilliseconds()).format('HH:mm');

        // Establecer el tiempo total calculado como valor por defecto
        // Solo si selectedOtherInfo existe y no tiene time_surgeon establecido
        if (state.selectedOtherInfo && (!state.selectedOtherInfo.time_surgeon || state.selectedOtherInfo.time_surgeon === '')) {
            // Usar el tiempo total calculado como valor por defecto
            setSelectedOtherInfo({
                ...state.selectedOtherInfo,
                time_surgeon: totalFormatted,
            });
        }

        return arrayHours;
    };

    const calculateTimeBoxes = async (ids) => {
        const rawResponse = await fetch(
            ServiceAdmin.PAVILION_RESERVATION_REQUEST.VERIFICATION
                .CALCULATE_TIME_BOX,
            {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ procedures_ids: ids }),
            }
        );
        const content = await rawResponse.json();
        console.log('raw', content);
        if(content?.data?.procedures.length === 0){
            toastr.error(
                'No hay una cirugía asociada al procedimiento, por favor verifique en el apartado de procedimientos -> Cirugías - Para cirugías combinadas'
            );
            return [];
        }else{
            return content.data.procedures;
        }

    };

    const getTotalHoursSelectedProcedures = () => {
        const times = state.selectedProcedures.map(
            (procedure) => procedure.time_block
        );
        const sum = times.reduce(
            (acc, time) => acc.add(moment.duration(time)),
            moment.duration()
        );
        return {
            hours: Math.floor(sum.asHours()),
            minutes: sum.minutes(),
            seconds: sum.seconds(),
            normalized: [
                normalizeTime(Math.floor(sum.asHours())),
                normalizeTime(sum.minutes()),
                normalizeTime(sum.seconds()),
            ].join(':'),
        };
    };
    const getTotalTimeSurgeon = () => {
        // Validar que selectedOtherInfo y time_surgeon existan
        if (!state.selectedOtherInfo || !state.selectedOtherInfo.time_surgeon) {
            return {
                hours: 0,
                minutes: 0,
            };
        }

        const timeParts = state.selectedOtherInfo.time_surgeon.split(':');

        // Validar que el split devolvió al menos 2 partes
        if (timeParts.length < 2) {
            return {
                hours: 0,
                minutes: 0,
            };
        }

        return {
            hours: parseInt(timeParts[0], 10) || 0,    // Número
            minutes: parseInt(timeParts[1], 10) || 0,  // Número
        };
    };
    //rooms
    const isSelectedRoom = (type) => {
        return state.selectedRoom.type === type;
    };

    const setSelectedRoom = (type) => {
        dispatch({
            type: SET_SELECTED_ROOM,
            payload: state.rooms.find((s) => s.type === type),
        });
    };

    // pavilions
    const isSelectedPavilion = (id) => {
        return state.selectedPavilion.id === id;
    };

    const setSelectedPavilion = (id) => {
        dispatch({
            type: SET_SELECTED_PAVILION,
            payload: state.pavilions.find((p) => p.id === id),
        });
    };

    // events
    const setScheduleEvents = (events) => {
        dispatch({
            type: SET_SCHEDULE_EVENTS,
            payload: events,
        });
    };

    const setSelectedEvent = (event) => {
        dispatch({
            type: SET_SELECTED_EVENT,
            payload: event,
        });
    };
    // surgeon team
    const setSurgeonTeams = (surgeon_teams) => {
        dispatch({
            type: SET_SURGEON_TEAMS,
            payload: surgeon_teams,
        });
    };

    // patient
    const setSelectedPatient = (patient) => {
        dispatch({
            type: SET_SELECTED_PATIENT,
            payload: patient,
        });
    };

    const setSelectedSurgeon = (surgeon) => {
        dispatch({
            type: SET_SELECTED_SURGEON,
            payload: surgeon,
        });
    };

    const setSelectedOtherInfo = (other_info) => {
        dispatch({
            type: SET_SELECTED_OTHER_INFO,
            payload: other_info,
        });
    };

    const setCalendarDate = (date) => {
        dispatch({
            type: SET_CALENDAR_DATE,
            payload: date,
        });
    };

    return (
        <PavilionReservationRequestContext.Provider
            value={{
                steps: state.steps,
                requestType: state.requestType,
                selectedStep: state.selectedStep,
                setStep: setStep,
                setRequestType,
                pavilions: state.pavilions,
                procedures: state.procedures,
                supplies: state.supplies,
                proceduresCategories: state.proceduresCategories,
                rooms: state.rooms,
                prices: state.prices,
                setPavilions,
                setPrices,
                setProcedures,
                setSupplies,
                setProcedureCategories,
                selectedProcedures: state.selectedProcedures,
                selectedSupplies: state.selectedSupplies,
                isSelectedProcedure,
                setSelectedProcedures,
                setSelectedSupplies,
                getTotalHoursSelectedProcedures,
                getCalculePrice,
                getTotalTimeSurgeon,
                getRangeTimeBockSurgeon,
                selectedPavilion: state.selectedPavilion,
                isSelectedPavilion,
                setSelectedPavilion,
                scheduleEvents: state.scheduleEvents,
                setScheduleEvents,
                setRooms,
                isSelectedRoom,
                selectedRoom: state.selectedRoom,
                setSelectedRoom,
                selectedEvent: state.selectedEvent,
                setSelectedEvent,
                selectedPatient: state.selectedPatient,
                setSelectedPatient,
                selectedSurgeon: state.selectedSurgeon,
                setSelectedSurgeon,
                selectedOtherInfo: state.selectedOtherInfo,
                setSelectedOtherInfo,
                selectedTotal: state.selectedTotal,
                calendarDate: state.calendarDate,
                surgeonTeams: state.surgeonTeams,
                setCalendarDate,
                getScheduleEvents,
                selectedAdditionalSurgeonTeams:
                    state.selectedAdditionalSurgeonTeams,
                setSelectedAdditionalSurgeonTeams,
                isSelectedSurgeonTeams,
                selectedSurgeonTeams: state.selectedSurgeonTeams,
                setSelectedSurgeonTeams,
                setSurgeonTeams,
            }}
        >
            {props.children}
        </PavilionReservationRequestContext.Provider>
    );
};

export default PavilionReservationRequestProvider;

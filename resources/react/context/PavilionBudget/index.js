import React, { createContext, useContext, useEffect, useReducer } from 'react';
import reducer from './reducer';
import { steps } from './data';
import toastr from 'toastr';
import moment from 'moment';
import { normalizeTime } from '../../helpers/dates';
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
import { ServicePavilionBudget } from '../../services/Service';
import { AuthContext } from '../AuthContext';
import useProceduresPavilions from '../../hooks/useProceduresPavilions';
import usePrices from '../../hooks/usePrices';
import useSurgeon from '../../hooks/useSurgeons';
import useScheduleEvents from '../../hooks/useScheduleEvents';
import useSupply from '../../hooks/useSupply';

export const PavilionBudgetContext = createContext(null);

const PavilionBudgetProvider = (props) => {
    const { auth } = useContext(AuthContext);

    const { pavilions, procedures, proceduresCategories, rooms } =
        useProceduresPavilions();

    const { supplies, getSupplies } = useSupply();

    const { prices, getCalculePrice } = usePrices();
    const { surgeon, getSurgeonId } = useSurgeon();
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
        requestType: auth.isBlock ? 'BLOCK' : 'NORMAL',
        selectedProcedures: [],
        selectedSupplies: [],
        selectedPavilion: null,
        selectedPatient: null,
        selectedSurgeon: null,
        selectedRoom: null,
        selectedEvent: null,
        selectedOtherInfo: {
            require_anesthetist_staff: 0,
            time_surgeon: '01:00',
            latex_allergy: 0,
            is_hospitalized: 0,
            hospitalized_days: 0,
            is_biopsia: 0,
            clinical_samples_quantity: 0,
            room_type: '',
            other_allergies: '',
            other_observations: '',
            surgical_instruments: '',
            special_clinical_supplies_equipment: '',
        },
        selectedTotal: null,
    };

    useEffect(() => {
        if (surgeon) {
            setSelectedSurgeon(surgeon);
        }
    }, [surgeon]);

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
        getScheduleEvents(auth.id, state.calendarDate);
    }, []);

    useEffect(() => {
        setScheduleEvents(scheduleEvents);
    }, [scheduleEvents]);

    useEffect(() => {
        setSupplies(supplies);
    }, [supplies]);

    useEffect(() => {
        if (
            auth &&
            (auth.userType === 'surgeon' || auth.userType === 'assistant')
        ) {
            if (auth.surgeonSelected) {
                setRequestType(
                    auth.surgeonSelected.isBlock ? 'BLOCK' : 'NORMAL'
                );

                setSelectedSurgeon({
                    id: auth.surgeonSelected.id,
                    address: auth.surgeonSelected.address,
                    email: auth.surgeonSelected.email,
                    first_name: auth.surgeonSelected.firstName,
                    id_number: auth.surgeonSelected.idNumber,
                    id_number_type: auth.surgeonSelected.idNumberType,
                    is_block: auth.surgeonSelected.isBlock,
                    last_name: auth.surgeonSelected.lastName,
                    phone: auth.surgeonSelected.phone,
                    phone_code: auth.surgeonSelected.phoneCode,
                    photo: auth.surgeonSelected.photo,
                    second_last_name: auth.surgeonSelected.secondLastName,
                    birthdate: auth.surgeonSelected.birthdate,
                });
                console.log('auth.surgeonSelected', auth.surgeonSelected);
            } else {
                setRequestType(auth.isBlock ? 'BLOCK' : 'NORMAL');
                getSurgeonId(auth.id);
            }
        }
    }, [auth]);

    const [state, dispatch] = useReducer(reducer, initialState);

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

    const getRangeTimeBockSurgeon = () => {
        const times = state.selectedProcedures.map(
            (procedure) => procedure.time_block
        );
        const sum = times.reduce(
            (acc, time) => acc.add(moment.duration(time)),
            moment.duration()
        );

        let arrayHours = [];

        let startHour = Math.max(sum.asHours() - 4, 1);

        for (let i = startHour; i <= sum.asHours() + 5; i += 0.5) {
            let hour = Math.floor(i);
            if (hour < 10) {
                hour = '0' + hour;
            }
            let minutes = '00';
            if (i % 1 != 0) {
                minutes = '30';
            }
            let time = String(hour) + ':' + String(minutes);
            arrayHours.push(time);
        }

        if (!state.selectedOtherInfo.time_surgeon) {
            setSelectedOtherInfo({
                ...state.selectedOtherInfo,
                ['time_surgeon']: arrayHours[0],
            });
        }
        return arrayHours;
    };

    const calculateTimeBoxes = async (ids) => {
        const rawResponse = await fetch(
            ServicePavilionBudget.VERIFICATION.CALCULATE_TIME_BOX,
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

        return content.data.procedures;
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
            normalizedSelected: [
                normalizeTime(Math.floor(sum.asHours())),
                normalizeTime(sum.minutes()),
            ].join(':'),
        };
    };

    const getTotalTimeSurgeon = () => {
        const sum = state.selectedOtherInfo.time_surgeon.split(':');

        return {
            hours: sum[0],
            minutes: sum[1],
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
        <PavilionBudgetContext.Provider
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
                setCalendarDate,
                getScheduleEvents,
            }}
        >
            {props.children}
        </PavilionBudgetContext.Provider>
    );
};

export default PavilionBudgetProvider;

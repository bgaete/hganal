import React, { useContext, useEffect, useState } from 'react';
import { PavilionReservationContext } from '../../../../context/PavilionReservation';
import {
    STEP_SUPPLY,
    STEP_PROCEDURE
} from '../../../../context/PavilionReservation/data';
import toastr from 'toastr';
import usePavilion from '../../../../hooks/usePavilion';
import CalendarPavilion from './CalendarPavilion';
import moment from 'moment';
import SweetAlert from 'sweetalert2';
import useMonthsAllowed from '../../../../hooks/useMonthsAllowed';

const StepVerificationSchedule = () => {

    const { pavilions, getPavilions } = usePavilion();
    const [selectedDate, setSelectedDate] = useState(moment().format('YYYY-MM-DD'));
    const [minDate, setMinDate] = useState(moment().format('YYYY-MM-DD'));
    const { getMaxDateAllowed } = useMonthsAllowed();

    const {
        setStep,
        selectedEvent,
    } = useContext(PavilionReservationContext);


    useEffect(() => {
        getPavilions().then();
    }, []);

    useEffect(() => {
        //reglas de validación
        // no se puede agendar el mismo día
        // si la hora actual es antes de las 15:00 se puede agendar a partir del día siguiente
        // si la hora actual es después de las 15:00 se puede agendar a partir del día sub siguiente

        processDate();

    }, []);


    const processDate = () => {

        const dateNow = moment().format('YYYY-MM-DD HH:mm:ss');
        const LIMIT_TIME_FORMAT = 'YYYY-MM-DD 15:00:00';
        const ALLOW_FROM_FORMAT = 'YYYY-MM-DD 00:00:00';

        let ALLOW_FROM = dateNow;
        let LIMIT_TIME = moment(dateNow).format(LIMIT_TIME_FORMAT);

        if (moment(dateNow).weekday() >= 0 && moment(dateNow).weekday() < 5) {
            if (dateNow < LIMIT_TIME) {
                ALLOW_FROM = moment(dateNow).add(1, 'days').format(ALLOW_FROM_FORMAT);
                LIMIT_TIME = moment(dateNow).add(1, 'days').format(LIMIT_TIME_FORMAT);
            }

            if (dateNow >= LIMIT_TIME) {
                LIMIT_TIME = moment(dateNow).add(2, 'days').format(LIMIT_TIME_FORMAT);
                ALLOW_FROM = moment(dateNow).add(2, 'days').format(ALLOW_FROM_FORMAT);
            }
        }

        if (moment(ALLOW_FROM).weekday() === 5) {
            LIMIT_TIME = moment(dateNow).add(3, 'days').format(LIMIT_TIME_FORMAT);
            ALLOW_FROM = moment(dateNow).add(3, 'days').format(ALLOW_FROM_FORMAT);
        }

        if (moment(ALLOW_FROM).weekday() === 6) {
            LIMIT_TIME = moment(dateNow).add(2, 'days').format(LIMIT_TIME_FORMAT);
            ALLOW_FROM = moment(dateNow).add(2, 'days').format(ALLOW_FROM_FORMAT);
        }

        // console.log('dateNow', dateNow);
        // console.log('LIMIT_TIME', LIMIT_TIME);
        // console.log('ALLOW_FROM', ALLOW_FROM);

        setMinDate(moment(ALLOW_FROM).format('YYYY-MM-DD'));
        setSelectedDate(moment(ALLOW_FROM).format('YYYY-MM-DD'));
    }

    const prevStep = () => {
        // setStep(STEP_PROCEDURE);
        window.location.reload();
    };

    const nextStep = () => {
        if (selectedEvent) {
            SweetAlert.fire({
                title: '¿Estas seguro?',
                html: 'Esta seguro de agendar la cirugía para el día <b>' + moment(selectedEvent.start).format('DD/MM/YYYY') + '</b> a las <b>' + moment(selectedEvent.start).format('HH:mm') + '</b> horas, necesitaremos datos adicionales para agendar la cirugía',
                icon: 'warning',
                imageSize: '120x120',
                showCancelButton: true,
                confirmButtonColor: '#34C38F',
                cancelButtonColor: '#F46A6A ',
                confirmButtonText: 'Si, agendar!',
                cancelButtonText: 'No, cancelar!',
                reverseButtons: false,
            }).then((result) => {
                if (result.isConfirmed) {
                    setStep(STEP_SUPPLY);
                }
            });

        } else {
            toastr.info(
                `Por favor seleccione una hora para la cirugía`,
            );
        }
    };

    return (
        <div className="row" style={{ height: 'calc(100vh -  346px)' }}>
            <div className="col-md-12 pavilion-schedule-scroll-box">
                <div className='row mb-3'>
                    <div className='col-md-6'>
                        <label className='form-label'>Fecha de la cirugía</label>
                        <input
                            type="date"
                            className="form-control"
                            value={selectedDate}
                            min={minDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            max={getMaxDateAllowed()}
                        />
                    </div>
                </div>
                <hr />
                <div className="row mb-3">
                    <CalendarPavilion
                        date={selectedDate}
                        pavilions={pavilions}
                    />
                </div>
            </div>
            <div className="col-12 text-right mt-0">
                <button
                    className="btn btn-outline-secondary me-3"
                    onClick={prevStep}
                >
                    <i className="fa fa-chevron-left" /> Cancelar
                </button>
                <button className="btn btn-primary" onClick={nextStep}>
                    Agendar <i className="fa fa-chevron-right" />
                </button>
            </div>
        </div>
    );
};
export default StepVerificationSchedule;

import React, { useContext, useState, useEffect, useCallback } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { setInputError } from '../helpers/forms';
import moment from 'moment';
import { AuthContext } from '../context/AuthContext';

const useDashBoardAdmin = () => {
    const defaultCounterData = {
        countSurgeon: 0,
        countPatient: 0,
        countReservationPaid: 0,
        postoperative_time_avg: 0,
        adverse_events_by_year: 0,
        reservationsByClinic: {
            total: 0,
            by_clinic: {},
        },
    };

    const defaultReservationPaidMonth = {
        date: [],
        count: [],
        total: 0,
    };

    const [loadingCounterData, setLoadingCounterData] = useState(false);
    const [counterData, setCounterData] = useState(defaultCounterData);

    const [loadingReservationPaidMonth, setLoadingReservationPaidMonth] = useState(false);
    const [reservationPaidMonth, setReservationPaidMonth] = useState(defaultReservationPaidMonth);

    // Estado para distribución por clínica
    const [loadingClinicDistribution, setLoadingClinicDistribution] = useState(false);
    const [clinicDistributionData, setClinicDistributionData] = useState(null);

    // Estado para el mes actual (para detectar cambios)
    const [currentMonth, setCurrentMonth] = useState(moment().format('YYYY-MM'));

    const { auth } = useContext(AuthContext);

    // Función para calcular el total correcto (Lo Barnechea + Vitacura)
    const calculateCorrectTotal = useCallback((clinicData) => {
        if (!clinicData || !clinicData.by_clinic) return 0;

        const dehesa = clinicData.by_clinic['Lo Barnechea'] || 0;
        const vitacura = clinicData.by_clinic['Vitacura'] || 0;

        return dehesa + vitacura;
    }, []);

    // Función para actualizar datos de clínica con total correcto
    const updateClinicDataWithCorrectTotal = useCallback((data) => {
        if (data && data.by_clinic) {
            const correctedTotal = calculateCorrectTotal(data);
            return {
                ...data,
                total: correctedTotal
            };
        }
        return data;
    }, [calculateCorrectTotal]);

    const getCounters = async () => {
        setLoadingCounterData(true);
        try {
            const response = await fetch(ServiceAdmin.DASHBOARD.COUNTER, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + (auth.token ?? ''),
                },
            });

            const data = await response.json();

            if (data.status === 'success') {
                // Para getCounters, asumiendo que tiene estructura similar
                const correctedData = data.data.reservationsByClinic
                    ? updateClinicDataWithCorrectTotal(data.data.reservationsByClinic)
                    : data.data;

                setCounterData({
                    ...data.data,
                    ...(data.data.reservationsByClinic && {
                        reservationsByClinic: correctedData
                    })
                });
            } else {
                console.error('Error en respuesta:', data.message);
                SweetAlert.fire({
                    title: 'Error',
                    text: 'Error al cargar los contadores',
                    icon: 'error'
                });
            }
        } catch (error) {
            console.error('Error al obtener contadores:', error);
            SweetAlert.fire({
                title: 'Error',
                text: 'Error de conexión al cargar los contadores',
                icon: 'error'
            });
        } finally {
            setLoadingCounterData(false);
        }
    };

    const getReservationPaidMonth = async () => {
        setLoadingReservationPaidMonth(true);
        try {
            const response = await fetch(ServiceAdmin.DASHBOARD.RESERVATION_PAID_MONTH, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + (auth.token ?? ''),
                },
            });

            const data = await response.json();

            if (data.status === 'success') {
                setReservationPaidMonth(data.data.reservationsPaid);
            } else {
                console.error('Error en respuesta:', data.message);
            }
        } catch (error) {
            console.error('Error al obtener reservas pagadas por mes:', error);
        } finally {
            setLoadingReservationPaidMonth(false);
        }
    };

    // Función para obtener distribución por clínica con total corregido
    const getReservationsByClinic = async (month) => {
        setLoadingClinicDistribution(true);
        try {
            const url = `${ServiceAdmin.DASHBOARD.RESERVATIONS_BY_CLINIC}?month=${month}`;

            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + (auth.token ?? ''),
                },
            });

            const data = await response.json();

            if (data.status === 'success') {
                // Corregir el total antes de guardar
                const correctedData = updateClinicDataWithCorrectTotal(data.data);

                setClinicDistributionData(correctedData);
                return correctedData;
            } else {
                console.error('Error en respuesta:', data.message);
                SweetAlert.fire({
                    title: 'Error',
                    text: 'Error al cargar la distribución por clínica',
                    icon: 'error'
                });
                return null;
            }
        } catch (error) {
            console.error('Error al obtener distribución por clínica:', error);
            SweetAlert.fire({
                title: 'Error de conexión',
                text: 'No se pudo cargar la distribución por clínica',
                icon: 'error'
            });
            return null;
        } finally {
            setLoadingClinicDistribution(false);
        }
    };

    // Función para obtener distribución del mes actual
    const getCurrentMonthClinicDistribution = async () => {
        const currentMonth = moment().format('YYYY-MM');
        return await getReservationsByClinic(currentMonth);
    };

    // Función para refrescar todos los datos
    const refreshAllData = useCallback(async () => {
        await Promise.all([
            getCounters(),
            getReservationPaidMonth(),
            getCurrentMonthClinicDistribution()
        ]);
    }, []);

    // Effect para detectar cambio de mes y actualizar datos automáticamente
    useEffect(() => {
        const checkMonthChange = () => {
            const newMonth = moment().format('YYYY-MM');
            if (newMonth !== currentMonth) {
                console.log(`Cambio de mes detectado: ${currentMonth} -> ${newMonth}`);
                setCurrentMonth(newMonth);

                // Refrescar todos los datos cuando cambia el mes
                refreshAllData();
            }
        };

        // Verificar cambio de mes cada minuto
        const interval = setInterval(checkMonthChange, 60000);

        // Limpiar interval al desmontar
        return () => clearInterval(interval);
    }, [currentMonth, refreshAllData]);

    // Effect para cargar datos iniciales
    useEffect(() => {
        refreshAllData();
    }, []);

    return {
        // Funciones existentes
        getCounters,
        getReservationPaidMonth,

        // Funciones de distribución por clínica
        getReservationsByClinic,
        getCurrentMonthClinicDistribution,

        // Nueva función para refrescar todo
        refreshAllData,

        // Estados existentes
        reservationPaidMonth,
        loadingReservationPaidMonth,
        loadingCounterData,
        counterData,

        // Estados de distribución por clínica
        loadingClinicDistribution,
        clinicDistributionData,

        // Nuevo estado para el mes actual
        currentMonth,

        // Función utilitaria para calcular total correcto
        calculateCorrectTotal,
    };
};

export default useDashBoardAdmin;

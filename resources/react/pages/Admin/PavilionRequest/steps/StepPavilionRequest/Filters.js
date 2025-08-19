import React, { useContext, useEffect, useState } from 'react';
import { PavilionRequestContext } from '../../../../../context/Admin/PavilionRequestContext';
import useSchedulePavilionReservationEvents from '../../../../../hooks/useSchedulePavilionReservationEvents';
import useClinic from '../../../../../hooks/useClinic';
const Moment = require('moment');
const MomentRange = require('moment-range');

const Filters = () => {
    const { filters, setFilters } = useContext(PavilionRequestContext);
    const { clinics, getClinics } = useClinic();

    // Funciones corregidas para obtener fechas por defecto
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

    const formatDateForInput = (date) => {
        return date.toISOString().split('T')[0];
    };

    const getDefaultDateRange = () => {
        const startDate = getFirstDayOfCurrentMonth();
        const endDate = getLastDayOfNextMonth();

        return {
            start_date: formatDateForInput(startDate),
            end_date: formatDateForInput(endDate)
        };
    };

    useEffect(() => {
        const fetchClinics = async () => {
            try {
                await getClinics();
            } catch (error) {
                console.error("Error fetching clinics:", error);
            }
        };
        fetchClinics();
    }, [getClinics]);

    // Efecto para establecer fechas por defecto si no existen
    useEffect(() => {
        const defaultDates = getDefaultDateRange();

        // Solo establecer fechas por defecto si no hay fechas en el filtro
        if (!filters.start_date || !filters.end_date) {
            setFilters(prevFilters => ({
                ...prevFilters,
                ...defaultDates
            }));
        }
    }, []); // Solo ejecutar una vez al montar el componente

    const handlerFilter = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value,
        });
    };

    // Función para resetear a fechas por defecto
    const resetToDefaultDates = () => {
        const defaultDates = getDefaultDateRange();
        setFilters({
            ...filters,
            ...defaultDates
        });
    };

    // Función para obtener el texto informativo de las fechas por defecto
    const getDefaultDateText = () => {
        const now = new Date();
        const currentMonth = now.toLocaleString('es-ES', { month: 'long', year: 'numeric' });
        const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)
            .toLocaleString('es-ES', { month: 'long', year: 'numeric' });

        return `Por defecto: Del 1° de ${currentMonth} al último día de ${nextMonth}`;
    };

    const enhancedFilterStyles = `
        .filters-container {
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
            padding: 20px;
            margin-bottom: 20px;
            border: 1px solid #e9ecef;
        }

        .filters-title {
            font-size: 16px;
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .date-range-info {
            font-size: 11px;
            color: #28a745;
            font-style: italic;
            margin-top: 3px;
        }

        .reset-dates-btn {
            background: linear-gradient(135deg, #6c757d 0%, #495057 100%);
            color: white;
            border: none;
            padding: 6px 12px;
            border-radius: 6px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 5px;
        }

        .reset-dates-btn:hover {
            background: linear-gradient(135deg, #5a6268 0%, #343a40 100%);
            transform: translateY(-1px);
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }

        .filter-group {
            position: relative;
        }

        .filter-group label {
            font-size: 12px;
            font-weight: 600;
            color: #6c757d;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 5px;
            display: block;
        }

        .filter-group .form-control {
            border: 2px solid #e9ecef;
            border-radius: 6px;
            padding: 8px 12px;
            font-size: 14px;
            transition: all 0.3s ease;
        }

        .filter-group .form-control:focus {
            border-color: #007bff;
            box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
            outline: none;
        }

        .date-inputs-container {
            position: relative;
        }

        .date-range-highlight {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(135deg, rgba(40, 167, 69, 0.05) 0%, rgba(0, 123, 255, 0.05) 100%);
            border-radius: 6px;
            pointer-events: none;
            border: 1px solid rgba(40, 167, 69, 0.2);
        }
    `;

    return (
        <>
            <style>{enhancedFilterStyles}</style>
            <div className="filters-container">
                <div className="filters-title">
                    <span>🔍 Filtros de Búsqueda</span>
                    <button
                        type="button"
                        className="reset-dates-btn"
                        onClick={resetToDefaultDates}
                        title="Resetear fechas al rango por defecto"
                    >
                        📅 Resetear Fechas
                    </button>
                </div>

                <div className="row">
                    <div className="col-md date-inputs-container">
                        <div className="mb-3 filter-group">
                            <label htmlFor="start_date">📅 Fecha Desde</label>
                            <input
                                type="date"
                                id="start_date"
                                name="start_date"
                                className="form-control"
                                value={filters.start_date || ''}
                                onChange={(e) => handlerFilter(e)}
                            />
                            <div className="date-range-info">
                                Inicio del rango: {filters.start_date ? Moment(filters.start_date).format('DD/MM/YYYY') : 'No seleccionado'}
                            </div>
                        </div>
                    </div>

                    <div className="col-md date-inputs-container">
                        <div className="mb-3 filter-group">
                            <label htmlFor="end_date">📅 Fecha Hasta</label>
                            <input
                                type="date"
                                id="end_date"
                                name="end_date"
                                className="form-control"
                                value={filters.end_date || ''}
                                onChange={(e) => handlerFilter(e)}
                            />
                            <div className="date-range-info">
                                Final del rango: {filters.end_date ? Moment(filters.end_date).format('DD/MM/YYYY') : 'No seleccionado'}
                            </div>
                        </div>
                    </div>

                    <div className="col-md">
                        <div className="mb-3 filter-group">
                            <label htmlFor="clinic_id">🏥 Clínica</label>
                            <select
                                id="clinic_id"
                                name="clinic_id"
                                className="form-control"
                                value={filters.clinic_id || 'ALL'}
                                onChange={(e) => handlerFilter(e)}
                            >
                                <option value="ALL">TODAS</option>
                                {clinics.map((clinic) => (
                                    <option key={clinic.id} value={clinic.id}>
                                        {clinic.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="col-md">
                        <div className="mb-3 filter-group">
                            <label htmlFor="type">📋 Estado de Solicitud</label>
                            <select
                                id="type"
                                name="type"
                                className="form-control"
                                value={filters.type || 'ALL'}
                                onChange={(e) => handlerFilter(e)}
                            >
                                <option value="ALL">TODAS</option>
                                <option value="CREATED">🆕 NUEVAS</option>
                                <option value="ACCEPTED">✅ ACEPTADAS</option>
                                <option value="REJECTED">❌ RECHAZADAS</option>
                                <option value="CANCELLED">🚫 CANCELADAS</option>
                                <option value="PATIENT_RECEIVED">👤 PACIENTES RECEPCIONADOS</option>
                                <option value="SURGERY_PERFORMED">🔬 CIRUGÍAS REALIZADAS</option>
                            </select>
                        </div>
                    </div>

                    <div className="col-md">
                        <div className="mb-3 filter-group">
                            <label htmlFor="is_paid">💰 Estado de Pago</label>
                            <select
                                id="is_paid"
                                name="is_paid"
                                className="form-control"
                                value={filters.is_paid || 'ALL'}
                                onChange={(e) => handlerFilter(e)}
                            >
                                <option value="ALL">TODAS</option>
                                <option value="1">💳 PAGADAS</option>
                                <option value="0">⏳ PENDIENTES</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Información del rango por defecto */}
                <div style={{
                    fontSize: '12px',
                    color: '#6c757d',
                    textAlign: 'center',
                    marginTop: '10px',
                    padding: '8px',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '6px',
                    border: '1px solid #e9ecef'
                }}>
                    ℹ️ {getDefaultDateText()}
                </div>
            </div>
        </>
    );
};

export default Filters;

import React, { useEffect, useState } from 'react';
import CardCount from './components/CardCount';
import useDashBoardAdmin from '../../hooks/useDashboardAdmin';
import ChartReservationPaid from './components/admin/ChartReservationPaid';
import SchedulePavilion from './components/admin/SchedulePavilion';
import PavilionTable from "../Admin/PavilionTable";
import moment from 'moment';

// Configurar moment.js en español
moment.locale('es');

const AdminDashboard = () => {
    const {
        getCounters,
        counterData,
        getReservationsByClinic,
        loadingClinicDistribution,
        clinicDistributionData
    } = useDashBoardAdmin();

    const [selectedMonth, setSelectedMonth] = useState(moment().format('YYYY-MM'));

    useEffect(() => {
        getCounters();
        // Cargar distribución del mes actual al inicializar
        getReservationsByClinic(selectedMonth);
    }, []);

    // Manejar cambio de mes
    const handleMonthChange = async (event) => {
        const newMonth = event.target.value;
        setSelectedMonth(newMonth);
        // Cargar nuevos datos para el mes seleccionado
        await getReservationsByClinic(newMonth);
    };

    // Generar opciones de meses (últimos 12 meses)
    const generateMonthOptions = () => {
        const options = [];
        const currentDate = moment();

        for (let i = 0; i < 12; i++) {
            const date = currentDate.clone().subtract(i, 'months');
            const value = date.format('YYYY-MM');
            // Capitalizar la primera letra del mes
            const label = date.format('MMMM YYYY').replace(/^\w/, c => c.toUpperCase());

            options.push({ value, label });
        }

        return options;
    };

    const monthOptions = generateMonthOptions();

    // Función para obtener los datos correctos basados en el mes seleccionado
    const getClinicData = () => {
        // Si hay datos específicos del mes seleccionado, usarlos
        if (clinicDistributionData && clinicDistributionData.month === selectedMonth) {
            return clinicDistributionData;
        }

        // Si el mes seleccionado es el actual y hay datos en counterData, usarlos
        const currentMonth = moment().format('YYYY-MM');
        if (selectedMonth === currentMonth && counterData.reservationsByClinic) {
            return counterData.reservationsByClinic;
        }

        // Fallback: estructura vacía
        return {
            total: 0,
            by_clinic: {
                'Lo Barnechea': 0,
                'Vitacura': 0,
                'Sin clínica': 0
            }
        };
    };

    const currentClinicData = getClinicData();

    console.log('clinicDistributionData:', clinicDistributionData);
    console.log('selectedMonth:', selectedMonth);
    console.log('currentClinicData:', currentClinicData);

    return (
        <>
            <style>{`
                /* Estilos adicionales para el dashboard */
                .dashboard-header {
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                    border-radius: 0 0 15px 15px;
                }

                .section-divider {
                    position: relative;
                    padding-left: 20px;
                }

                .section-divider::before {
                    content: '';
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 4px;
                    height: 30px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 2px;
                }

                .bg-gradient-primary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                }

                .bg-gradient-info {
                    background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%) !important;
                }

                .avatar-xs {
                    width: 1.5rem;
                    height: 1.5rem;
                }

                .avatar-xs .avatar-title {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.75rem;
                }

                .fs-18 {
                    font-size: 1.125rem;
                }

                .fs-14 {
                    font-size: 0.875rem;
                }

                .fs-13 {
                    font-size: 0.8125rem;
                }

                .btn-ghost-light {
                    background-color: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    color: white;
                    transition: all 0.3s ease;
                }

                .btn-ghost-light:hover {
                    background-color: rgba(255, 255, 255, 0.2);
                    color: white;
                    transform: translateY(-1px);
                }

                .card-header-enhanced {
                    position: relative;
                    overflow: hidden;
                }

                .card-header-enhanced::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
                    transition: left 0.5s;
                }

                .card-header-enhanced:hover::before {
                    left: 100%;
                }

                .status-badge {
                    animation: pulse-badge 2s infinite;
                }

                @keyframes pulse-badge {
                    0%, 100% {
                        opacity: 1;
                    }
                    50% {
                        opacity: 0.7;
                    }
                }

                .dashboard-title {
                    color: #2c3e50;
                    font-weight: 700;
                    letter-spacing: -0.5px;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
                }

                .subtitle-muted {
                    color: #6c757d;
                    font-weight: 500;
                }

                .card-enhanced {
                    backdrop-filter: blur(10px);
                    background: rgba(255, 255, 255, 0.9);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .card-enhanced:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
                }

                @media (max-width: 768px) {
                    .container-fluid {
                        padding: 1rem 0.5rem;
                    }

                    .dashboard-title {
                        font-size: 1.5rem;
                    }
                }

                .counter-number span {
                    font-size: 26px;
                    font-weight: 400;
                    display: block;
                    padding-top: 5px;
                }

                .page-content {
                    padding: 10px 0px!important;
                }

                /* Estilos para el selector de mes */
                .month-selector-container {
                    background: rgba(255, 255, 255, 0.8);
                    border-radius: 8px;
                    padding: 8px 12px;
                    border: 1px solid rgba(0, 0, 0, 0.1);
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
                }

                .month-selector {
                    border: none;
                    background: transparent;
                    color: #495057;
                    font-weight: 500;
                    font-size: 0.875rem;
                    outline: none;
                    cursor: pointer;
                    min-width: 150px;
                }

                .month-selector:focus {
                    box-shadow: none;
                }

                .loading-overlay {
                    position: relative;
                    overflow: hidden;
                }

                .loading-overlay::after {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent);
                    animation: loading-shimmer 1.5s infinite;
                }

                @keyframes loading-shimmer {
                    0% { left: -100%; }
                    100% { left: 100%; }
                }

                .clinic-card-loading {
                    opacity: 0.6;
                    pointer-events: none;
                }

                /* Indicador visual para valores en 0 */
                .zero-value {
                    color: #6c757d !important;
                    font-style: italic;
                }

                .zero-value::after {
                    content: " (Sin datos)";
                    font-size: 0.7em;
                    opacity: 0.7;
                }

            `}</style>

            <div className="container-fluid px-4 mt-5">
                {/* Header Section */}
                <div className="row mb-4">
                    <div className="col-12">
                        <div className="d-flex justify-content-between align-items-center py-3 border-bottom dashboard-header">
                            <div>
                                <h1 className="h2 mb-1 dashboard-title">
                                    <i className="bx bx-tachometer me-2 text-dark"></i>
                                    Dashboard Administrativo
                                </h1>
                                <p className="subtitle-muted mb-0 fs-14">
                                    Resumen ejecutivo de operaciones médicas •
                                    <span className="text-success ms-1 status-badge">
                                        <i className="bx bx-radio"></i> En línea
                                    </span>
                                </p>
                            </div>
                            <div className="text-end pr-3">
                                <div className="badge bg-light text-dark border">
                                    <i className="bx bx-time me-1"></i>
                                    Actualizado: {new Date().toLocaleTimeString('es-ES', {
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pavilion Table Section */}
                <div className="row mb-4">
                    <div className="col-12 mb-3">
                        <div className="d-flex align-items-center section-divider">
                            <div className="flex-shrink-0">
                                <div className="avatar-xs">
                                    <div className="avatar-title bg-warning rounded">
                                        <i className="bx bx-heart"></i>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-grow-1 ms-3">
                                <h4 className="fs-18 fw-semibold mb-0 text-dark">Estado de Pabellones</h4>
                                <p className="text-muted mb-0 fs-13">Gráfica de Ocupación de Pabellones</p>
                            </div>
                        </div>
                    </div>
                    <PavilionTable removeTopMargin={true} />
                </div>

                {/* Main Metrics Section */}
                <div className="row mb-4">
                    <div className="col-12 mb-3">
                        <div className="d-flex align-items-center section-divider">
                            <div className="flex-shrink-0">
                                <div className="avatar-xs">
                                    <div className="avatar-title bg-primary rounded">
                                        <i className="bx bx-bar-chart-alt-2"></i>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-grow-1 ms-3">
                                <h4 className="fs-18 fw-semibold mb-0 text-dark">Métricas Principales</h4>
                                <p className="text-muted mb-0 fs-13">Indicadores clave de rendimiento</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-4 col-lg-6 col-md-6 mb-3">
                        <CardCount
                            title="Cirujanos Activos"
                            count={counterData.countSurgeon || 0}
                            icon="bx bx-user-plus"
                            color="primary"
                            subtitle="Personal médico registrado"
                            darkTheme={false}
                        />
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-6 mb-3">
                        <CardCount
                            title="Pacientes Registrados"
                            count={counterData.countPatient || 0}
                            icon="bx bx-group"
                            color="success"
                            subtitle="Base de datos actualizada"
                            darkTheme={false}
                        />
                    </div>
                    <div className="col-xl-4 col-lg-6 col-md-6 mb-3">
                        <CardCount
                            title="Intervenciones Realizadas"
                            count={counterData.countReservationPaid || 0}
                            icon="bx bx-plus-medical"
                            color="info"
                            subtitle="Procedimientos completados"
                            darkTheme={false}
                        />
                    </div>
                </div>

                {/* Clinic Distribution Section */}
                <div className="row mb-4">
                    <div className="col-12 mb-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center section-divider">
                                <div className="flex-shrink-0">
                                    <div className="avatar-xs">
                                        <div className="avatar-title bg-secondary rounded">
                                            <i className="bx bx-building"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-grow-1 ms-3">
                                    <h4 className="fs-18 fw-semibold mb-0 text-dark">
                                        Distribución por Clínica
                                    </h4>
                                    <p className="text-muted mb-0 fs-13">
                                        Intervenciones aceptadas por ubicación - {monthOptions.find(opt => opt.value === selectedMonth)?.label}
                                    </p>
                                </div>
                            </div>

                            {/* Selector de mes */}
                            <div className="month-selector-container">
                                <div className="d-flex align-items-center">
                                    <i className="bx bx-calendar me-2 text-muted"></i>
                                    <select
                                        className="month-selector"
                                        value={selectedMonth}
                                        onChange={handleMonthChange}
                                        disabled={loadingClinicDistribution}
                                    >
                                        {monthOptions.map(option => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                    {loadingClinicDistribution && (
                                        <div className="spinner-border spinner-border-sm ms-2 text-secondary" role="status">
                                            <span className="visually-hidden">Cargando...</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={`col-xl-4 col-lg-4 col-md-4 mb-3 ${loadingClinicDistribution ? 'clinic-card-loading' : ''}`}>
                        <div className={loadingClinicDistribution ? 'loading-overlay' : ''}>
                            <CardCount
                                title="Total General"
                                count={currentClinicData.total || 0}
                                icon="bx bx-check-double"
                                color="secondary"
                                subtitle="Intervenciones aceptadas"
                                darkTheme={false}
                                className={currentClinicData.total === 0 ? 'zero-value' : ''}
                            />
                        </div>
                    </div>
                    <div className={`col-xl-4 col-lg-4 col-md-4 mb-3 ${loadingClinicDistribution ? 'clinic-card-loading' : ''}`}>
                        <div className={loadingClinicDistribution ? 'loading-overlay' : ''}>
                            <CardCount
                                title="Clínica Vitacura"
                                count={currentClinicData.by_clinic?.['Vitacura'] || 0}
                                icon="bx bx-plus-medical"
                                color="primary"
                                darkTheme={false}
                                className={currentClinicData.by_clinic?.['Vitacura'] === 0 ? 'zero-value' : ''}
                            />
                        </div>
                    </div>
                    <div className={`col-xl-4 col-lg-4 col-md-4 mb-3 ${loadingClinicDistribution ? 'clinic-card-loading' : ''}`}>
                        <div className={loadingClinicDistribution ? 'loading-overlay' : ''}>
                            <CardCount
                                title="Clínica Lo Barnechea"
                                count={currentClinicData.by_clinic?.['Lo Barnechea'] || 0}
                                icon="bx bx-plus-medical"
                                color="success"
                                darkTheme={false}
                                className={currentClinicData.by_clinic?.['Lo Barnechea'] === 0 ? 'zero-value' : ''}
                            />
                        </div>
                    </div>
                </div>

                {/* Analytics Section */}
                <ChartReservationPaid />
            </div>
        </>
    );
};

export default AdminDashboard;

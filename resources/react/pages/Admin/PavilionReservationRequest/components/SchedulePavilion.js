import React, { useContext, useEffect, useState, useRef } from 'react';
import CalendarPavilion from './CalendarPavilion';
import usePavilion from '../../../../hooks/usePavilion';
import { v4 as uuid } from 'uuid';
import { STEP_REQUEST } from '../../../../context/PavilionReservation/data';
import { STEP_SCHEDULE } from '../../../../context/Admin/PavilionReservationRequest/data';
import { PavilionReservationRequestContext } from '../../../../context/Admin/PavilionReservationRequest';

const SchedulePavilion = () => {
    const { pavilions, getPavilions } = usePavilion();
    const calendarRef = useRef(null);

    const { selectedSurgeon, setStep, setSelectedPavilion, selectedPavilion } =
        useContext(PavilionReservationRequestContext);

    useEffect(() => {
        getPavilions().then();
    }, []);

    // No seleccionar pabellón por defecto - que el usuario elija
    // useEffect(() => {
    //     if (pavilions.length > 0) {
    //         setSelectedPavilion(pavilions[0].id);
    //     }
    // }, [pavilions]);

    const stepSchedule = () => {
        setStep(STEP_SCHEDULE);
    };

    // Función para seleccionar pabellón y hacer scroll al calendario
    const handlePavilionSelection = (pavilionId) => {
        setSelectedPavilion(pavilionId);
        
        // Hacer scroll hacia el calendario después de un pequeño delay
        // para asegurar que el calendario se renderice primero
        setTimeout(() => {
            if (calendarRef.current) {
                calendarRef.current.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }, 200); // Aumenté el delay para que el calendario tenga tiempo de renderizarse
    };

    // Agrupar pabellones por clínica para mejor organización
    const pavilionsByClinic = pavilions.reduce((acc, pavilion) => {
        const clinicName = pavilion.clinic?.name || 'Sin clínica';
        if (!acc[clinicName]) {
            acc[clinicName] = [];
        }
        acc[clinicName].push(pavilion);
        return acc;
    }, {});

    // Obtener información de la clínica y pabellón seleccionado
    const getSelectedPavilionInfo = () => {
        if (!selectedPavilion) return null;
        
        const pavilion = pavilions.find(p => p.id === selectedPavilion.id);
        return pavilion;
    };

    const selectedPavilionInfo = getSelectedPavilionInfo();

    return (
        <>
            <style jsx>{`
                .clinic-section {
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                    border-radius: 12px;
                    border: 1px solid #dee2e6;
                }
                .pavilion-btn {
                    border-radius: 8px;
                    border: 2px solid #e9ecef;
                    background: white;
                    transition: all 0.3s ease;
                    min-height: 60px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
                }
                .pavilion-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    border-color: #007bff;
                }
                .pavilion-btn.selected {
                    background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
                    border-color: #007bff;
                    color: white;
                    transform: translateY(-2px);
                    box-shadow: 0 6px 16px rgba(0, 123, 255, 0.3);
                    animation: selectedPulse 0.6s ease-out;
                }
                @keyframes selectedPulse {
                    0% { transform: translateY(-2px) scale(1); }
                    50% { transform: translateY(-3px) scale(1.02); }
                    100% { transform: translateY(-2px) scale(1); }
                }
                .pavilion-btn.selected:hover {
                    background: linear-gradient(135deg, #0056b3 0%, #004085 100%);
                }
                .block-btn {
                    background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                    border: none;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px rgba(40, 167, 69, 0.3);
                    transition: all 0.3s ease;
                }
                .block-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 16px rgba(40, 167, 69, 0.4);
                    background: linear-gradient(135deg, #218838 0%, #1dc29b 100%);
                }
                .selected-info {
                    background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
                    border-radius: 12px;
                    border-left: 4px solid #2196f3;
                }
                .clinic-badge {
                    background: linear-gradient(135deg, #6f42c1 0%, #e83e8c 100%);
                    color: white;
                    border-radius: 20px;
                    font-weight: 600;
                    letter-spacing: 0.5px;
                }
                .bg-info-subtle {
                    background-color: rgba(13, 110, 253, 0.1) !important;
                }
                .bg-primary-subtle {
                    background-color: rgba(13, 110, 253, 0.1) !important;
                }
            `}</style>

            <div className="col-md-12">
                {/* Botón de bloque y información del cirujano */}
                {selectedSurgeon.is_block && (
                    <div className="row mb-4">
                        <div className="col-12">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body p-3">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="me-3">
                                                <i className="mdi mdi-calendar-clock text-success" style={{ fontSize: '24px' }}></i>
                                            </div>
                                            <div>
                                                <h6 className="mb-1 text-dark">
                                                    <i className="mdi mdi-doctor text-primary me-2"></i>
                                                    Cirujano de Bloque
                                                </h6>
                                                <p className="mb-0 text-muted font-size-13">
                                                    {selectedSurgeon.full_name} tiene horarios de bloque disponibles
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            className="btn block-btn text-white d-flex align-items-center px-4 py-2"
                                            onClick={stepSchedule}
                                        >
                                            <i className="mdi mdi-calendar-plus me-2"></i>
                                            Agendar con Bloque
                                            <i className="mdi mdi-chevron-right ms-2"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Información de clínica y pabellón seleccionado */}
                <div className="row mb-4">
                    <div className="col-12">
                        <div className="selected-info p-3">
                            <div className="d-flex align-items-center justify-content-between">
                                <div className="d-flex align-items-center">
                                    <i className="mdi mdi-hospital-building text-primary me-3" style={{ fontSize: '24px' }}></i>
                                    <div>
                                        <h6 className="mb-1 text-dark">
                                            Ubicación para el Procedimiento
                                        </h6>
                                        {selectedPavilionInfo ? (
                                            <div className="d-flex align-items-center gap-3">
                                                <span className="clinic-badge badge px-3 py-2">
                                                    <i className="mdi mdi-hospital me-1"></i>
                                                    {selectedPavilionInfo.clinic?.name || 'Sin clínica'}
                                                </span>
                                                <span className="badge bg-primary px-3 py-2">
                                                    <i className="mdi mdi-bed me-1"></i>
                                                    Pabellón {selectedPavilionInfo.code}
                                                </span>
                                            </div>
                                        ) : (
                                            <div className="d-flex align-items-center gap-2">
                                                <span className="badge bg-warning text-dark px-3 py-2">
                                                    <i className="mdi mdi-alert me-1"></i>
                                                    Por favor, selecciona un pabellón
                                                </span>
                                                <span className="badge bg-info-subtle text-info px-2 py-1 font-size-11">
                                                    <i className="mdi mdi-arrow-down me-1"></i>
                                                    Elige abajo
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="text-end">
                                    <div className="font-size-12 text-muted">Pabellones disponibles</div>
                                    <span className="badge bg-secondary font-size-14 px-2 py-1">
                                        {pavilions.length}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Selección de pabellones agrupados por clínica */}
                <div className="row mb-4">
                    <div className="col-12">
                        <div className="card border-0 shadow-sm">
                            <div className="card-header bg-light border-0 py-3">
                                <h6 className="mb-0 text-dark">
                                    <i className="mdi mdi-medical-bag text-primary me-2"></i>
                                    Seleccionar Pabellón
                                </h6>
                                <p className="mb-0 text-muted font-size-12">
                                    <i className="mdi mdi-hand-pointing-up text-warning me-1"></i>
                                    Primero escoge el pabellón donde se realizará el procedimiento
                                    {!selectedPavilionInfo && (
                                        <span className="badge bg-warning text-dark ms-2 font-size-10">
                                            <i className="mdi mdi-calendar-remove me-1"></i>
                                            Calendario oculto hasta seleccionar
                                        </span>
                                    )}
                                </p>
                            </div>
                            <div className="card-body p-4">
                                {Object.entries(pavilionsByClinic).map(([clinicName, clinicPavilions]) => (
                                    <div key={clinicName} className="clinic-section p-3 mb-3">
                                        <div className="d-flex align-items-center mb-3">
                                            <i className="mdi mdi-hospital-building text-primary me-2"></i>
                                            <h6 className="mb-0 text-dark fw-bold">{clinicName}</h6>
                                            <span className="badge bg-info ms-2 font-size-11">
                                                {clinicPavilions.length} pabellón{clinicPavilions.length > 1 ? 'es' : ''}
                                            </span>
                                        </div>
                                        
                                        <div className="row g-2">
                                            {clinicPavilions.map((pavilion) => {
                                                const isSelected = 
                                                    Number(selectedPavilion ? selectedPavilion.id : -1) === 
                                                    Number(pavilion.id);

                                                return (
                                                    <div className="col-md-3" key={uuid()}>
                                                        <button
                                                            className={`pavilion-btn w-100 d-flex flex-column align-items-center justify-content-center p-3 ${
                                                                isSelected ? 'selected' : ''
                                                            }`}
                                                            onClick={() => handlePavilionSelection(pavilion.id)}
                                                        >
                                                            <div className="d-flex align-items-center mb-2">
                                                                <i className={`mdi mdi-bed me-2 ${isSelected ? 'text-white' : 'text-primary'}`}></i>
                                                                <span className="fw-bold font-size-14">
                                                                    {pavilion.code}
                                                                </span>
                                                            </div>
                                                            <span className={`font-size-12 text-center ${isSelected ? 'text-white' : 'text-muted'}`}>
                                                                {pavilion.name}
                                                            </span>
                                                            {isSelected && (
                                                                <i className="mdi mdi-check-circle mt-2 text-white"></i>
                                                            )}
                                                        </button>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Calendario del pabellón - Solo mostrar si hay pabellón seleccionado */}
                {selectedPavilionInfo ? (
                    <div className="row" ref={calendarRef}>
                        <div className="col-12">
                            <div className="card border-0 shadow-sm">
                                <div className="card-header bg-light border-0 py-3">
                                    <h6 className="mb-0 text-dark">
                                        <i className="mdi mdi-calendar text-primary me-2"></i>
                                        Calendario del Pabellón
                                        <span className="badge bg-primary ms-2">
                                            {selectedPavilionInfo.code}
                                        </span>
                                    </h6>
                                    <p className="mb-0 text-muted font-size-12">
                                        <i className="mdi mdi-information-outline me-1"></i>
                                        Selecciona fecha y hora para tu procedimiento en {selectedPavilionInfo.clinic?.name}
                                    </p>
                                </div>
                                <div className="card-body p-0">
                                    <CalendarPavilion
                                        selectedPavilion={selectedPavilion.id}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="row">
                        <div className="col-12">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body text-center py-5">
                                    <div className="mb-3">
                                        <i className="mdi mdi-calendar-remove text-muted" style={{ fontSize: '48px' }}></i>
                                    </div>
                                    <h6 className="text-muted mb-2">Calendario No Disponible</h6>
                                    <p className="text-muted font-size-13 mb-3">
                                        Selecciona un pabellón arriba para ver su calendario de disponibilidad
                                    </p>
                                    <div className="d-flex justify-content-center align-items-center gap-2">
                                        <i className="mdi mdi-arrow-up text-primary"></i>
                                        <span className="badge bg-primary-subtle text-primary px-3 py-2">
                                            <i className="mdi mdi-hand-pointing-up me-1"></i>
                                            Elige un pabellón arriba
                                        </span>
                                        <i className="mdi mdi-arrow-up text-primary"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default SchedulePavilion;

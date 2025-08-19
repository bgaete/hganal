import React, { useEffect, useState } from 'react';
import { v4 as uuid } from 'uuid';
import moment from 'moment';
import ModalDetail from './Components/ModalDetail';
import usePavilionReservation from '../../../../hooks/usePavilionReservation';

const TableMonth = ({
    pavilions,
    pavilionTable,
    filter,
    datePrev,
    dateNext,
    calendarMatrix,
}) => {
    const [showModalDetail, setShowModalDetail] = useState(false);
    const [pavilionSelected, setPavilionSelected] = useState(null);
    const [hoveredDay, setHoveredDay] = useState(null);
    const { getPavilionReservationId, pavilionReservation } =
        usePavilionReservation();

    const runModalDetail = (row) => {
        getPavilionReservationId(row);
        setPavilionSelected(pavilionReservation);
        setShowModalDetail(true);
    };

    // Estilos CSS modernos
    const calendarStyles = `
        .modern-calendar-container {
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            margin: 20px 0;
            border: 1px solid #e5e7eb;
        }
        
        .calendar-header {
            background: #2a3042;
            color: white;
            padding: 20px;
            text-align: center;
            position: relative;
        }
        
        .nav-button {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .nav-button:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-50%) scale(1.1);
        }
        
        .nav-button.prev {
            left: 20px;
        }
        
        .nav-button.next {
            right: 20px;
        }
        
        .month-title {
            font-size: 24px;
            font-weight: 600;
            text-transform: capitalize;
            color: white;
            margin: 0;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .calendar-table {
            width: 100%;
            border-collapse: collapse;
            background: white;
            table-layout: fixed;
        }
        
        .weekday-header {
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            color: #495057;
            padding: 15px 8px;
            text-align: center;
            font-weight: 600;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            border-bottom: 2px solid #dee2e6;
            width: 14.28%;
        }
        
        .day-cell {
            width: 14.28%;
            min-width: 14.28%;
            max-width: 14.28%;
            height: 120px;
            border: 1px solid #e9ecef;
            vertical-align: top;
            position: relative;
            transition: all 0.3s ease;
            background: #fdfdfd;
        }
        
        .day-cell:hover {
            background: #f8f9fa;
            box-shadow: inset 0 0 0 2px #007bff;
            z-index: 1;
        }
        
        .day-cell.other-month {
            background: #f8f9fa;
            opacity: 0.5;
        }
        
        .day-number {
            position: absolute;
            top: 8px;
            left: 12px;
            font-weight: 600;
            font-size: 16px;
            color: #495057;
            z-index: 2;
        }
        
        .day-number.today {
            background: #007bff;
            color: white;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            position: relative;
            left: 8px;
            top: 4px;
        }
        
        .pavilion-headers {
            background: linear-gradient(135deg, #00bbb8 0%, #00a8a6 100%);
            display: flex;
            margin-top: 30px;
            border-radius: 4px;
            overflow: hidden;
        }
        
        .pavilion-header-item {
            flex: 1;
            color: white;
            text-align: center;
            padding: 8px 4px;
            font-size: 12px;
            font-weight: 600;
            border-right: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .pavilion-header-item:last-child {
            border-right: none;
        }
        
        .reservations-container {
            margin-top: 4px;
            display: flex;
            min-height: 60px;
        }
        
        .pavilion-column {
            flex: 1;
            border-right: 1px solid #e9ecef;
            padding: 4px 2px;
            display: flex;
            flex-direction: column;
            gap: 2px;
        }
        
        .pavilion-column:last-child {
            border-right: none;
        }
        
        .surgeon-chip {
            background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
            color: #1976d2;
            padding: 4px 6px;
            border-radius: 12px;
            font-size: 10px;
            font-weight: 600;
            text-align: center;
            cursor: pointer;
            transition: all 0.2s ease;
            border: 1px solid #90caf9;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .surgeon-chip:hover {
            background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%);
            color: white;
            transform: translateY(-1px);
            box-shadow: 0 3px 8px rgba(33, 150, 243, 0.3);
        }
        
        .surgeon-chip.priority-high {
            background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%);
            color: #d32f2f;
            border-color: #f8bbd9;
        }
        
        .surgeon-chip.priority-high:hover {
            background: linear-gradient(135deg, #f44336 0%, #d32f2f 100%);
            color: white;
        }
        
        .no-reservations {
            color: #9e9e9e;
            font-size: 11px;
            text-align: center;
            padding: 8px;
            font-style: italic;
        }
        
        .weekend {
            background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
        }
        
        .weekend .day-number {
            color: #757575;
        }
        
        .loading-shimmer {
            background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
        }
        
        @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
        }
        
        .stats-badge {
            position: absolute;
            top: 8px;
            right: 8px;
            background: #28a745;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 10px;
            font-weight: bold;
        }
        
        .stats-badge.warning {
            background: #ffc107;
            color: #000;
        }
        
        .stats-badge.danger {
            background: #dc3545;
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
            .day-cell {
                height: 100px;
            }
            
            .day-number {
                font-size: 14px;
            }
            
            .surgeon-chip {
                font-size: 9px;
                padding: 2px 4px;
            }
            
            .pavilion-header-item {
                font-size: 10px;
                padding: 6px 2px;
            }
            
            .month-title {
                font-size: 20px;
            }
            
            .nav-button {
                width: 35px;
                height: 35px;
            }
        }
        
        @media (max-width: 576px) {
            .day-cell {
                height: 80px;
            }
            
            .pavilion-headers {
                margin-top: 25px;
            }
            
            .reservations-container {
                min-height: 40px;
            }
        }
    `;

    const getPavilion = (day) => {
        const pavilionArray = pavilionTable.filter(
            (item) => item.date === moment(day).format('DD-MM-YYYY')
        );

        if (!pavilionArray || pavilionArray.length === 0) {
            return (
                <div className="reservations-container">
                    {pavilions.map((pav, index) => (
                        <div key={pav.id} className="pavilion-column">
                            <div className="no-reservations">
                                Sin reservas
                            </div>
                        </div>
                    ))}
                </div>
            );
        }

        const dayReservations = pavilionArray[0].reservation;

        const pavilionsWithReservations = pavilions.map((pav) => {
            const pavilionReservations = dayReservations.filter(
                (res) => res.pavilion.id === pav.id
            );
            return {
                ...pav,
                reservation: pavilionReservations,
            };
        });

        // Calcular estadísticas del día
        const totalReservations = dayReservations.length;
        const getBadgeClass = () => {
            if (totalReservations === 0) return '';
            if (totalReservations >= 8) return 'danger';
            if (totalReservations >= 5) return 'warning';
            return '';
        };

        return (
            <>
                {totalReservations > 0 && (
                    <div className={`stats-badge ${getBadgeClass()}`}>
                        {totalReservations}
                    </div>
                )}
                <div className="pavilion-headers">
                    {pavilionsWithReservations.map((pav, index) => (
                        <div key={pav.id} className="pavilion-header-item">
                            P{index + 1}
                        </div>
                    ))}
                </div>
                <div className="reservations-container">
                    {pavilionsWithReservations.map((pav) => {
                        const { reservation } = pav;

                        return (
                            <div key={pav.id} className="pavilion-column">
                                {reservation.length > 0 ? (
                                    reservation.map((item, idx) => {
                                        // Solo marcar como alta prioridad si tiene alergia al látex
                                        const hasLatexAllergy = item.allergies?.toLowerCase().includes('latex') ||
                                                              item.allergies?.toUpperCase() === 'SI';

                                        return (
                                            <div
                                                key={uuid()}
                                                className={`surgeon-chip ${hasLatexAllergy ? 'priority-high' : ''}`}
                                                onClick={() => runModalDetail(item.reservation_id)}
                                                title={`Dr. ${item.surgeon.first_name} ${item.surgeon.last_name}\n${item.procedure_name || 'Procedimiento no especificado'}${hasLatexAllergy ? '\n⚠️ ALERGIA AL LÁTEX' : ''}`}
                                            >
                                                {item.surgeon.first_name.charAt(0) +
                                                 item.surgeon.last_name.charAt(0)}
                                                {hasLatexAllergy && <span style={{marginLeft: '2px'}}>⚠️</span>}
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="no-reservations">
                                        —
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </>
        );
    };

    const isToday = (day) => {
        return moment(day).isSame(moment(), 'day');
    };

    const isWeekend = (day) => {
        const dayOfWeek = moment(day).day();
        return dayOfWeek === 0 || dayOfWeek === 6; // Domingo o Sábado
    };

    const isCurrentMonth = (day) => {
        return moment(day).format('MM') === moment(filter.date).format('MM');
    };

    return (
        <>
            <style>{calendarStyles}</style>
            <div className="row">
                <div className="col-md-12">
                    <div className="modern-calendar-container">
                        {/* Header mejorado */}
                        <div className="calendar-header">
                            <button 
                                className="nav-button prev"
                                onClick={() => datePrev()}
                                title="Mes anterior"
                            >
                                <i className="mdi mdi-chevron-left mdi-24px" />
                            </button>
                            
                            <h2 className="month-title">
                                {moment(filter.date).locale('es').format('MMMM YYYY')}
                            </h2>
                            
                            <button 
                                className="nav-button next"
                                onClick={() => dateNext()}
                                title="Mes siguiente"
                            >
                                <i className="mdi mdi-chevron-right mdi-24px" />
                            </button>
                        </div>

                        {/* Tabla del calendario */}
                        <table className="calendar-table">
                            <thead>
                                <tr>
                                    <th className="weekday-header">Lun</th>
                                    <th className="weekday-header">Mar</th>
                                    <th className="weekday-header">Mié</th>
                                    <th className="weekday-header">Jue</th>
                                    <th className="weekday-header">Vie</th>
                                    <th className="weekday-header">Sáb</th>
                                    <th className="weekday-header">Dom</th>
                                </tr>
                            </thead>
                            <tbody>
                                {calendarMatrix.map((week, weekIndex) => (
                                    <tr key={`week-${weekIndex}`}>
                                        {week.map((day, dayIndex) => {
                                            const cellClasses = [
                                                'day-cell',
                                                isWeekend(day) ? 'weekend' : '',
                                                !isCurrentMonth(day) ? 'other-month' : ''
                                            ].filter(Boolean).join(' ');

                                            return (
                                                <td
                                                    key={`day-${weekIndex}-${dayIndex}`}
                                                    className={cellClasses}
                                                    onMouseEnter={() => setHoveredDay(day)}
                                                    onMouseLeave={() => setHoveredDay(null)}
                                                >
                                                    {isCurrentMonth(day) && (
                                                        <>
                                                            <div className={`day-number ${isToday(day) ? 'today' : ''}`}>
                                                                {moment(day).format('DD')}
                                                            </div>

                                                            {pavilions.length > 0 ? (
                                                                getPavilion(day)
                                                            ) : (
                                                                <div className="no-reservations" style={{marginTop: '30px'}}>
                                                                    No hay pabellones disponibles
                                                                </div>
                                                            )}
                                                        </>
                                                    )}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Modal */}
                    {showModalDetail && pavilionSelected && (
                        <ModalDetail
                            pavilionReservation={pavilionSelected}
                            show={showModalDetail}
                            handleClose={() => {
                                setShowModalDetail(false);
                                setPavilionSelected(null);
                            }}
                        />
                    )}
                </div>
            </div>
        </>
    );
};

export default TableMonth;
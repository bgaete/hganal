import React, { useEffect, useState } from 'react';
import { v4 as uuid } from 'uuid';

const TableDay = ({ pavilionTable }) => {
    let prev_pab = '';
    const hoursBetween = (start, end) =>
        (
            end.split(':')[0] -
            start.split(':')[0] +
            (end.split(':')[1] - start.split(':')[1]) / 60
        ).toFixed(2);

    // Estilos CSS en línea para la tabla mejorada
    const tableStyles = `
        .improved-table-container {
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            border-radius: 8px;
            overflow-x: auto;
            overflow-y: visible;
            background: white;
            margin: 20px 0;
            max-width: 100%;
        }

        .improved-table {
            width: 100%;
            min-width: 1400px; /* Ancho mínimo para evitar que se comprima demasiado */
            border-collapse: collapse;
            font-size: 13px;
            margin: 0;
        }

        .improved-table thead th {
            background: #2a3042;
            color: white;
            font-weight: 600;
            padding: 12px 8px;
            text-align: center;
            border: none;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            position: sticky;
            top: 0;
            z-index: 10;
            white-space: nowrap;
        }

        .improved-table tbody tr {
            transition: all 0.2s ease;
            border-bottom: 1px solid #e9ecef;
        }

        .improved-table tbody tr:hover {
            background-color: #f8f9fa;
            transform: translateY(-1px);
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .improved-table tbody tr:nth-child(even) {
            background-color: #fdfdfd;
        }

        .improved-table td {
            padding: 10px 8px;
            border: none;
            vertical-align: middle;
            font-size: 12px;
            line-height: 1.4;
            white-space: nowrap;
        }

        .pavilion-header {
            background: #00bbb8;
            color: white !important;
            font-weight: bold;
            text-align: left;
            padding: 15px !important;
            font-size: 16px;
            text-transform: uppercase;
            letter-spacing: 1px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            white-space: nowrap;
        }

        .time-cell {
            font-weight: 600;
            color: #495057;
            background-color: #f1f3f4;
            border-left: 4px solid #007bff;
            min-width: 120px;
        }

        .patient-cell {
            font-weight: 500;
            color: #212529;
            min-width: 180px;
            max-width: 200px;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .surgeon-cell {
            font-weight: 500;
            color: #0056b3;
            min-width: 180px;
            max-width: 200px;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .procedure-cell {
            font-style: italic;
            color: #6c757d;
            min-width: 200px;
            max-width: 250px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .allergy-yes {
            background-color: #fff3cd;
            color: #856404;
            font-weight: bold;
            text-align: center;
            border-radius: 4px;
            padding: 4px 8px;
            white-space: nowrap;
        }

        .allergy-no {
            background-color: #d1edff;
            color: #0c5460;
            text-align: center;
            border-radius: 4px;
            padding: 4px 8px;
            white-space: nowrap;
        }

        .anesthesia-yes {
            background-color: #ffeaa7;
            color: #d63031;
            font-weight: bold;
            text-align: center;
            border-radius: 4px;
            padding: 4px 8px;
            border: 1px solid #fdcb6e;
            white-space: nowrap;
        }

        .anesthesia-no {
            background-color: #d5f4e6;
            color: #00b894;
            font-weight: bold;
            text-align: center;
            border-radius: 4px;
            padding: 4px 8px;
            border: 1px solid #00cec9;
            white-space: nowrap;
        }

        .duration-badge {
            background-color: #e3f2fd;
            color: #1976d2;
            padding: 4px 8px;
            border-radius: 12px;
            font-weight: 500;
            text-align: center;
            font-size: 11px;
            white-space: nowrap;
        }

        .phone-cell {
            font-family: 'Courier New', monospace;
            color: #6c757d;
            min-width: 120px;
        }

        .id-cell {
            font-family: 'Courier New', monospace;
            font-weight: 500;
            color: #495057;
            min-width: 120px;
        }

        .observations-cell {
            min-width: 150px;
            max-width: 200px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            color: #6c757d;
            font-size: 11px;
            position: relative;
        }

        .observations-cell:hover {
            white-space: normal;
            overflow: visible;
            background-color: #fff;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            position: absolute;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            max-width: 300px;
        }

        .destine-cell {
            font-weight: 500;
            color: #28a745;
            text-transform: uppercase;
            font-size: 11px;
            min-width: 100px;
        }

        /* Indicador de scroll horizontal para móviles */
        .scroll-indicator {
            display: none;
            background: linear-gradient(90deg, #007bff, #28a745);
            color: white;
            text-align: center;
            padding: 8px;
            font-size: 11px;
            border-radius: 4px 4px 0 0;
            position: sticky;
            left: 0;
            z-index: 5;
        }

        @media (max-width: 1200px) {
            .scroll-indicator {
                display: block;
            }

            .improved-table-container {
                border: 2px solid #007bff;
                border-radius: 8px;
            }
        }

        @media (max-width: 992px) {
            .improved-table {
                font-size: 11px;
                min-width: 1200px;
            }

            .improved-table th,
            .improved-table td {
                padding: 8px 6px;
                font-size: 10px;
            }

            .pavilion-header {
                font-size: 14px;
                padding: 12px !important;
            }
        }

        @media (max-width: 768px) {
            .improved-table {
                font-size: 10px;
                min-width: 1100px;
            }

            .improved-table th,
            .improved-table td {
                padding: 6px 4px;
                font-size: 9px;
            }

            .pavilion-header {
                font-size: 12px;
                padding: 10px !important;
            }

            .duration-badge,
            .allergy-yes,
            .allergy-no,
            .anesthesia-yes,
            .anesthesia-no {
                padding: 2px 4px;
                font-size: 8px;
            }
        }

        @media (max-width: 576px) {
            .improved-table {
                min-width: 1000px;
            }

            .improved-table-container {
                margin: 10px 0;
                border-radius: 6px;
            }
        }
    `;

    return (
        <>
            <style>{tableStyles}</style>
            <div className="row">
                <div className="col-md-12">
                    <div className="improved-table-container">
                        <div className="scroll-indicator">
                            👈 Desliza horizontalmente para ver más columnas 👉
                        </div>
                        <table className="improved-table">
                            <thead>
                                <tr>
                                    <th>Hora Pab</th>
                                    <th>Hora Ingreso</th>
                                    <th>Destino</th>
                                    <th>T.Op (hrs)</th>
                                    <th>RUT</th>
                                    <th>Teléfono</th>
                                    <th>Paciente</th>
                                    <th>Cirugías</th>
                                    <th>Médico (Dres)</th>
                                    <th>¿Alergia Látex?</th>
                                    <th>¿Req. Anestesia?</th>
                                    <th>Otros</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pavilionTable.map((table, index) => {
                                    const new_pab =
                                        index === 0 ||
                                        table.pavilion_name !==
                                            pavilionTable[index - 1].pavilion_name;
                                    prev_pab = table.pavilion_name;

                                    // Usar el campo require_anesthetist_staff directamente desde la respuesta
                                    const requiresAnesthesia = table.require_anesthetist_staff === 'SI';

                                    const hasLatexAllergy = table.allergies?.toUpperCase() === 'SI' ||
                                                          table.allergies?.toLowerCase().includes('latex');

                                    return (
                                        <React.Fragment key={`${table.pavilion_name}-${index}-${uuid()}`}>
                                            {new_pab && (
                                                <tr>
                                                    <td colSpan={12} className="pavilion-header">
                                                        🏥 {table.pavilion_name}
                                                    </td>
                                                </tr>
                                            )}
                                            <tr>
                                                <td className="time-cell">
                                                    <strong>
                                                        {table.start_hour_request !== ''
                                                            ? `${table.start_hour_request} - ${table.end_hour_request}`
                                                            : `${table.start_hour} - ${table.end_hour}`}
                                                    </strong>
                                                </td>
                                                <td className="time-cell">
                                                    {table.start_hour_request !== ''
                                                        ? `${table.start_hour} - ${table.end_hour}`
                                                        : ''}
                                                </td>
                                                <td className="destine-cell">
                                                    {table.destine}
                                                </td>
                                                <td>
                                                    <span className="duration-badge">
                                                        {table.start_hour_request !== ''
                                                            ? hoursBetween(
                                                                  table.start_hour_request,
                                                                  table.end_hour_request
                                                              )
                                                            : hoursBetween(
                                                                  table.start_hour,
                                                                  table.end_hour
                                                              )}h
                                                    </span>
                                                </td>
                                                <td className="id-cell">
                                                    {table.patient.id_number}
                                                </td>
                                                <td className="phone-cell">
                                                    {table.patient.phone}
                                                </td>
                                                <td className="patient-cell">
                                                    {
                                                        (() => {
                                                            const parts = table.patient.first_name.trim().split(/\s+/);
                                                            return parts.length === 1
                                                            ? [
                                                                table.patient.first_name,
                                                                table.patient.last_name,
                                                                table.patient.second_last_name
                                                                ]
                                                                .filter(Boolean)
                                                                .join(' ')
                                                            : table.patient.first_name;
                                                        })()
                                                    }
                                                </td>
                                                <td className="procedure-cell">
                                                    {table.procedure_name}
                                                </td>
                                                <td className="surgeon-cell">
                                                    {
                                                        (() => {
                                                            const parts = table.surgeon.first_name.trim().split(/\s+/);
                                                            return parts.length === 1
                                                            ? [
                                                                table.surgeon.first_name,
                                                                table.surgeon.last_name,
                                                                table.surgeon.second_last_name
                                                                ]
                                                                .filter(Boolean)
                                                                .join(' ')
                                                            : table.surgeon.full_name;
                                                        })()
                                                    }
                                                </td>
                                                <td className="text-center">
                                                    <span className={hasLatexAllergy ? 'allergy-yes' : 'allergy-no'}>
                                                        {hasLatexAllergy ? '⚠️ SÍ' : '✅ NO'}
                                                    </span>
                                                </td>
                                                <td className="text-center">
                                                    <span className={requiresAnesthesia ? 'anesthesia-yes' : 'anesthesia-no'}>
                                                        {requiresAnesthesia ? '💉 SÍ' : '🚫 NO'}
                                                    </span>
                                                    {requiresAnesthesia && (
                                                        <div style={{ fontSize: '11px', marginTop: '6px' }}>
                                                            <strong>👨‍⚕️ Anestesista:</strong>{' '}
                                                            {table.text_anesthetist_staff
                                                                ? table.text_anesthetist_staff
                                                                : '❓ No Informado'}
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="observations-cell" title={table.observations}>
                                                    {table.observations}
                                                </td>
                                            </tr>
                                        </React.Fragment>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TableDay;

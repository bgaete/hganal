import React, { useEffect, useState } from 'react';
import { v4 as uuid } from 'uuid';

const getPavilionWeek = (pavilionTable) => {
    const lunes = [];
    const martes = [];
    const miercoles = [];
    const jueves = [];
    const viernes = [];
    const sabado = [];
    const domingo = [];

    if (pavilionTable && pavilionTable.length > 0) {
        pavilionTable.map((item) => {
            if (item.day == 'lunes') {
                lunes.push(item);
            }
            if (item.day == 'martes') {
                martes.push(item);
            }
            if (item.day == 'miércoles') {
                miercoles.push(item);
            }
            if (item.day == 'jueves') {
                jueves.push(item);
            }
            if (item.day == 'viernes') {
                viernes.push(item);
            }
            if (item.day == 'sabado') {
                sabado.push(item);
            }
            if (item.day == 'domingo') {
                domingo.push(item);
            }
        });
    }
    return (
        <>
            <tr style={{ backgroundColor: '#eff3f6' }}>
                <th colSpan={4}>LUNES</th>
            </tr>
            <tr
                style={{
                    backgroundColor: '#70d8c6',
                }}
            >
                <th>PAB-1</th>
                <th>PAB-2</th>
                <th>PAB-3</th>
                <th>PAB-4</th>
            </tr>
            {lunes.map((item) => {
                return getPavilion(item);
            })}
            <tr style={{ backgroundColor: '#eff3f6' }}>
                <th colSpan={4}>MARTES</th>
            </tr>
            <tr
                style={{
                    backgroundColor: '#70d8c6',
                }}
            >
                <th>PAB-1</th>
                <th>PAB-2</th>
                <th>PAB-3</th>
                <th>PAB-4</th>
            </tr>
            {martes.map((item) => {
                return getPavilion(item);
            })}
            <tr style={{ backgroundColor: '#eff3f6' }}>
                <th colSpan={4}>MIERCOLES</th>
            </tr>
            <tr
                style={{
                    backgroundColor: '#70d8c6',
                }}
            >
                <th>PAB-1</th>
                <th>PAB-2</th>
                <th>PAB-3</th>
                <th>PAB-4</th>
            </tr>
            {miercoles.map((item) => {
                return getPavilion(item);
            })}
            <tr style={{ backgroundColor: '#eff3f6' }}>
                <th colSpan={4}>JUEVES</th>
            </tr>
            <tr
                style={{
                    backgroundColor: '#70d8c6',
                }}
            >
                <th>PAB-1</th>
                <th>PAB-2</th>
                <th>PAB-3</th>
                <th>PAB-4</th>
            </tr>
            {jueves.map((item) => {
                return getPavilion(item);
            })}
            <tr style={{ backgroundColor: '#eff3f6' }}>
                <th colSpan={4}>VIERNES</th>
            </tr>
            <tr
                style={{
                    backgroundColor: '#70d8c6',
                }}
            >
                <th>PAB-1</th>
                <th>PAB-2</th>
                <th>PAB-3</th>
                <th>PAB-4</th>
            </tr>
            {viernes.map((item) => {
                return getPavilion(item);
            })}
            <tr style={{ backgroundColor: '#eff3f6' }}>
                <th colSpan={4}>SABADO</th>
            </tr>
            <tr
                style={{
                    backgroundColor: '#70d8c6',
                }}
            >
                <th>PAB-1</th>
                <th>PAB-2</th>
                <th>PAB-3</th>
                <th>PAB-4</th>
            </tr>
            {sabado.map((item) => {
                return getPavilion(item);
            })}
            <tr style={{ backgroundColor: '#eff3f6' }}>
                <th colSpan={4}>DOMINGO</th>
            </tr>
            <tr
                style={{
                    backgroundColor: '#70d8c6',
                }}
            >
                <th>PAB-1</th>
                <th>PAB-2</th>
                <th>PAB-3</th>
                <th>PAB-4</th>
            </tr>
            {domingo.map((item) => {
                return getPavilion(item);
            })}
        </>
    );
};

const getPavilion = (reservation) => {
    return (
        <>
            <tr>
                {reservation.pavilion_name == 'PAB-01' ? (
                    <td>
                        <p>{reservation.surgeon.first_name}</p>
                        <p>
                            {reservation.surgeon.phone_code +
                                reservation.surgeon.phone}
                        </p>
                        <p>
                            {reservation.start_hour +
                                ' - ' +
                                reservation.end_hour}
                        </p>
                    </td>
                ) : (
                    <td></td>
                )}
                {reservation.pavilion_name == 'PAB-02' ? (
                    <td>
                        <p>{reservation.surgeon.first_name}</p>
                        <p>
                            {reservation.surgeon.phone_code +
                                reservation.surgeon.phone}
                        </p>
                        <p>
                            {reservation.start_hour +
                                ' - ' +
                                reservation.end_hour}
                        </p>
                    </td>
                ) : (
                    <td></td>
                )}
                {reservation.pavilion_name == 'PAB-03' ? (
                    <td>
                        <p>{reservation.surgeon.first_name}</p>
                        <p>
                            {reservation.surgeon.phone_code +
                                reservation.surgeon.phone}
                        </p>
                        <p>
                            {reservation.start_hour +
                                ' - ' +
                                reservation.end_hour}
                        </p>
                    </td>
                ) : (
                    <td></td>
                )}
                {reservation.pavilion_name == 'PAB-04' ? (
                    <td>
                        <p>{reservation.surgeon.first_name}</p>
                        <p>
                            {reservation.surgeon.phone_code +
                                reservation.surgeon.phone}
                        </p>
                        <p>
                            {reservation.start_hour +
                                ' - ' +
                                reservation.end_hour}
                        </p>
                    </td>
                ) : (
                    <td></td>
                )}
            </tr>
        </>
    );
};

const TableWeek = ({ pavilionTable }) => {
    return (
        <div className="row">
            <div className="col-md-12">
                <table className="table table-bordered">
                    <tbody key={uuid()}>{getPavilionWeek(pavilionTable)}</tbody>
                </table>
            </div>
        </div>
    );
};

export default TableWeek;

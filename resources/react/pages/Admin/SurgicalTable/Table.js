import React, { Fragment, useEffect, useState } from 'react';
import { v4 as uuid } from 'uuid';
import * as moment from 'moment';

const Table = ({ tableHeaders, surgicalTable }) => {
    const gray = '#C0C0C0';
    const green = '#E2EEDA';
    const greenDark = '#C4D79B';

    return (
        <div className="row">
            <div className="col-md-12">
                <div className="table-responsive">
                    <table className="table table-bordered">
                        <thead
                            style={{
                                padding: '2px',
                                backgroundColor: gray,
                            }}
                        >
                            <tr>
                                {tableHeaders.map((header) => (
                                    <th key={uuid()} scope="col">
                                        {header}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody key={uuid()}>
                            {Object.keys(surgicalTable).map(
                                (keyName, keyIndex) => {
                                    return (
                                        <Fragment>
                                            <tr>
                                                <td
                                                    className="bold"
                                                    style={{
                                                        padding: '2px',
                                                        background: green,
                                                    }}
                                                    colSpan={
                                                        tableHeaders.length
                                                    }
                                                >
                                                    PABELLÓN {keyName}
                                                </td>
                                            </tr>
                                            {surgicalTable[keyName].length >
                                            0 ? (
                                                <Fragment>
                                                    {surgicalTable[keyName].map(
                                                        (item) => {
                                                            return (
                                                                <tr>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.date
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.time
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.surgery_type
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.room_name
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.time_box
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.patient_id_number
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.patient_phone
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.patient_full_name
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {item.procedures.map(
                                                                            (
                                                                                procedure,
                                                                                index
                                                                            ) => {
                                                                                return (
                                                                                    <div>
                                                                                        {procedure.name +
                                                                                            (index +
                                                                                                1 ==
                                                                                            item
                                                                                                .procedures
                                                                                                .length
                                                                                                ? ''
                                                                                                : ' + ')}
                                                                                    </div>
                                                                                );
                                                                            }
                                                                        )}
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.surgeon_full_name
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.anesthetist_full_name
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.allergies
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.box
                                                                        }
                                                                    </td>
                                                                    <td className="nowrap-cell">
                                                                        {
                                                                            item.observations
                                                                        }
                                                                    </td>
                                                                </tr>
                                                            );
                                                        }
                                                    )}
                                                </Fragment>
                                            ) : (
                                                <tr>
                                                    <td
                                                        colSpan={
                                                            tableHeaders.length
                                                        }
                                                    >
                                                        Nada Agendado
                                                    </td>
                                                </tr>
                                            )}
                                        </Fragment>
                                    );
                                }
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Table;

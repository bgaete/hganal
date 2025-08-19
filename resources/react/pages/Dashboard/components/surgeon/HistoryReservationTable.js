import React from 'react';
import DefaultTable from '../../../../components/default/DefaultTable';
// import ModalDetail from '../PavilionRequest/ModalDetail';
import moment from 'moment';
import { roomTypes } from '../../../../helpers/mapper';
import LabelRequestStatus from './LabelStatusHistoryReservation';

const HistoryReservationTable = ({ objects, tableLoaded }) => {
    const [showModalDetail, setShowModalDetail] = React.useState(false);
    const [pavilionReservationSelected, setPavilionReservationSelected] =
        React.useState(null);

    // const runModalDetail = (row) => {
    //     setPavilionReservationSelected(row);
    //     setShowModalDetail(true);
    // };

    const columns = [
        {
            text: 'Nº Solitud',
            dataField: 'id',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                // return cell ? (
                //     <button
                //         type="button"
                //         className="btn btn-link"
                //         // onClick={() => runModalDetail(row)}
                //         title={`Detalle de la solicitud #${row.id}`}
                //     >
                //         #{cell}
                //     </button>
                // ) : null;
                return '#' + cell;
            },
        },
        // {
        //     text: 'F. Solicitud',
        //     dataField: 'request_date',
        //     sort: true,
        //     classes: 'nowrap-cell align-top',
        //     headerClasses: 'nowrap-cell',
        //     formatter: (cell, row) => {
        //         return cell ? (
        //             <div>
        //                 <div className="font-12">
        //                     <b>Fecha:</b> {moment(cell).format('DD-MM-YYYY')}
        //                 </div>
        //                 <div className="font-12">
        //                     <b>Hora:</b> {moment(cell).format('HH:mm:ss')}
        //                 </div>
        //             </div>
        //         ) : null;
        //     },
        // },
        {
            text: 'Horario',
            dataField: 'start_date',
            sort: true,
            classes: 'nowrap-cell align-top',
            headerClasses: 'nowrap-cell',
            formatter: (cell, row) => {
                return cell ? (
                    <div>
                        <div className="font-12">
                            <b>Fecha:</b> {moment(cell).format('DD-MM-YYYY')}
                        </div>
                        <div className="font-12">
                            <b>Hora:</b>{' '}
                            {moment(row.start_date).format('HH:mm')} -{' '}
                            {moment(row.end_date).format('HH:mm')}
                        </div>
                    </div>
                ) : null;
            },
        },
        {
            text: 'Cirugías',
            dataField: 'procedures',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                console.log(row);
                return cell && cell.length > 0 ? (
                    <div>
                        {cell.map((procedure) => {
                            return (
                                <label className="d-block font-size-12">
                                    <b>- {procedure.name}</b>
                                </label>
                            );
                        })}

                        {/*<label className="d-block font-size-12 badge bg-success">*/}
                        {/*    SI*/}
                        {/*</label>*/}
                        {/*<label className="d-block font-size-12">*/}
                        {/*    <b>Noches de Hospitalización:</b>{' '}*/}
                        {/*    {row.hospitalized_days}*/}
                        {/*</label>*/}
                        {/*<label className="d-block font-size-12">*/}
                        {/*    <b>Tipo de Habitación :</b>{' '}*/}
                        {/*    {roomTypes[row.room_type]}*/}
                        {/*</label>*/}
                    </div>
                ) : (
                    <div>
                        <label className="d-block font-size-12 badge bg-danger">
                            Sin cirugías
                        </label>
                    </div>
                );
            },
        },
        {
            text: (
                <span>
                    ¿Require
                    <br />
                    Hospitalización?
                </span>
            ),
            dataField: 'is_hospitalized',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return cell ? (
                    <div>
                        <label className="d-block font-size-12 badge bg-success">
                            SI
                        </label>
                        <label className="d-block font-size-12">
                            <b>Noches de Hospitalización:</b>{' '}
                            {row.hospitalized_days}
                        </label>
                        <label className="d-block font-size-12">
                            <b>Tipo de Habitación :</b>{' '}
                            {roomTypes[row.room_type]}
                        </label>
                    </div>
                ) : (
                    <div>
                        <label className="d-block font-size-12 badge bg-danger">
                            NO
                        </label>
                    </div>
                );
            },
        },
        {
            text: (
                <span>
                    ¿Require
                    <br />
                    Anestesista?
                </span>
            ),
            dataField: 'require_anesthetist_staff',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return cell ? (
                    <label className="d-block font-size-12 badge bg-success">
                        SI
                    </label>
                ) : (
                    <label className="d-block font-size-12 badge bg-danger">
                        NO
                    </label>
                );
            },
        },
        {
            text: 'Estado',
            dataField: 'reservation_status',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return <LabelRequestStatus status={cell} />;
            },
        },
    ];

    return (
        <>
            <DefaultTable
                columns={columns}
                objects={objects}
                tableLoaded={tableLoaded}
                pagination={true}
                order={false}
            />

            {/*{*/}
            {/*    pavilionReservationSelected ?*/}
            {/*        <ModalDetail*/}
            {/*            pavilionReservation={pavilionReservationSelected}*/}
            {/*            show={showModalDetail}*/}
            {/*            handleClose={() => {*/}
            {/*                setShowModalDetail(false);*/}
            {/*                setPavilionReservationSelected(null);*/}
            {/*            }}*/}
            {/*        />*/}
            {/*    : null*/}
            {/*}*/}
        </>
    );
};

export default HistoryReservationTable;

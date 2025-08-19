import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import { HolidayCalendarContext } from '../../../context/Admin/HolidayCalendarContext';
import useHolidayCalendars from '../../../hooks/useHolidayCalendar';
import moment from 'moment';

const List = () => {
    const {
        holidayCalendars,
        loadingHolidayCalendars,
        getHolidayCalendars,
        destroyHolidayCalendar,
    } = useHolidayCalendars();

    const { showModalHolidayCalendarCreate, showModalHolidayCalendarEdit } =
        useContext(HolidayCalendarContext);

    useEffect(() => {
        index();
    }, []);

    const index = () => {
        getHolidayCalendars().then();
    };

    const columns = [
        {
            text: 'Nº',
            dataField: 'id',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
        },
        {
            text: 'Nombre',
            dataField: 'name',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${row.name}`;
            },
        },
        {
            text: 'Fecha',
            dataField: 'date',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${moment(cell).format('DD-MM-YYYY')}`;
            },
        },
        {
            text: 'Acciones',
            dataField: '',
            sort: false,
            classes: 'nowrap-cell nowrap-cell-no-min',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return (
                    <div className="row px-3" style={{ width: 'max-content' }}>
                        <div className="col-auto px-1">
                            <span
                                onClick={() =>
                                    showModalHolidayCalendarEdit(row.id, index)
                                }
                                className="text-warning icon-pointer mx-2"
                                title="Editar"
                            >
                                <i className="mdi mdi-pencil font-size-18" />
                            </span>
                        </div>
                        <div className="col-auto px-1">
                            <span
                                onClick={() =>
                                    destroyHolidayCalendar(
                                        row.id,
                                        row.first_name
                                    )
                                }
                                className="text-danger icon-pointer mx-2"
                                title="Eliminar"
                            >
                                <i className="mdi mdi-delete font-size-18" />
                            </span>
                        </div>
                    </div>
                );
            },
        },
    ];

    return (
        <DefaultContainer
            title="días bloqueados"
            breadcrumbItem="Gestión de días bloqueados"
            card
        >
            <DefaultToolBar
                right={
                    <div className="col-auto">
                        <button
                            className="btn btn-primary waves-effect waves-light btn-sm"
                            onClick={() =>
                                showModalHolidayCalendarCreate(index)
                            }
                        >
                            <i className="fa fa-plus" /> Nuevo
                        </button>
                    </div>
                }
            />

            <DefaultTable
                columns={columns}
                objects={holidayCalendars}
                tableLoaded={!loadingHolidayCalendars}
                pagination={false}
                order={false}
            />
        </DefaultContainer>
    );
};

export default List;

import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import { ProcedureContext } from '../../../context/Admin/ProcedureContext';
import useProcedures from '../../../hooks/useProcedure';
import moment from 'moment';
import { formatMoney } from '../../../helpers/globalUtils';
import ActiveControl from '../../components/ActiveControl';

const List = () => {
    const { procedures, loadingProcedures, getProcedures, setDefaultBiopsia } =
        useProcedures();

    const { showModalProcedureCreate, showModalProcedureEdit } =
        useContext(ProcedureContext);

    useEffect(() => {
        index();
    }, []);

    const index = () => {
        getProcedures().then();
    };
    const defaultBiopsy = (id, active) => {
        setDefaultBiopsia(active, id, procedures);
    };

    const columns = [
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
                                    showModalProcedureEdit(row.id, index)
                                }
                                className="text-warning icon-pointer mx-2"
                                title="Editar"
                            >
                                <i className="mdi mdi-pencil font-size-18" />
                            </span>
                        </div>
                    </div>
                );
            },
        },
        {
            text: 'Código',
            dataField: 'code',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${cell}`;
            },
        },
        {
            text: 'Nombre',
            dataField: 'name',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${cell}`;
            },
        },
        {
            text: 'Tiempo',
            dataField: 'time_block',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${cell}`;
            },
        },
        {
            text: (
                <span>
                    Precio
                    <br />
                    Ambulatoria
                </span>
            ),
            dataField: 'price_hospitalization_ambulatory',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                if (cell) {
                    return `${formatMoney(cell)}`;
                }
            },
        },

        {
            text: (
                <span>
                    Precio Hospitalización
                    <br />
                    Habitación Compartida
                </span>
            ),
            dataField: 'price_hospitalization_night_shared',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                if (cell) {
                    return `${formatMoney(cell)}`;
                }
            },
        },
        {
            text: (
                <span>
                    Precio Hospitalización
                    <br />
                    Habitación Individual
                </span>
            ),
            dataField: 'price_hospitalization_night_individual',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                if (cell) {
                    return `${formatMoney(cell)}`;
                }
            },
        },
        {
            text: (
                <span>
                    Recomendación
                    <br />
                    Muestra Clínica
                </span>
            ),
            dataField: 'recommended_minimum_clinical_samples',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${cell}`;
            },
        },
        {
            text: (
                <span>
                    Es Visible en
                    <br />
                    Presupuestos
                </span>
            ),
            dataField: 'is_visible',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${cell == 1 ? 'Si' : 'No'}`;
            },
        },
        // {
        //     text: (
        //         <span>
        //             Por Defecto
        //             <br />
        //             Biopsia
        //         </span>
        //     ),
        //     dataField: 'is_default_biopsy',
        //     sort: true,
        //     classes: '',
        //     headerClasses: '',
        //     formatter: (cell, row) => {
        //         return (
        //             <ActiveControl
        //                 status={cell}
        //                 id={row.id}
        //                 callback={() => defaultBiopsy(row.id, !cell)}
        //             />
        //         );
        //     },
        // },
    ];

    return (
        <DefaultContainer
            title="Procedimientos"
            breadcrumbItem="Gestión de procedimientos"
            card
        >
            <DefaultToolBar
                right={
                    <div className="col-auto">
                        <button
                            className="btn btn-primary waves-effect waves-light btn-sm"
                            onClick={() => showModalProcedureCreate(index)}
                        >
                            <i className="fa fa-plus" /> Nuevo
                        </button>
                    </div>
                }
            />

            <DefaultTable
                columns={columns}
                objects={procedures}
                tableLoaded={!loadingProcedures}
                pagination={true}
                order={false}
            />
        </DefaultContainer>
    );
};

export default List;

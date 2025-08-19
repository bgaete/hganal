import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import { SupplyContext } from '../../../context/Admin/SupplyContext';
import useSupplies from '../../../hooks/useSupply';
import moment from 'moment';
import { formatMoney } from '../../../helpers/globalUtils';
import ActiveControl from '../../components/ActiveControl';

const List = () => {
    const { supplies, loadingSupplies, getSupplies, setActive } = useSupplies();

    const { showModalSupplyCreate, showModalSupplyEdit } =
        useContext(SupplyContext);

    useEffect(() => {
        index();
    }, []);

    const index = () => {
        getSupplies().then();
    };

    const columns = [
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
        //            $supply->code = $request->code;
        //             $supply->description = $request->description;
        //             $supply->stock = $request->stock;
        //             $supply->price = $request->price;
        {
            text: 'Descripción',
            dataField: 'description',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${cell ?? ''}`;
            },
        },
        {
            text: 'Stock',
            dataField: 'stock',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${cell}`;
            },
        },
        {
            text: 'Precio',
            dataField: 'price',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${cell}`;
            },
        },
        {
            text: <span>Activo</span>,
            dataField: 'is_active',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return (
                    <ActiveControl
                        status={cell}
                        id={row.id}
                        callback={() => setActive(!cell, row.id, supplies)}
                    />
                );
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
                                    showModalSupplyEdit(row.id, index)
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
    ];

    return (
        <DefaultContainer
            title="Insumos"
            breadcrumbItem="Gestión de insumos"
            card
        >
            <DefaultToolBar
                right={
                    <div className="col-auto">
                        <button
                            className="btn btn-primary waves-effect waves-light btn-sm"
                            onClick={() => showModalSupplyCreate(index)}
                        >
                            <i className="fa fa-plus" /> Nuevo
                        </button>
                    </div>
                }
            />

            <DefaultTable
                columns={columns}
                objects={supplies}
                tableLoaded={!loadingSupplies}
                pagination={true}
                order={false}
            />
        </DefaultContainer>
    );
};

export default List;

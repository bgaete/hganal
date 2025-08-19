import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import { SettingContext } from '../../../context/Admin/SettingContext';
import useSettings from '../../../hooks/useSetting';
import moment from 'moment';

const List = () => {
    const { settings, loadingSettings, getSettings } = useSettings();

    const { showModalSettingCreate, showModalSettingEdit } =
        useContext(SettingContext);

    useEffect(() => {
        index();
    }, []);

    const index = () => {
        getSettings().then();
    };

    const columns = [
        {
            text: 'Valor',
            dataField: 'value',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${cell}`;
            },
        },
        {
            text: 'Descripcion',
            dataField: 'description',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${cell}`;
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
                                    showModalSettingEdit(row.id, index)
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
            title="Configuraciones"
            breadcrumbItem="Gestión de configuraciones"
            card
        >
            <DefaultToolBar
            // right={
            //     <div className="col-auto">
            //         <button
            //             className="btn btn-primary waves-effect waves-light btn-sm"
            //             onClick={() =>
            //                 showModalSettingCreate(index)
            //             }
            //         >
            //             <i className="fa fa-plus" /> Nuevo
            //         </button>
            //     </div>
            // }
            />

            <DefaultTable
                columns={columns}
                objects={settings}
                tableLoaded={!loadingSettings}
                pagination={false}
                order={false}
            />
        </DefaultContainer>
    );
};

export default List;

import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import { Link } from 'react-router-dom';
import { ADMIN_ROUTES } from '../../../routes/AdminRoutes';
import usePavilion from '../../../hooks/usePavilion';
import { PavilionContext } from '../../../context/Admin/PavilionContext';
import { AuthContext } from '../../../context/AuthContext';

const List = () => {
    const { pavilions, loadingPavilions, getPavilions } = usePavilion();

    useEffect(() => {
        index();
    }, []);

    const index = () => {
        getPavilions().then();
    };
    const { auth } = useContext(AuthContext);
    const can = (permission) =>
        !!(auth.permissions || []).find((element) => element === permission);

    const { showModalPavilionCreate } = useContext(PavilionContext);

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
                return cell;
            },
        },
        {
            text: 'Código',
            dataField: 'code',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
        },
        {
            text: 'Clínica',
            dataField: 'clinic.name',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
        },
        {
            text: 'Descripción',
            dataField: 'description',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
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
                        {can('admin.pavilions.show') ? (
                            <div className="col-auto px-1">
                                <Link
                                    to={ADMIN_ROUTES.DETAIL_PAVILION.path.replace(
                                        ':pavilion_id',
                                        row.id
                                    )}
                                    className="text-warning icon-pointer mx-2"
                                    title="Editar"
                                >
                                    <i className="mdi mdi-pencil font-size-18" />
                                </Link>
                            </div>
                        ) : null}
                        {/*<div className="col-auto px-1">*/}
                        {/*    <span*/}
                        {/*        // onClick={() =>*/}
                        {/*        //     destroyAdmin(row.id, row.first_name)*/}
                        {/*        // }*/}
                        {/*        className="text-danger icon-pointer mx-2"*/}
                        {/*        title="Eliminar"*/}
                        {/*    >*/}
                        {/*        <i className="mdi mdi-delete font-size-18" />*/}
                        {/*    </span>*/}
                        {/*</div>*/}
                    </div>
                );
            },
        },
    ];

    return (
        <DefaultContainer
            title="Administradores"
            breadcrumbItem="Gestión de Administradores"
            card
        >
            <DefaultToolBar
                right={
                    <div className="col-auto">
                        {can('admin.pavilions.store') ? (
                            <button
                                className="btn btn-primary waves-effect waves-light btn-sm"
                                onClick={() => showModalPavilionCreate(index)}
                            >
                                <i className="fa fa-plus" /> Nuevo
                            </button>
                        ) : null}
                    </div>
                }
            />

            <DefaultTable
                columns={columns}
                objects={pavilions}
                tableLoaded={!loadingPavilions}
                pagination={false}
                order={false}
            />
        </DefaultContainer>
    );
};

export default List;

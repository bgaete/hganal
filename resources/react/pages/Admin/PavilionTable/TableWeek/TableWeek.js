import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../../../../services/Service';
import DefaultContainer from '../../../../components/default/DefaultContainer';
import useFetch from '../../../../hooks/helpers/useFetch';
import DefaultToolBar from '../../../../components/default/DefaultToolBar';
import { PavilionContext } from '../../../../context/Admin/PavilionContext';
import { AuthContext } from '../../../../context/AuthContext';
import SchedulePavilion from './Components/SchedulePavilion';
import TableMonth from '../TableMonth/TableMonth';

const ListWeek = ({ clinicId }) => {
    const { auth } = useContext(AuthContext);
    const { setClinicAndList, selectedList } = useContext(PavilionContext);

    // Comprueba permisos de usuario
    const can = (permission) => (auth.permissions || []).includes(permission);

    const selectTablePavilion = (table) => {
        setClinicAndList(clinicId, table);
    };

    return (
        <DefaultContainer
            title="Pabellones comprometidos"
            breadcrumbItem="Tabla semanal"
            card
        >
            <DefaultToolBar
                left={
                    <div className="row">
                        {can('admin.pavilion-table.getByMonth') && (
                            <div className="col-auto">
                                <button
                                    className="btn btn-primary"
                                    onClick={() => selectTablePavilion('LIST_PAVILION_MONTH')}
                                >
                                    Tabla mensual
                                </button>
                            </div>
                        )}
                        {can('admin.pavilion-table.getByDay') && (
                            <div className="col-auto">
                                <button
                                    className="btn btn-primary"
                                    onClick={() => selectTablePavilion('LIST_PAVILION_DAY')}
                                >
                                    Tabla diaria
                                </button>
                            </div>
                        )}
                    </div>
                }
            />
            {can('admin.pavilion-table.getByWeek') && (
                <SchedulePavilion
                    clinicId={clinicId}
                    selectedList={selectedList}
                />
            )}
        </DefaultContainer>
    );
};

export default ListWeek;

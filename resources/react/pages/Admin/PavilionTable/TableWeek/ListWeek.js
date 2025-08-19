import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../../../../services/Service';
import DefaultContainer from '../../../../components/default/DefaultContainer';
import useFetch from '../../../../hooks/helpers/useFetch';
import DefaultToolBar from '../../../../components/default/DefaultToolBar';
import { PavilionContext } from '../../../../context/Admin/PavilionContext';
import { AuthContext } from '../../../../context/AuthContext';
import SchedulePavilion from './Components/SchedulePavilion';
import TableMonth from '../TableMonth/TableMonth';

const ListWeek = ({ pavilions, currentMonth, clinicId = 1 }) => {
    const { auth } = useContext(AuthContext);
    const { setClinicAndList, selectedList } = useContext(PavilionContext);
    const [initialized, setInitialized] = useState(false);

    const can = (permission) => (auth.permissions || []).includes(permission);

    useEffect(() => {
        if (!initialized && can('admin.pavilion-table.getByWeek')) {
            setClinicAndList(clinicId, selectedList || 'LIST_PAVILION_WEEK');
            setInitialized(true);
        }
    }, [initialized, setClinicAndList, selectedList, can, clinicId]);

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
                    pavilions={pavilions}
                    currentMonth={currentMonth}
                    clinicId={clinicId}
                />
            )}
        </DefaultContainer>
    );
};

export default ListWeek;

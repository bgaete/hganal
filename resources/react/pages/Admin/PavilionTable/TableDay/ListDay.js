import React, { useContext, useEffect, useState, useMemo, useCallback } from 'react';
import { ServiceAdmin } from '../../../../services/Service';
import DefaultContainer from '../../../../components/default/DefaultContainer';
import useFetch from '../../../../hooks/helpers/useFetch';
import DefaultToolBar from '../../../../components/default/DefaultToolBar';
import moment from 'moment';
import { PavilionContext } from '../../../../context/Admin/PavilionContext';
import { AuthContext } from '../../../../context/AuthContext';
import TableDay from './TableDay';
import FiltersDay from './FiltersDay';
import { dateFormat } from '../../../../helpers/globalUtils';
const ListDay = ({ clinicId }) => {
    const { setClinicAndList, setSelectedClinic } = useContext(PavilionContext);
    const updateClinicAndList = setClinicAndList || setSelectedClinic;
    const { auth } = useContext(AuthContext);
    const { doFetch, response, loading, exception } = useFetch();
    const [tableLoaded, setTableLoaded] = useState(false);
    const [pavilionTable, setPavilionTable] = useState([]);

    const initialFilter = useMemo(() => ({
        date: moment().format('YYYY-MM-DD'),
        clinicId: clinicId,
    }), []);

    const [filter, setFilter] = useState(initialFilter);

    const can = (permission) => (auth.permissions || []).includes(permission);

    const handlerFilter = (e) => {
        setFilter({
            ...filter,
            [e.target.name]: e.target.value,
        });
    };

    const index = useCallback(() => {
        doFetch(
            {
                url: `${ServiceAdmin.PAVILION_TABLE.GET_BY_DAY}`,
                method: 'post',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    date: filter.date,
                    clinicId: clinicId,
                }),
            },
            {
                onSuccess: (response) => {
                    setPavilionTable(response.data.PavilionTables);
                },
            }
        );
        setTableLoaded(true);
    }, [doFetch, filter.date]);

    useEffect(() => {
        if (clinicId) {
            index();
        }
    }, [filter, clinicId, index]);

    const selectTablePavilion = (table) => {
        if (clinicId) {
            const updateFn = setClinicAndList || setSelectedClinic;
            if (updateFn) {
                updateFn(clinicId, table);
            } else {
                console.error('No valid function found for setting clinic and list.');
            }
        } else {
            console.warn('clinicId is invalid. State update skipped.');
        }
    };

    const download = () => {
        const params = new URLSearchParams({
            date: filter.date,
            clinicId: clinicId,
        });
        window.open(
            `${ServiceAdmin.PAVILION_TABLE.DOWNLOAD_DAY}?${params.toString()}`,
            '_blank'
        );
    };

    return (
        <DefaultContainer
            title="Pabellones comprometidos"
            breadcrumbItem="Vista diaria"
            card
        >
            <DefaultToolBar
                left={
                    <div className="row">
                        {can('admin.pavilion-table.getByMonth') && (
                            <div className="col-auto">
                                <button
                                    className="btn btn-primary"
                                    onClick={() =>
                                        selectTablePavilion(
                                            'LIST_PAVILION_MONTH'
                                        )
                                    }
                                >
                                    Tabla mensual
                                </button>
                            </div>
                        )}
                        {can('admin.pavilion-table.getByWeek') && (
                            <div className="col-auto">
                                <button
                                    className="btn btn-primary"
                                    onClick={() =>
                                        selectTablePavilion(
                                            'LIST_PAVILION_WEEK'
                                        )
                                    }
                                >
                                    Tabla semanal
                                </button>
                            </div>
                        )}
                    </div>
                }
                right={
                    <div className="col-auto mt-3">
                        {can('admin.pavilion-table.downloadExportDay') ? (
                            <button
                                className="btn btn-success btn-sm"
                                onClick={download}
                            >
                                <i className="fa fa-file-excel" /> Descargar
                            </button>
                        ) : (
                            <button
                                className="btn btn-success btn-sm"
                                onClick={download}
                                disabled={true}
                            >
                                <i className="fa fa-file-excel" /> Descargar
                            </button>
                        )}
                    </div>
                }
            />
            <FiltersDay filter={filter} handlerFilter={handlerFilter} />

            <TableDay pavilionTable={pavilionTable} pavilions={pavilionTable} />
        </DefaultContainer>
    );
};

export default ListDay;

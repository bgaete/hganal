import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../../../../services/Service';
import DefaultContainer from '../../../../components/default/DefaultContainer';
import useFetch from '../../../../hooks/helpers/useFetch';
import moment from 'moment';
import DefaultToolBar from '../../../../components/default/DefaultToolBar';
import TableMonth from './TableMonth';
import { useCalendarMatrix } from './Components/CalendarPavilion';
import { PavilionContext } from '../../../../context/Admin/PavilionContext';
import { AuthContext } from '../../../../context/AuthContext';

const ListMonth = ({ pavilions, currentMonth, clinicId }) => {
    const { setClinicAndList } = useContext(PavilionContext);
    const { doFetch, response, loading, exception } = useFetch();
    const [tableLoaded, setTableLoaded] = useState(false);
    const [pavilionTable, setPavilionTable] = useState([]);
    const [filter, setFilter] = useState({
        date: new Date(),
    });
    const { auth } = useContext(AuthContext);
    const can = (permission) => (auth.permissions || []).includes(permission);

    let [matrix] = useCalendarMatrix(
        moment(filter.date).locale('es').format('YYYY'),
        moment(filter.date).locale('es').format('MM')
    );

    const handlerFilter = (e) => {
        setFilter({
            date: new Date(e),
        });
    };

    const dateNext = () => {
        filter.date.setMonth(filter.date.getMonth() + 1, 1);
        setFilter({
            date: new Date(filter.date),
        });
    };

    const datePrev = () => {
        filter.date.setMonth(filter.date.getMonth() - 1, 1);
        setFilter({
            date: new Date(filter.date),
        });
    };

    useEffect(() => {
        if (clinicId) {
            index();
        }
    }, [filter, clinicId]);

    const index = () => {
        doFetch(
            {
                url:
                    `${ServiceAdmin.PAVILION_TABLE.GET_BY_MONTH}` +
                    '/' +
                    moment(filter.date).format('MM-yyyy') + '/' +
                    clinicId ?? 1,
                method: 'get',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
            },
            {
                onSuccess: (response) => {
                    setPavilionTable(response.data.PavilionTables);
                },
            }
        );
        setTableLoaded(true);
    };

    const selectTablePavilion = (table) => {
        setClinicAndList(clinicId, table);
    };

    const download = () => {
        window.open(
            `${ServiceAdmin.PAVILION_TABLE.DOWNLOAD_MONTH}?date=${moment(
                filter.date
            ).format('MM-yyyy')}&calendar=${JSON.stringify(matrix)}`,
            '_blank'
        );
    };

    return (
        <DefaultContainer
            title="Pabellones comprometidos"
            breadcrumbItem="Vista rápida"
            card
        >
            <DefaultToolBar
                left={
                    <div className="row">
                        {can('admin.pavilion-table.getByWeek') && (
                            <div className="col-auto">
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
                            </div>
                        )}
                        {can('admin.pavilion-table.getByDay') && (
                            <div className="col-auto">
                                <button
                                    className="btn btn-primary"
                                    onClick={() =>
                                        selectTablePavilion('LIST_PAVILION_DAY')
                                    }
                                >
                                    Tabla diaria
                                </button>
                            </div>
                        )}
                    </div>
                }
                right={
                    <div className="col-auto mt-3">
                        {can('admin.pavilion-table.downloadExportMonth') ? (
                            <button
                                className="btn btn-success btn-sm"
                                onClick={download}
                            >
                                <i className="fa fa-file-excel" />
                                Descargar
                            </button>
                        ) : (
                            <button
                                className="btn btn-success btn-sm"
                                onClick={download}
                                disabled={true}
                            >
                                <i className="fa fa-file-excel" />
                                Descargar
                            </button>
                        )}
                    </div>
                }
            />
            {can('admin.pavilion-table.getByMonth') && (
                <TableMonth
                    pavilions={pavilions}
                    pavilionTable={pavilionTable}
                    filter={filter}
                    dateNext={dateNext}
                    datePrev={datePrev}
                    calendarMatrix={matrix}
                />
            )}
        </DefaultContainer>
    );
};

export default ListMonth;
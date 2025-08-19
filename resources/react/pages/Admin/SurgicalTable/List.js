import React, { useEffect, useState } from 'react';
import DefaultTable from '../../../components/default/DefaultTable';
import useFetch from '../../../hooks/helpers/useFetch';
import { ServiceAdmin, ServicePavilionBudget } from '../../../services/Service';
import SweetAlert from 'sweetalert2';
import Filters from './Filters';
import DefaultContainer from '../../../components/default/DefaultContainer';
import moment from 'moment';
import Table from './Table';

const List = () => {
    const { doFetch, response, loading, exception } = useFetch();
    const [tableLoaded, setTableLoaded] = useState(false);
    const [surgicalTable, setSurgicalTable] = useState({
        1: [],
        2: [],
        3: [],
        4: [],
    });
    const [tableHeaders, setTableHeaders] = useState([]);

    const [filter, setFilter] = useState({
        date: moment().format('YYYY-MM-DD'),
        // date: '2022-01-14',
    });

    const handlerFilter = (e) => {
        setFilter({
            ...filter,
            [e.target.name]: e.target.value,
        });
    };

    useEffect(() => {
        index();
    }, [filter]);

    const index = () => {
        doFetch(
            {
                url:
                    `${ServiceAdmin.SURGICAL_TABLE.GET_BY_DATE}` +
                    '/' +
                    filter.date,
                method: 'get',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
            },
            {
                onSuccess: (response) => {
                    setSurgicalTable(response.data.surgical_tables);
                    setTableHeaders(response.data.table_headers);
                },
            }
        );
        setTableLoaded(true);
    };

    const download = () => {
        window.open(
            `${ServiceAdmin.SURGICAL_TABLE.DOWNLOAD}?date=${filter.date}`,
            '_blank'
        );
    };

    return (
        <DefaultContainer
            title="Tabla quirúrgica diaria"
            breadcrumbItem="Tabla quirúrgica diaria"
            card
        >
            <div className="row">
                <div className="col">
                    <Filters filter={filter} handlerFilter={handlerFilter} />
                </div>
                <div className="col-auto mt-3">
                    <button
                        className="btn btn-success btn-sm"
                        onClick={download}
                    >
                        <i className="fa fa-file-excel" /> Descargar
                    </button>
                </div>
            </div>

            <Table tableHeaders={tableHeaders} surgicalTable={surgicalTable} />
        </DefaultContainer>
    );
};

export default List;

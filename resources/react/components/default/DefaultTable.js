import React, { Fragment, useState, useMemo } from 'react';
import BootstrapTable from 'react-bootstrap-table-next';
import paginationFactory from 'react-bootstrap-table2-paginator';
import filterFactory from 'react-bootstrap-table2-filter';
import NoRecords from '../NoRecords';
import LazyLoading from '../LazyLoading';

const DefaultTable = ({
                          columns,
                          objects,
                          tableLoaded,
                          pagination = true,
                          paginationSize = 10,
                          order = false,
                          cellEdit = null,
                          onTableChange = null,
                          hover = true,
                          search = true,
                      }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const customTotal = (from, to, size) => <span> </span>;

    const optionsPagination = {
        paginationSize: paginationSize,
        pageStartIndex: 1,
        showTotal: true,
        paginationTotalRenderer: customTotal,
        disablePageTitle: true,
        sizePerPageList: [
            { text: '10', value: 10 },
            { text: '25', value: 25 },
            { text: '50', value: 50 },
            { text: 'Todos', value: objects?.length || 1000 },
        ],
    };

    // Función para formatear fechas para búsqueda
    const formatDateForSearch = (dateValue) => {
        if (!dateValue) return [];

        let date;
        if (dateValue instanceof Date) {
            date = dateValue;
        } else {
            date = new Date(dateValue);
        }

        if (isNaN(date.getTime())) return [];

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');

        return [
            `${day}-${month}-${year}`, // formato 21-07-2025
            `${day}/${month}/${year}`, // formato 21/07/2025
            `${day}.${month}.${year}`, // formato 21.07.2025
            `${year}-${month}-${day}`, // formato 2025-07-21
            `${hours}:${minutes}`,     // formato 14:30
            `${hours}.${minutes}`,     // formato 14.30
            `${hours}${minutes}`,      // formato 1430
            `${day}/${month}/${year} ${hours}:${minutes}`, // formato completo
            year.toString(),           // solo año
            month,                     // solo mes
            day                        // solo día
        ];
    };

    // Función recursiva para extraer todos los valores de un objeto
    const extractAllValues = (obj, searchTerm = '') => {
        const values = [];
        const searchLower = searchTerm.toLowerCase();
        
        const traverse = (item) => {
            if (item === null || item === undefined) return;
            
            if (typeof item === 'string' || typeof item === 'number') {
                values.push(String(item));
                return;
            }
            
            if (item instanceof Date || (typeof item === 'string' && !isNaN(Date.parse(item)))) {
                // Es una fecha
                values.push(String(item));
                values.push(...formatDateForSearch(item));
                return;
            }
            
            if (Array.isArray(item)) {
                item.forEach(traverse);
                return;
            }
            
            if (typeof item === 'object') {
                Object.values(item).forEach(traverse);
                return;
            }
        };
        
        traverse(obj);
        return values;
    };

    // Función de filtrado universal optimizada
    const filteredData = useMemo(() => {
        if (!searchTerm || !objects) return objects || [];

        const searchLower = searchTerm.toLowerCase().trim();

        return objects.filter(row => {
            // Extraer todos los valores del objeto
            const allValues = extractAllValues(row);
            
            // Buscar en todos los valores extraídos
            return allValues.some(value => {
                if (!value) return false;
                return String(value).toLowerCase().includes(searchLower);
            });
        });
    }, [objects, searchTerm]);

    const safeObjects = filteredData || [];

    // Función para obtener campos únicos de las columnas para mostrar en el placeholder
    const getSearchPlaceholder = () => {
        if (!columns || columns.length === 0) return "Buscar...";
        
        const columnTexts = columns
            .filter(col => col.text && col.text !== 'Acciones' && col.text !== 'Actions')
            .slice(0, 3)
            .map(col => col.text);
            
        if (columnTexts.length === 0) return "Buscar...";
        
        return `Buscar por ${columnTexts.join(', ')}...`;
    };

    return tableLoaded ? (
        <Fragment>
            {search && (
                <div className="mb-3">
                    <div className="row">
                        <div className="col-md-6">
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="mdi mdi-magnify"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder={getSearchPlaceholder()}
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                {searchTerm && (
                                    <button
                                        className="btn btn-outline-secondary"
                                        type="button"
                                        onClick={() => setSearchTerm('')}
                                        title="Limpiar búsqueda"
                                    >
                                        <i className="mdi mdi-close"></i>
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="col-md-6">
                            {searchTerm && (
                                <div className="pt-2">
                                    <small className="text-muted">
                                        <i className="mdi mdi-information-outline"></i>
                                        {safeObjects.length} de {objects?.length || 0} resultados
                                        {safeObjects.length === 0 && (
                                            <span className="text-warning"> - No se encontraron coincidencias</span>
                                        )}
                                    </small>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {safeObjects.length === 0 && searchTerm ? (
                <div className="alert alert-warning">
                    <div className="d-flex align-items-center">
                        <i className="mdi mdi-alert-circle-outline me-2"></i>
                        <div>
                            <strong>No se encontraron resultados</strong>
                            <br />
                            <small>No hay registros que coincidan con "{searchTerm}"</small>
                        </div>
                    </div>
                </div>
            ) : safeObjects.length === 0 ? (
                <NoRecords />
            ) : (
                <div>
                    <style>
                        {`
                            .table-light {
                                background-color: #eff2f7 !important;
                            }
                            .react-bootstrap-table th .caret,
                            .react-bootstrap-table th .dropup,
                            .react-bootstrap-table th .dropdown {
                                display: none !important;
                            }
                            .react-bootstrap-table th .order-4:after,
                            .react-bootstrap-table th .order-4:before {
                                display: none !important;
                            }
                            .react-bootstrap-table th .sortable {
                                position: relative;
                            }
                            .react-bootstrap-table th .sortable:after {
                                display: none !important;
                            }
                            .react-bootstrap-table th .react-bootstrap-table-sort-order {
                                display: none !important;
                            }
                            .react-bootstrap-table th[class*="sort"] .react-bootstrap-table-sort-order {
                                display: none !important;
                            }
                        `}
                    </style>
                    <BootstrapTable
                        keyField="id"
                        data={safeObjects}
                        columns={columns}
                        bootstrap4
                        pagination={pagination ? paginationFactory(optionsPagination) : null}
                        filter={filterFactory()}
                        onTableChange={onTableChange ? onTableChange : () => {}}
                        bordered={true}
                        hover={hover}
                        classes="table table-sm align-middle table-nowrap table-check"
                        headerClasses="table-header-45"
                        headerWrapperClasses="table-light"
                        noDataIndication={() => <NoRecords />}
                        defaultSorted={order ? [{ dataField: 'id', order: 'desc' }] : []}
                    />
                </div>
            )}
        </Fragment>
    ) : (
        <LazyLoading height={300} />
    );
};

export default DefaultTable;

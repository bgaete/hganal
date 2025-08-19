import React, { Fragment } from 'react';
import BootstrapTable from 'react-bootstrap-table-next';
import paginationFactory from 'react-bootstrap-table2-paginator';
import filterFactory from 'react-bootstrap-table2-filter';
import { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit.min.js';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit.min.js';
import NoRecords from '../NoRecords';
import LazyLoading from '../LazyLoading';

const DefaultPatientTable = ({
    columns,
    objects,
    tableLoaded,
    pagination = true,
    paginationSize = 10,
    onTableChange,
    hover = true,
    search = true,
    page,
    sizePerPage,
    totalSize,
}) => {
    const { SearchBar } = Search;

    const customTotal = (from, to, size) => <span> </span>;

    const optionsPagination = {
        page,
        sizePerPage,
        totalSize,
        paginationSize,
        showTotal: true,
        paginationTotalRenderer: customTotal,
        disablePageTitle: true,
        sizePerPageList: [
            { text: '10', value: 10 },
            { text: '25', value: 25 },
            { text: '50', value: 50 },
            { text: 'Todos', value: objects.length },
        ],
    };
    const remoteProps = {
        pagination: true,
        filter: false,
        sort: false,
        cellEdit: false,
    };

    return tableLoaded ? (
        <Fragment>
            {objects.length === 0 ? (
                <NoRecords />
            ) : (
                <ToolkitProvider
                    keyField="id"
                    data={objects}
                    columns={columns}
                    search={search ? {} : false}
                >
                    {(props) => (
                        <div>
                            {search && (
                                <SearchBar
                                    {...props.searchProps}
                                    placeholder="Buscar..."
                                    className="form-control "
                                />
                            )}
                            {search ? <hr className="mb-5" /> : null}

                            <BootstrapTable
                                {...props.baseProps}
                                bootstrap4
                                remote={remoteProps}
                                pagination={
                                    pagination
                                        ? paginationFactory(optionsPagination)
                                        : null
                                }
                                filter={filterFactory()}
                                onTableChange={onTableChange}
                                bordered
                                hover={hover}
                                classes="table table align-middle table-nowrap table-check"
                                headerClasses="table-header-45"
                                headerWrapperClasses="table-light"
                            />
                        </div>
                    )}
                </ToolkitProvider>
            )}
        </Fragment>
    ) : (
        <LazyLoading height={300} />
    );
};

export default DefaultPatientTable;

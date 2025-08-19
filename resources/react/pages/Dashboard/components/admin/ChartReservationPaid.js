import React, { useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import useDashBoardAdmin from '../../../../hooks/useDashboardAdmin';

const ChartReservationPaid = () => {
    const { getReservationPaidMonth, reservationPaidMonth } =
        useDashBoardAdmin();

    useEffect(() => {
        getReservationPaidMonth().then();
    }, []);

    const options = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross',
                crossStyle: {
                    color: '#999',
                },
            },
        },
        toolbox: {
            feature: {
                dataView: { show: true, readOnly: false },
                magicType: { show: true, type: ['line', 'bar'] },
                restore: { show: true },
                saveAsImage: { show: true },
            },
        },
        legend: {
            data: ['Ganancia Total', 'Cantidad'],
        },
        xAxis: [
            {
                type: 'category',
                data: reservationPaidMonth.date,
                axisPointer: {
                    type: 'shadow',
                },
            },
        ],
        yAxis: [
            {
                type: 'value',
                name: 'Ganancia Total',
                // min: 0,
                // max: 250,
                // interval: 500000,
                axisLabel: {
                    formatter: '$ {value}',
                },
            },
            {
                type: 'value',
                name: 'Cantidad',
                // min: 0,
                // max: 25,
                // interval: 10,
                axisLabel: {
                    formatter: '{value}',
                },
            },
        ],
        series: [
            {
                name: 'Cantidad',
                type: 'bar',
                yAxisIndex: 1,
                tooltip: {
                    valueFormatter: function (value) {
                        return value;
                    },
                },
                data: reservationPaidMonth.count,
            },
            {
                name: 'Ganancia Total',
                type: 'bar',
                tooltip: {
                    valueFormatter: function (value) {
                        return value;
                    },
                },
                data: reservationPaidMonth.total,
            },
        ],
    };

    return (
        <div className="card">
            <div className="card-header align-items-center d-flex">
                <h4 className="card-title mb-0 flex-grow-1">
                    Reservaciones pagadas por mes
                </h4>
                {/*<div className="flex-shrink-0">*/}
                {/*    <div className="dropdown card-header-dropdown">*/}
                {/*        <a className="text-reset dropdown-btn" href="#" data-bs-toggle="dropdown" aria-haspopup="true"*/}
                {/*           aria-expanded="false">*/}
                {/*            <span className="fw-semibold text-uppercase fs-12">Sort by: </span><span className="text-muted">Nov 2021<i*/}
                {/*            className="mdi mdi-chevron-down ms-1"/></span>*/}
                {/*        </a>*/}
                {/*        <div className="dropdown-menu dropdown-menu-end">*/}
                {/*            <a className="dropdown-item" href="#">Oct 2021</a>*/}
                {/*            <a className="dropdown-item" href="#">Nov 2021</a>*/}
                {/*            <a className="dropdown-item" href="#">Dec 2021</a>*/}
                {/*            <a className="dropdown-item" href="#">Jan 2022</a>*/}
                {/*        </div>*/}
                {/*    </div>*/}
                {/*</div>*/}
            </div>
            <div className="card-body pb-0">
                <ReactECharts option={options} />
            </div>
        </div>
    );
};

export default ChartReservationPaid;

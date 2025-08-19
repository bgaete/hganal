import React, { useContext, useEffect, useState } from 'react';
import CalendarPavilion from './CalendarPavilion';
import usePavilion from '../../../../hooks/usePavilion';
import { v4 as uuid } from 'uuid';

const SchedulePavilion = ({ surgeon_id }) => {
    const { pavilions, getPavilions } = usePavilion();

    const [selectedPavilion, setSelectedPavilion] = useState(-1);

    useEffect(() => {
        getPavilions().then();
    }, []);

    useEffect(() => {
        if (pavilions.length > 0) {
            setSelectedPavilion(pavilions[0].id);
        }
    }, [pavilions]);

    return (
        <div className="col-md-12">
            <h4 className="mb-4">Calendario Semanal</h4>

            {/*<div className="row mb-4">*/}
            {/*    {pavilions.map((pavilion) => {*/}
            {/*        const _class =*/}
            {/*            selectedPavilion === pavilion.id*/}
            {/*                ? 'btn-primary'*/}
            {/*                : 'btn-outline-primary';*/}

            {/*        return (*/}
            {/*            <div className="col-md-auto" key={uuid()}>*/}
            {/*                <button*/}
            {/*                    className={`btn ${_class}`}*/}
            {/*                    onClick={() => setSelectedPavilion(pavilion.id)}*/}
            {/*                >*/}
            {/*                    <span className="bold">{pavilion.code}</span> -{' '}*/}
            {/*                    <span>{pavilion.name}</span>*/}
            {/*                </button>*/}
            {/*            </div>*/}
            {/*        );*/}
            {/*    })}*/}
            {/*</div>*/}
            <CalendarPavilion surgeon_id={surgeon_id} />
        </div>
    );
};

export default SchedulePavilion;

import React, { useContext, useEffect, useState } from 'react';
import { ModalSelectionSurgeonContext } from '../../context/ModalSelectionSurgeonContext';
import defaultUserAvatar from '../../assets/images/default-user.png';

const CardSurgeon = ({ surgeon, setData, data }) => {
    return (
        <div
            style={{ cursor: 'pointer' }}
            className="col align-self-center m-4"
        >
            <div
                className={`pt-3 row ${
                    data && surgeon && data.id === surgeon.id
                        ? 'border-selection-surgeon'
                        : ''
                }`}
                onClick={() => setData(surgeon)}
            >
                <div className="col-md-12 text-center ">
                    <div className="mx-auto mb-3">
                        <label htmlFor="photo">
                            <img
                                src={surgeon.photo ?? defaultUserAvatar}
                                className="rounded-circle bg-white"
                                style={{
                                    width: '150px',
                                    height: '150px',
                                    objectFit: 'cover',
                                }}
                            />
                        </label>
                    </div>
                </div>
                <div className="col-md-12 text-center">
                    <div className="mx-auto">
                        <label className="font-size-18">
                        {(() => {
                            const { first_name, last_name, second_last_name } = surgeon;
                            const firstNameParts = (first_name || '').trim().split(/\s+/);

                            const fullName = firstNameParts.length === 1
                                ? [first_name, last_name, second_last_name].filter(Boolean).join(' ')
                                : first_name;

                            return <>{fullName}</>;
                        })()}
                        </label>
                    </div>
                </div>
                <div className="col-md-12 text-center">
                    <div className="mx-auto">
                        <label className="font-size-18">
                            {surgeon.id_number}
                        </label>
                    </div>
                </div>
                <div className="col-md-12 text-center">
                    <div className="mx-auto">
                        <label className="font-size-18">{surgeon.email}</label>
                    </div>
                </div>
                <div className="col-md-12 text-center">
                    <div className="mx-auto">
                        <label className="font-size-18">
                            {surgeon.phone_code}
                            {surgeon.phone}
                        </label>
                    </div>
                </div>
                <div className="col-md-12 text-center">
                    <div className="mx-auto">
                        <label className="font-size-18">
                            {surgeon.address}
                        </label>
                    </div>
                </div>
                <div className="col-md-12 text-center">
                    <div className="mx-auto">
                        <label className="font-size-18">
                            {surgeon.is_block ? 'Bloque' : 'Sin Bloque'}
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardSurgeon;

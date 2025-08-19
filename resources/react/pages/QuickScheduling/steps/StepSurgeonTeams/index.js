import React, { useContext, useEffect, useState } from 'react';
import LazyLoadingWithCard from '../../../../components/LazyLoadingWithCard';
import {
    STEP_OTHER_INFO,
    STEP_REQUEST,
    STEP_SCHEDULE,
    STEP_CONFIRMATION
} from '../../../../context/PavilionReservation/data';
import { PavilionReservationContext } from '../../../../context/PavilionReservation';
import ToggleBox from '../../../../components/ToggleBox';
import toastr from 'toastr';
import { v4 as uuid } from 'uuid';

const StepSurgeonTeams = () => {
    const {
        setStep,
        surgeonTeams,
        selectedOtherInfo,
        selectedSurgeonTeams,
        setSelectedSurgeonTeams,
        isSelectedSurgeonTeams,
        requestType,
        setSelectedAdditionalSurgeonTeams,
        selectedAdditionalSurgeonTeams,
    } = useContext(PavilionReservationContext);

    const [additionalSurgeonTeam, setAdditionalSurgeonTeam] = useState([]);

    useEffect(() => {
        setSelectedAdditionalSurgeonTeams(additionalSurgeonTeam);
    }, [additionalSurgeonTeam]);

    useEffect(() => {
        setAdditionalSurgeonTeam(selectedAdditionalSurgeonTeams);
    }, []);

    const prevStep = () => {
        setStep(STEP_OTHER_INFO);
    };

    const nextStep = () => {
        if (selectedSurgeonTeams) {
            // if (requestType !== 'BLOCK') {
            //     setStep(STEP_REQUEST);
            // } else {
            //     setStep(STEP_SCHEDULE);
            // }
            setStep(STEP_CONFIRMATION);
        } else {
            toastr.info(
                `Por favor seleccione al menos uno profesional del equipo médico.`
            );
        }
    };

    const selectTeam = (surgeonTeam) => {
        if (
            surgeonTeam.role == 'Anestesista' &&
            selectedOtherInfo.require_anesthetist_staff == 1
        ) {
            toastr.error(
                `En el paso anterior ya solicito un anestesista de staff.`
            );
            return;
        }

        setSelectedSurgeonTeams(surgeonTeam.id);
    };

    const handleChange = (e, id) => {
        let list = [...additionalSurgeonTeam];
        let foundIndex = additionalSurgeonTeam.findIndex((a) => a.id === id);
        list[foundIndex].name = e.target.value;
        setAdditionalSurgeonTeam(list);
    };

    const remove = (id) => {
        const filtered = additionalSurgeonTeam.filter((a) => a.id !== id);
        setAdditionalSurgeonTeam(filtered);
    };

    return !surgeonTeams ? (
        <LazyLoadingWithCard height="calc(100vh -  410px)" />
    ) : (
        <div className="row" style={{ height: 'calc(100vh -  346px)' }}>
            <div className="col-md-12 pavilion-schedule-scroll-box">
                <div className="row">
                    {surgeonTeams.map((surgeonTeam, index) => {
                        return (
                            <ToggleBox
                                key={`surgeonTeam${index}`}
                                onClick={() => selectTeam(surgeonTeam)}
                                title={surgeonTeam.role}
                                name={`${surgeonTeam.fullName()}`}
                                isSelected={isSelectedSurgeonTeams(
                                    surgeonTeam.id
                                )}
                            />
                        );
                    })}
                </div>

                <div className="row">
                    <div className="col-12">
                        <hr />
                    </div>
                    <div className="col-12">
                        <button
                            type="button"
                            title="Eliminar"
                            className="btn btn-primary"
                            onClick={() => {
                                setAdditionalSurgeonTeam([
                                    ...additionalSurgeonTeam,
                                    {
                                        id: uuid(),
                                        name: '',
                                    },
                                ]);
                            }}
                        >
                            <i className="fa fa-plus" /> Agregar equipo
                            adicional
                        </button>
                    </div>
                    <div className="col-12">
                        <hr />
                    </div>
                    <div className="col-12">
                        {additionalSurgeonTeam.map(
                            (additionalSurgeonTeam, index) => {
                                return (
                                    <div
                                        className="input-group mb-3"
                                        key={additionalSurgeonTeam.id}
                                    >
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={additionalSurgeonTeam.name}
                                            onChange={(e) =>
                                                handleChange(
                                                    e,
                                                    additionalSurgeonTeam.id
                                                )
                                            }
                                        />
                                        <button
                                            type="button"
                                            title="Eliminar"
                                            className="btn btn-outline-danger"
                                            onClick={() =>
                                                remove(additionalSurgeonTeam.id)
                                            }
                                        >
                                            <i className="fa fa-times" />
                                        </button>
                                    </div>
                                );
                            }
                        )}
                    </div>
                </div>
            </div>
            <div className="col-12 text-right mt-4">
                <button
                    className="btn btn-outline-primary me-3"
                    onClick={prevStep}
                >
                    <i className="fa fa-chevron-left" /> Anterior
                </button>
                <button className="btn btn-primary" onClick={nextStep}>
                    Continuar <i className="fa fa-chevron-right" />
                </button>
            </div>
        </div>
    );
};

export default StepSurgeonTeams;

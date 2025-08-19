import React, { useContext, useEffect, useRef, useState } from 'react';
import { PavilionReservationRequestContext } from '../../../../../context/Admin/PavilionReservationRequest';
import {
    STEP_PATIENT,
    STEP_OTHER_INFO,
    STEP_PROCEDURE,
} from '../../../../../context/Admin/PavilionReservationRequest/data';
import { Accordion } from 'react-bootstrap';
import ToggleBox from '../../../../../components/ToggleBox';
import toastr from 'toastr';
import useClinicalSamples from '../../../../../hooks/useClinicalSample';
import SupplyItem from '../../../../../components/SupplyItem';

const StepSupplies = () => {
    const { setStep, supplies, selectedSupplies, setSelectedSupplies } =
        useContext(PavilionReservationRequestContext);

    const [searchTerm, setSearchTerm] = useState('');

    const nextStep = () => {
        setStep(STEP_OTHER_INFO);
    };

    // 1. Función para Incrementar Cantidad
    const incrementQuantity = (supply) => {
        // Buscar si el insumo ya está en selectedSupplies
        const existingSupply = selectedSupplies.find((s) => s.id === supply.id);

        if (existingSupply) {
            // Si el insumo ya está en selectedSupplies, incrementar la cantidad
            if (existingSupply.quantity < supply.stock) {
                setSelectedSupplies(
                    selectedSupplies.map((s) =>
                        s.id === supply.id
                            ? { ...s, quantity: s.quantity + 1 }
                            : s
                    )
                );
            } else {
                toastr.error('No hay más stock disponible para este insumo.');
            }
        } else {
            // Si el insumo no está en selectedSupplies, agregarlo con cantidad 1
            setSelectedSupplies([
                ...selectedSupplies,
                {
                    ...supply,
                    quantity: 1,
                },
            ]);
        }
    };

    const decrementQuantity = (supply) => {
        const existingSupply = selectedSupplies.find((s) => s.id === supply.id);

        if (existingSupply) {
            if (existingSupply.quantity > 1) {
                setSelectedSupplies(
                    selectedSupplies.map((s) =>
                        s.id === supply.id
                            ? { ...s, quantity: s.quantity - 1 }
                            : s
                    )
                );
            } else {
                setSelectedSupplies(
                    selectedSupplies.filter((s) => s.id !== supply.id)
                );
            }
        } else {
            toastr.warning('No hay más ítems de este insumo para remover.');
        }
    };
    const filterSupplies = (supplies) => {
        return supplies
            .filter((s) => s.is_active)
            .filter(
                (supply) =>
                    supply.code
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                    (supply.description &&
                        supply.description
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()))
            );
    };

    const prevStep = () => {
        setStep(STEP_PROCEDURE);
    };

    return (
        <div className="row" style={{ height: 'calc(100vh -  346px)' }}>
            <div className="col-md-12 pavilion-schedule-scroll-box">
                <div className="row mb-3">
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Buscar por nombre o código ISO"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="col-md-6 text-end">
                        <button
                            className="btn btn-outline-secondary"
                            onClick={() => setSearchTerm('')}
                        >
                            Limpiar búsqueda
                        </button>
                    </div>
                </div>
                <div className={'row'}>
                    {supplies
                        ? filterSupplies(supplies).map((supply, index) => (
                              <SupplyItem
                                  key={`supply${index}`}
                                  supply={supply}
                                  selectedSupplies={selectedSupplies}
                                  incrementQuantity={incrementQuantity}
                                  decrementQuantity={decrementQuantity}
                              />
                          ))
                        : null}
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
export default StepSupplies;

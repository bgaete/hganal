import React, { useContext, useEffect, useState } from 'react';
import { PavilionBudgetContext } from '../../../../../context/PavilionBudget';
import {
    STEP_OTHER_INFO,
    STEP_PATIENT,
    STEP_SUPPLY,
} from '../../../../../context/PavilionBudget/data';
import { Accordion } from 'react-bootstrap';
import ToggleBox from '../../../../../components/ToggleBox';
import toastr from 'toastr';
import useClinicalSamples from '../../../../../hooks/useClinicalSample';

const StepProcedures = () => {
    const {
        setStep,
        procedures,
        proceduresCategories,
        setSelectedRoom,
        isSelectedProcedure,
        selectedOtherInfo,
        setSelectedOtherInfo,
        selectedProcedures,
        setSelectedProcedures,
    } = useContext(PavilionBudgetContext);
    const { getClinicalSamples, clinicalSamples } = useClinicalSamples();
    const { getTotalHoursSelectedProcedures } = useContext(
        PavilionBudgetContext
    );
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        getClinicalSamples(selectedProcedures);
        if (
            selectedProcedures.find(
                (item) =>
                    item.price_hospitalization_night_individual != 0 &&
                    item.price_hospitalization_night_shared != 0
            )
        ) {
            setSelectedOtherInfo({
                ...selectedOtherInfo,
                ['time_surgeon']:
                    getTotalHoursSelectedProcedures().normalizedSelected,
                ['is_hospitalized']: 1,
                ['room_type']: 'SHARED',
                ['hospitalized_days']: 1,
            });
            setSelectedRoom('SHARED');
        } else {
            setSelectedOtherInfo({
                ...selectedOtherInfo,
                ['time_surgeon']:
                    getTotalHoursSelectedProcedures().normalizedSelected,
                ['is_hospitalized']: 0,
                ['room_type']: 'INDIVIDUAL',
                ['hospitalized_days']: 0,
            });
            setSelectedRoom('INDIVIDUAL');
        }
    }, [selectedProcedures]);

    useEffect(() => {
        if (clinicalSamples > 0) {
            setSelectedOtherInfo({
                ...selectedOtherInfo,
                ['clinical_samples_quantity']: clinicalSamples,
                ['is_biopsia']: 1,
            });
        } else {
            setSelectedOtherInfo({
                ...selectedOtherInfo,
                ['clinical_samples_quantity']: 0,
                ['is_biopsia']: 0,
            });
        }
    }, [clinicalSamples]);

    const nextStep = () => {
        if (selectedProcedures.length >= 1) {
            setStep(STEP_SUPPLY);
        } else {
            toastr.info(
                `Por favor selecciona al menos un procedimiento para continuar.`
            );
        }
    };

    const prevStep = () => {
        setStep(STEP_PATIENT);
    };

    const filterProcedures = (procedures) => {
        return procedures.filter(
            (procedure) =>
                procedure.name
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                (procedure.code &&
                    procedure.code
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()))
        );
    };

    const getFilteredCategories = () => {
        let categories = [];

        proceduresCategories.forEach((category) => {
            const filteredProcedures = filterProcedures(
                procedures.filter(
                    (procedure) =>
                        procedure.procedure_category_id === category.id
                )
            );

            if (filteredProcedures.length > 0) {
                categories.push({
                    ...category,
                    procedures: filteredProcedures,
                });
            }
        });

        return categories;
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
                <Accordion>
                    {proceduresCategories && procedures
                        ? getFilteredCategories().map(
                              (proceduresCategory, index) => {
                                  const _procedures = filterProcedures(
                                      procedures.filter(
                                          (s) =>
                                              s.is_visible === 1 &&
                                              s.procedure_category_id ==
                                              proceduresCategory.id
                                      )
                                  );

                                  return (
                                      <Accordion.Item
                                          eventKey={`proceduresCategory${index}`}
                                          key={`proceduresCategory${index}`}
                                          className={
                                              _procedures.length === 0
                                                  ? 'd-none'
                                                  : ''
                                          }
                                      >
                                          <Accordion.Header>
                                              <span className="text-uppercase">
                                                  {proceduresCategory.name}
                                              </span>
                                          </Accordion.Header>
                                          <Accordion.Body>
                                              <div className="row pt-2">
                                                  {_procedures.map(
                                                      (procedure, index) => {
                                                          return (
                                                              <ToggleBox
                                                                  key={`procedure${index}`}
                                                                  onClick={() =>
                                                                      setSelectedProcedures(
                                                                          procedure.id
                                                                      )
                                                                  }
                                                                  title={
                                                                      procedure.iso
                                                                  }
                                                                  name={
                                                                      procedure.name
                                                                  }
                                                                  timeBlock={
                                                                      procedure.time_block
                                                                  }
                                                                  isSelected={isSelectedProcedure(
                                                                      procedure.id
                                                                  )}
                                                              />
                                                          );
                                                      }
                                                  )}
                                                  {_procedures.length === 0 ? (
                                                      <p className="text-muted mt-3">
                                                          No se encontraron
                                                          procedimientos que
                                                          coincidan con la
                                                          búsqueda.
                                                      </p>
                                                  ) : null}
                                              </div>
                                          </Accordion.Body>
                                      </Accordion.Item>
                                  );
                              }
                          )
                        : null}
                </Accordion>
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
export default StepProcedures;

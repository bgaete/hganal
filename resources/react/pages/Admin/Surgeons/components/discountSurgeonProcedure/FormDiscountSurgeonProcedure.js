import React, { useContext, useEffect, useState } from 'react';
import {
    setCleanInputError,
    setInputError,
} from '../../../../../helpers/forms';
import { Accordion } from 'react-bootstrap';
import ToggleBox from '../../../../../components/ToggleBox';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import { SET_SELECTED_PROCEDURES } from '../../../../../context/Admin/SurgeonContext/types';

const FormDiscountSurgeonProcedure = ({ data, setData, formId }) => {
    const { procedures, proceduresCategories } = useContext(SurgeonContext);

    const isSelectedDiscountProcedure = (id) => {
        return !!data.procedures.find((s) => s.id === id);
    };

    const setSelectedDiscountProcedures = (id) => {
        let selections = data.procedures;
        const procedure = procedures.find((s) => s.id === id);

        if (isSelectedDiscountProcedure(procedure.id)) {
            const filtered = data.procedures.filter((s) => s.id !== id);
            selections = [...filtered.sort((a, b) => a.id - b.id)];
        } else {
            let newList = [...data.procedures, procedure];
            selections = [...newList.sort((a, b) => a.id - b.id)];
        }

        setData({
            ...data,
            procedures: selections,
        });
    };

    const dataOnChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <form
            id={formId}
            onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
            }}
        >
            <div className="row mt-4">
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="title" className="form-label">
                            Descuento
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="discount"
                            name="discount"
                            min={1}
                            max={100}
                            pattern={'[0-9]*'}
                            maxLength={3}
                            value={data.discount}
                            onChange={dataOnChange}
                            onFocus={setCleanInputError}
                            placeholder="Porcentaje de descuento"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-12 pavilion-schedule-scroll-box">
                    <Accordion>
                        {proceduresCategories && procedures
                            ? proceduresCategories.map(
                                  (proceduresCategory, index) => {
                                      const _procedures = procedures.filter(
                                          (s) =>
                                              s.procedure_category_id ==
                                              proceduresCategory.id
                                      );
                                      return (
                                          <Accordion.Item
                                              eventKey={`proceduresCategory${index}`}
                                              key={`proceduresCategory${index}`}
                                          >
                                              <Accordion.Header>
                                                  <span className="text-uppercase">
                                                      {proceduresCategory.name}
                                                  </span>
                                              </Accordion.Header>
                                              <Accordion.Body>
                                                  <div className="row pt-2">
                                                      {_procedures.map(
                                                          (
                                                              procedure,
                                                              index
                                                          ) => {
                                                              return (
                                                                  <ToggleBox
                                                                      key={`procedure${index}`}
                                                                      onClick={() =>
                                                                          setSelectedDiscountProcedures(
                                                                              procedure.id
                                                                          )
                                                                      }
                                                                      title={
                                                                          procedure.iso
                                                                      }
                                                                      name={
                                                                          procedure.name
                                                                      }
                                                                      isSelected={isSelectedDiscountProcedure(
                                                                          procedure.id
                                                                      )}
                                                                  />
                                                              );
                                                          }
                                                      )}
                                                  </div>
                                              </Accordion.Body>
                                          </Accordion.Item>
                                      );
                                  }
                              )
                            : null}
                    </Accordion>
                </div>
            </div>
        </form>
    );
};

export default FormDiscountSurgeonProcedure;

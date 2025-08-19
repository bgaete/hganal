import React, { useContext, useEffect, useState } from 'react';

import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import useDiscountSurgeonProcedure from '../../../../../hooks/useDiscountSurgeonProcedure';
import CardDiscountSurgeonProcedure from './CardDiscountSurgeonProcedure';
import CardWorkExperienceSurgeon from '../workExperience/CardWorkExperienceSurgeon';

const DiscountSurgeonProcedure = ({ surgeon_id }) => {
    const { discountSurgeonProcedures, getDiscountSurgeonProcedures } =
        useDiscountSurgeonProcedure();

    const { showModalDiscountSurgeonProcedureCreate } =
        useContext(SurgeonContext);

    useEffect(() => {
        getAllDiscountSurgeonProcedures();
    }, []);

    const getAllDiscountSurgeonProcedures = () => {
        getDiscountSurgeonProcedures(surgeon_id).then();
    };

    return (
        <div className="col-md-12">
            <div className="row mt-4">
                <div className="col-md">
                    <h4 className="mb-4">Descuentos</h4>
                </div>
                <div className="col text-right">
                    <div
                        onClick={() =>
                            showModalDiscountSurgeonProcedureCreate(
                                surgeon_id,
                                getAllDiscountSurgeonProcedures
                            )
                        }
                        className="icon-pointer mx-2"
                        title="Crear"
                    >
                        Agregar descuentos
                        <i className="ms-2 mdi mdi-plus-circle font-size-18" />
                    </div>
                </div>

                {discountSurgeonProcedures && discountSurgeonProcedures.length > 0
                    ? discountSurgeonProcedures.map((discount, index) => {
                          return (
                              <div
                                  key={discount.id || `discount-${index}`} // Usar id o un fallback único
                                  className="col-md-12"
                              >
                                  <CardDiscountSurgeonProcedure
                                      surgeon_id={surgeon_id}
                                      discount={discount.discount}
                                      procedures={discount.procedures}
                                      getAllDiscountSurgeonProcedures={
                                          getAllDiscountSurgeonProcedures
                                      }
                                  />
                              </div>
                          );
                      })
                    : null}
            </div>
        </div>
    );
};

export default DiscountSurgeonProcedure;
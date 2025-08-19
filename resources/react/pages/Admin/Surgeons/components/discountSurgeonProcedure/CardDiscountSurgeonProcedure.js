import React, { useContext, useEffect, useState } from 'react';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import useDiscountSurgeonProcedure from '../../../../../hooks/useDiscountSurgeonProcedure';

const CardDiscountSurgeonProcedure = ({
    surgeon_id,
    discount,
    procedures,
    getAllDiscountSurgeonProcedures,
}) => {
    const { showModalDiscountSurgeonProcedureEdit } =
        useContext(SurgeonContext);

    const { destroyDiscountSurgeonProcedure } = useDiscountSurgeonProcedure();

    const tab = <>&nbsp;</>;

    return (
        <div className="card">
            <div className="row">
                <div className="col">
                    <label className="font-size-18 bold">
                        <a target="_blank" rel="noopener noreferrer">
                            Porcentaje de descuento: {discount.discount} %
                        </a>
                    </label>
                </div>
                <div className="col-auto">
                    <span
                        onClick={() =>
                            showModalDiscountSurgeonProcedureEdit(
                                surgeon_id,
                                discount.id,
                                getAllDiscountSurgeonProcedures
                            )
                        }
                        className="text-warning icon-pointer mx-2"
                        title="Editar"
                    >
                        <i className="ms-2 mdi mdi-pencil font-size-18" />
                    </span>
                    <span
                        onClick={() =>
                            destroyDiscountSurgeonProcedure(
                                discount.id,
                                getAllDiscountSurgeonProcedures
                            )
                        }
                        className="text-danger icon-pointer mx-2"
                        title="Eliminar"
                    >
                        <i className="mdi mdi-delete font-size-18" />
                    </span>
                </div>
            </div>

            <div className="col-md-12">
                <div className="mx-auto">
                    {procedures
                        ? procedures.map((procedure) => {
                              return (
                                  <label
                                      key={procedure.id || procedure.abbreviation} // Usar un identificador único
                                      className="font-size-18"
                                  >
                                      {procedure.abbreviation}
                                      {','}
                                      {tab}
                                  </label>
                              );
                          })
                        : null}
                </div>
            </div>
        </div>
    );
};

export default CardDiscountSurgeonProcedure;
import React, { useContext, useEffect, useState } from 'react';
import useAcademicBackground from '../../../../../hooks/useAcademicBackground';
import CardAcademicBackgroundSurgeon from './CardAcademicBackgroundSurgeon';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';

const AcademicBackgroundSurgeon = ({ surgeon_id }) => {
    const { academicBackgrounds, getAcademicBackgrounds } =
        useAcademicBackground();
    const { showModalSurgeonAcademicBackgroundCreate } =
        useContext(SurgeonContext);

    useEffect(() => {
        getAllAcademicBackgrounds();
    }, []);

    const getAllAcademicBackgrounds = () => {
        getAcademicBackgrounds(surgeon_id).then();
    };

    return (
        <div className="col-md-12">
            <div className="row mt-4">
                <div className="col-md">
                    <h4 className="mb-4">Antecedentes Académico</h4>
                </div>
                <div className="col text-right">
                    <div
                        onClick={() =>
                            showModalSurgeonAcademicBackgroundCreate(
                                surgeon_id,
                                getAllAcademicBackgrounds
                            )
                        }
                        className="icon-pointer mx-2"
                        title="Crear"
                    >
                        Agregar Antecedente Académico
                        <i className="ms-2 mdi mdi-plus-circle font-size-18" />
                    </div>
                </div>
                {academicBackgrounds && academicBackgrounds.length > 0
                    ? academicBackgrounds.map((academicBackground) => {
                          return (
                              <div
                                  className="col-md-12"
                                  key={academicBackground.id}
                              >
                                  <CardAcademicBackgroundSurgeon
                                      academicBackground={academicBackground}
                                      getAllAcademicBackgrounds={
                                          getAllAcademicBackgrounds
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

export default AcademicBackgroundSurgeon;

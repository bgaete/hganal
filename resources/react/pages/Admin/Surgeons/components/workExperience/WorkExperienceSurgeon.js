import React, { useContext, useEffect, useState } from 'react';
import useWorkExperience from '../../../../../hooks/useWorkExperience';
import CardWorkExperienceSurgeon from './CardWorkExperienceSurgeon';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';

const WorkExperienceSurgeon = ({ surgeon_id }) => {
    const { workExperiences, getWorkExperiences } = useWorkExperience();
    const { showModalSurgeonWorkExperienceCreate } = useContext(SurgeonContext);

    useEffect(() => {
        getAllWorkExperiences();
    }, []);

    const getAllWorkExperiences = () => {
        getWorkExperiences(surgeon_id).then();
    };

    return (
        <div className="col-md-12">
            <div className="row mt-4">
                <div className="col-md">
                    <h4 className="mb-4">Antecedentes Laborales</h4>
                </div>
                <div className="col text-right">
                    <div
                        onClick={() =>
                            showModalSurgeonWorkExperienceCreate(
                                surgeon_id,
                                getAllWorkExperiences
                            )
                        }
                        className="icon-pointer mx-2"
                        title="Crear"
                    >
                        Agregar Antecedente Laboral
                        <i className="ms-2 mdi mdi-plus-circle font-size-18" />
                    </div>
                </div>
                {workExperiences && workExperiences.length > 0
                    ? workExperiences.map((workExperience) => {
                          return (
                              <div
                                  className="col-md-12"
                                  key={workExperience.id}
                              >
                                  <CardWorkExperienceSurgeon
                                      workExperience={workExperience}
                                      getAllWorkExperiences={
                                          getAllWorkExperiences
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

export default WorkExperienceSurgeon;

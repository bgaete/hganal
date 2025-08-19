import React, { createContext, useEffect, useReducer } from 'react';

import SurgeonReducer from './reducer';

import {
    SHOW_MODAL_SURGEON_CREATE,
    HIDE_MODAL_SURGEON_CREATE,
    SHOW_MODAL_SURGEON_EDIT,
    HIDE_MODAL_SURGEON_EDIT,
    HIDE_MODAL_ACADEMIC_BACKGROUND_SURGEON_CREATE,
    SHOW_MODAL_WORK_EXPERIENCE_SURGEON_CREATE,
    SHOW_MODAL_ACADEMIC_BACKGROUND_SURGEON_CREATE,
    HIDE_MODAL_WORK_EXPERIENCE_SURGEON_CREATE,
    SHOW_MODAL_WORK_EXPERIENCE_SURGEON_EDIT,
    HIDE_MODAL_WORK_EXPERIENCE_SURGEON_EDIT,
    HIDE_MODAL_ACADEMIC_BACKGROUND_SURGEON_EDIT,
    SHOW_MODAL_ACADEMIC_BACKGROUND_SURGEON_EDIT,
    HIDE_MODAL_SURGEON_TEAM_EDIT,
    SHOW_MODAL_SURGEON_TEAM_EDIT,
    HIDE_MODAL_SURGEON_TEAM_CREATE,
    SHOW_MODAL_SURGEON_TEAM_CREATE,
    SHOW_MODAL_DISCOUNT_EDIT,
    HIDE_MODAL_DISCOUNT_EDIT,
    SHOW_MODAL_DISCOUNT_CREATE,
    HIDE_MODAL_DISCOUNT_CREATE,
    SET_PROCEDURE_CATEGORIES,
    SET_PROCEDURES,
    SET_SELECTED_PROCEDURES,
} from './types';
import useProceduresPavilions from '../../../hooks/useProceduresPavilions';
import toastr from 'toastr';
import useDiscountSurgeonProcedure from '../../../hooks/useDiscountSurgeonProcedure';

export const SurgeonContext = createContext(null);

const SurgeonProvider = (props) => {
    const { pavilions, procedures, proceduresCategories } =
        useProceduresPavilions();

    const { getDiscountId } = useDiscountSurgeonProcedure();

    const initialState = {
        surgeonId: null,
        academicBackgroundId: null,
        surgeonTeamId: null,
        workExperienceId: null,
        discountId: null,
        procedures: [],
        selectedProcedures: [],
        proceduresCategories: [],
        showingModalSurgeonCreate: false,
        showingModalSurgeonEdit: false,
        onSuccessSurgeonCreate: null,
        onSuccessSurgeonEdit: null,
        discountSurgeonProcedure: null,

        showingModalSurgeonAcademicBackgroundCreate: false,
        showingModalSurgeonAcademicBackgroundEdit: false,
        onSuccessAcademicBackgroundCreate: null,
        onSuccessAcademicBackgroundEdit: null,

        showingModalSurgeonWorkExperienceCreate: false,
        showingModalSurgeonWorkExperienceEdit: false,
        onSuccessSurgeonWorkExperienceCreate: null,
        onSuccessSurgeonWorkExperienceEdit: null,

        showingModalDiscountSurgeonProcedureCreate: false,
        showingModalDiscountSurgeonProcedureEdit: false,
        onSuccessDiscountSurgeonProcedureEdit: null,
        onSuccessDiscountSurgeonProcedureCreate: null,

        showingModalSurgeonTeamCreate: false,
        showingModalSurgeonTeamEdit: false,
        onSuccessSurgeonTeamCreate: null,
        onSuccessSurgeonTeamEdit: null,
    };

    const [state, dispatch] = useReducer(SurgeonReducer, initialState);

    useEffect(() => {
        setProcedures(procedures);
        setProcedureCategories(proceduresCategories);
    }, [procedures, proceduresCategories, pavilions]);

    const showModalSurgeonCreate = (onSuccessSurgeonCreate = null) => {
        dispatch({
            type: SHOW_MODAL_SURGEON_CREATE,
            payload: {
                onSuccessSurgeonCreate: onSuccessSurgeonCreate,
            },
        });
    };

    const hideModalSurgeonCreate = () => {
        dispatch({
            type: HIDE_MODAL_SURGEON_CREATE,
        });
    };

    const showModalSurgeonEdit = (surgeonId, onSuccessSurgeonEdit = null) => {
        dispatch({
            type: SHOW_MODAL_SURGEON_EDIT,
            payload: {
                surgeonId: surgeonId,
                onSuccessSurgeonEdit: onSuccessSurgeonEdit,
            },
        });
    };

    const hideModalSurgeonEdit = () => {
        dispatch({
            type: HIDE_MODAL_SURGEON_EDIT,
        });
    };

    const showModalSurgeonWorkExperienceCreate = (
        surgeonId,
        onSuccessSurgeonWorkExperienceCreate = null
    ) => {
        dispatch({
            type: SHOW_MODAL_WORK_EXPERIENCE_SURGEON_CREATE,
            payload: {
                surgeonId: surgeonId,
                onSuccessSurgeonWorkExperienceCreate:
                    onSuccessSurgeonWorkExperienceCreate,
            },
        });
    };

    const hideModalSurgeonWorkExperienceCreate = () => {
        dispatch({
            type: HIDE_MODAL_WORK_EXPERIENCE_SURGEON_CREATE,
        });
    };

    const showModalSurgeonWorkExperienceEdit = (
        workExperienceId,
        onSuccessSurgeonWorkExperienceEdit = null
    ) => {
        dispatch({
            type: SHOW_MODAL_WORK_EXPERIENCE_SURGEON_EDIT,
            payload: {
                workExperienceId: workExperienceId,
                onSuccessSurgeonWorkExperienceEdit:
                    onSuccessSurgeonWorkExperienceEdit,
            },
        });
    };

    const hideModalSurgeonWorkExperienceEdit = () => {
        dispatch({
            type: HIDE_MODAL_WORK_EXPERIENCE_SURGEON_EDIT,
        });
    };

    const showModalDiscountSurgeonProcedureEdit = (
        surgeonId,
        discountId,
        onSuccessDiscountSurgeonProcedureEdit = null
    ) => {
        dispatch({
            type: SHOW_MODAL_DISCOUNT_EDIT,
            payload: {
                surgeonId: surgeonId,
                discountId: discountId,
                onSuccessDiscountSurgeonProcedureEdit:
                    onSuccessDiscountSurgeonProcedureEdit,
            },
        });
    };

    const hideModalDiscountSurgeonProcedureEdit = () => {
        dispatch({
            type: HIDE_MODAL_DISCOUNT_EDIT,
        });
    };

    const showModalSurgeonAcademicBackgroundCreate = (
        surgeonId,
        onSuccessSurgeonAcademicBackgroundCreate = null
    ) => {
        dispatch({
            type: SHOW_MODAL_ACADEMIC_BACKGROUND_SURGEON_CREATE,
            payload: {
                surgeonId: surgeonId,
                onSuccessSurgeonAcademicBackgroundCreate:
                    onSuccessSurgeonAcademicBackgroundCreate,
            },
        });
    };

    const hideModalSurgeonAcademicBackgroundCreate = () => {
        dispatch({
            type: HIDE_MODAL_ACADEMIC_BACKGROUND_SURGEON_CREATE,
        });
    };

    const showModalSurgeonAcademicBackgroundEdit = (
        academicBackgroundId,
        onSuccessSurgeonAcademicBackgroundEdit = null
    ) => {
        dispatch({
            type: SHOW_MODAL_ACADEMIC_BACKGROUND_SURGEON_EDIT,
            payload: {
                academicBackgroundId: academicBackgroundId,
                onSuccessSurgeonAcademicBackgroundEdit:
                    onSuccessSurgeonAcademicBackgroundEdit,
            },
        });
    };

    const hideModalSurgeonAcademicBackgroundEdit = () => {
        dispatch({
            type: HIDE_MODAL_ACADEMIC_BACKGROUND_SURGEON_EDIT,
        });
    };

    const showModalDiscountSurgeonProcedureCreate = (
        surgeonId,
        onSuccessDiscountSurgeonProcedureCreate = null
    ) => {
        dispatch({
            type: SHOW_MODAL_DISCOUNT_CREATE,
            payload: {
                surgeonId: surgeonId,
                onSuccessDiscountSurgeonProcedureCreate:
                    onSuccessDiscountSurgeonProcedureCreate,
            },
        });
    };

    const hideModalDiscountSurgeonProcedureCreate = () => {
        dispatch({
            type: HIDE_MODAL_DISCOUNT_CREATE,
        });
    };

    const showModalSurgeonTeamCreate = (
        surgeonId,
        onSuccessSurgeonTeamCreate = null
    ) => {
        dispatch({
            type: SHOW_MODAL_SURGEON_TEAM_CREATE,
            payload: {
                surgeonId: surgeonId,
                onSuccessSurgeonTeamCreate: onSuccessSurgeonTeamCreate,
            },
        });
    };

    const hideModalSurgeonTeamCreate = () => {
        dispatch({
            type: HIDE_MODAL_SURGEON_TEAM_CREATE,
        });
    };

    const showModalSurgeonTeamEdit = (
        surgeonTeamId,
        onSuccessSurgeonTeamEdit = null
    ) => {
        dispatch({
            type: SHOW_MODAL_SURGEON_TEAM_EDIT,
            payload: {
                surgeonTeamId: surgeonTeamId,
                onSuccessSurgeonTeamEdit: onSuccessSurgeonTeamEdit,
            },
        });
    };

    const hideModalSurgeonTeamEdit = () => {
        dispatch({
            type: HIDE_MODAL_SURGEON_TEAM_EDIT,
        });
    };

    const setProcedures = (procedures) => {
        dispatch({
            type: SET_PROCEDURES,
            payload: procedures,
        });
    };

    const setProcedureCategories = (procedure_categories) => {
        dispatch({
            type: SET_PROCEDURE_CATEGORIES,
            payload: procedure_categories,
        });
    };

    const isSelectedProcedure = (id) => {
        return !!state.selectedProcedures.find((s) => s.id === id);
    };

    const setSelectedProcedures = async (id) => {
        let selections = state.selectedProcedures;
        const procedure = state.procedures.find((s) => s.id === id);

        if (isSelectedProcedure(procedure.id)) {
            const filtered = state.selectedProcedures.filter(
                (s) => s.id !== id
            );
            selections = [...filtered.sort((a, b) => a.id - b.id)];
        } else {
            let newList = [...state.selectedProcedures, procedure];
            selections = [...newList.sort((a, b) => a.id - b.id)];
        }
        dispatch({
            type: SET_SELECTED_PROCEDURES,
            payload: selections,
        });
    };

    return (
        <SurgeonContext.Provider
            value={{
                surgeonId: state.surgeonId,
                procedures: state.procedures,
                proceduresCategories: state.proceduresCategories,
                academicBackgroundId: state.academicBackgroundId,
                workExperienceId: state.workExperienceId,
                discountId: state.discountId,
                surgeonTeamId: state.surgeonTeamId,
                showingModalSurgeonCreate: state.showingModalSurgeonCreate,
                showModalSurgeonCreate,
                hideModalSurgeonCreate,
                showingModalSurgeonEdit: state.showingModalSurgeonEdit,
                showModalDiscountSurgeonProcedureCreate,
                hideModalDiscountSurgeonProcedureCreate,
                showModalDiscountSurgeonProcedureEdit,
                hideModalDiscountSurgeonProcedureEdit,
                showModalSurgeonEdit,
                hideModalSurgeonEdit,
                selectedProcedures: state.selectedProcedures,
                isSelectedProcedure,
                setSelectedProcedures,
                onSuccessSurgeonCreate: state.onSuccessSurgeonCreate,
                onSuccessSurgeonEdit: state.onSuccessSurgeonEdit,
                onSuccessDiscountSurgeonProcedureEdit:
                    state.onSuccessDiscountSurgeonProcedureEdit,
                onSuccessDiscountSurgeonProcedureCreate:
                    state.onSuccessDiscountSurgeonProcedureCreate,
                onSuccessAcademicBackgroundCreate:
                    state.onSuccessSurgeonAcademicBackgroundCreate,
                showingModalDiscountSurgeonProcedureCreate:
                    state.showingModalDiscountSurgeonProcedureCreate,
                showingModalDiscountSurgeonProcedureEdit:
                    state.showingModalDiscountSurgeonProcedureEdit,
                showingModalSurgeonAcademicBackgroundCreate:
                    state.showingModalSurgeonAcademicBackgroundCreate,
                showModalSurgeonAcademicBackgroundCreate,
                hideModalSurgeonAcademicBackgroundCreate,
                showingModalSurgeonAcademicBackgroundEdit:
                    state.showingModalSurgeonAcademicBackgroundEdit,
                showModalSurgeonAcademicBackgroundEdit,
                hideModalSurgeonAcademicBackgroundEdit,
                onSuccessSurgeonAcademicBackgroundCreate:
                    state.onSuccessSurgeonAcademicBackgroundCreate,
                onSuccessSurgeonAcademicBackgroundEdit:
                    state.onSuccessSurgeonAcademicBackgroundEdit,

                showingModalSurgeonTeamCreate:
                    state.showingModalSurgeonTeamCreate,
                showModalSurgeonTeamCreate,
                hideModalSurgeonTeamCreate,
                showingModalSurgeonTeamEdit: state.showingModalSurgeonTeamEdit,
                showModalSurgeonTeamEdit,
                hideModalSurgeonTeamEdit,
                onSuccessSurgeonTeamCreate: state.onSuccessSurgeonTeamCreate,
                onSuccessSurgeonTeamEdit: state.onSuccessSurgeonTeamEdit,

                showingModalSurgeonWorkExperienceCreate:
                    state.showingModalSurgeonWorkExperienceCreate,
                showModalSurgeonWorkExperienceCreate,
                hideModalSurgeonWorkExperienceCreate,
                showingModalSurgeonWorkExperienceEdit:
                    state.showingModalSurgeonWorkExperienceEdit,
                showModalSurgeonWorkExperienceEdit,
                hideModalSurgeonWorkExperienceEdit,
                onSuccessSurgeonWorkExperienceCreate:
                    state.onSuccessSurgeonWorkExperienceCreate,
                onSuccessSurgeonWorkExperienceEdit:
                    state.onSuccessSurgeonWorkExperienceEdit,
            }}
        >
            {props.children}
        </SurgeonContext.Provider>
    );
};
export default SurgeonProvider;

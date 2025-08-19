import {
    SHOW_MODAL_SURGEON_CREATE,
    HIDE_MODAL_SURGEON_CREATE,
    SHOW_MODAL_SURGEON_EDIT,
    HIDE_MODAL_SURGEON_EDIT,
    HIDE_MODAL_ACADEMIC_BACKGROUND_SURGEON_EDIT,
    SHOW_MODAL_ACADEMIC_BACKGROUND_SURGEON_EDIT,
    HIDE_MODAL_ACADEMIC_BACKGROUND_SURGEON_CREATE,
    SHOW_MODAL_ACADEMIC_BACKGROUND_SURGEON_CREATE,
    SHOW_MODAL_WORK_EXPERIENCE_SURGEON_CREATE,
    HIDE_MODAL_WORK_EXPERIENCE_SURGEON_CREATE,
    SHOW_MODAL_WORK_EXPERIENCE_SURGEON_EDIT,
    HIDE_MODAL_WORK_EXPERIENCE_SURGEON_EDIT,
    HIDE_MODAL_SURGEON_TEAM_EDIT,
    SHOW_MODAL_SURGEON_TEAM_EDIT,
    HIDE_MODAL_SURGEON_TEAM_CREATE,
    SHOW_MODAL_SURGEON_TEAM_CREATE,
    SHOW_MODAL_DISCOUNT_CREATE,
    SHOW_MODAL_DISCOUNT_EDIT,
    HIDE_MODAL_DISCOUNT_EDIT,
    HIDE_MODAL_DISCOUNT_CREATE,
    SET_PROCEDURES,
    SET_SELECTED_PROCEDURES,
    SET_PROCEDURE_CATEGORIES,
} from './types';

export default (state, action) => {
    switch (action.type) {
        case SET_PROCEDURES:
            return {
                ...state,
                procedures: action.payload,
            };
        case SET_PROCEDURE_CATEGORIES:
            return {
                ...state,
                proceduresCategories: action.payload,
            };
        case SET_SELECTED_PROCEDURES:
            return {
                ...state,
                selectedProcedures: action.payload,
            };
        case SHOW_MODAL_SURGEON_CREATE:
            return {
                ...state,
                showingModalSurgeonCreate: true,
                onSuccessSurgeonCreate: action.payload.onSuccessSurgeonCreate,
            };

        case HIDE_MODAL_SURGEON_CREATE:
            return {
                ...state,
                showingModalSurgeonCreate: false,
            };

        case SHOW_MODAL_SURGEON_EDIT:
            return {
                ...state,
                showingModalSurgeonEdit: true,
                surgeonId: action.payload.surgeonId,
                onSuccessSurgeonEdit: action.payload.onSuccessSurgeonEdit,
            };
        case HIDE_MODAL_SURGEON_EDIT:
            return {
                ...state,
                showingModalSurgeonEdit: false,
                surgeonId: '',
            };

        case SHOW_MODAL_ACADEMIC_BACKGROUND_SURGEON_CREATE:
            return {
                ...state,
                showingModalSurgeonAcademicBackgroundCreate: true,
                surgeonId: action.payload.surgeonId,
                onSuccessSurgeonAcademicBackgroundCreate:
                    action.payload.onSuccessSurgeonAcademicBackgroundCreate,
            };

        case HIDE_MODAL_ACADEMIC_BACKGROUND_SURGEON_CREATE:
            return {
                ...state,
                surgeonId: '',
                showingModalSurgeonAcademicBackgroundCreate: false,
            };

        case SHOW_MODAL_ACADEMIC_BACKGROUND_SURGEON_EDIT:
            return {
                ...state,
                showingModalSurgeonAcademicBackgroundEdit: true,
                academicBackgroundId: action.payload.academicBackgroundId,
                onSuccessSurgeonAcademicBackgroundEdit:
                    action.payload.onSuccessSurgeonAcademicBackgroundEdit,
            };
        case HIDE_MODAL_ACADEMIC_BACKGROUND_SURGEON_EDIT:
            return {
                ...state,
                showingModalSurgeonAcademicBackgroundEdit: false,
                academicBackgroundId: '',
            };

        case SHOW_MODAL_WORK_EXPERIENCE_SURGEON_CREATE:
            return {
                ...state,
                showingModalSurgeonWorkExperienceCreate: true,
                surgeonId: action.payload.surgeonId,
                onSuccessSurgeonWorkExperienceCreate:
                    action.payload.onSuccessSurgeonWorkExperienceCreate,
            };

        case HIDE_MODAL_WORK_EXPERIENCE_SURGEON_CREATE:
            return {
                ...state,
                surgeonId: '',
                showingModalSurgeonWorkExperienceCreate: false,
            };

        case SHOW_MODAL_WORK_EXPERIENCE_SURGEON_EDIT:
            return {
                ...state,
                showingModalSurgeonWorkExperienceEdit: true,
                workExperienceId: action.payload.workExperienceId,
                onSuccessSurgeonWorkExperienceEdit:
                    action.payload.onSuccessSurgeonWorkExperienceEdit,
            };
        case HIDE_MODAL_WORK_EXPERIENCE_SURGEON_EDIT:
            return {
                ...state,
                showingModalSurgeonWorkExperienceEdit: false,
                workExperienceId: '',
            };

        case SHOW_MODAL_SURGEON_TEAM_CREATE:
            return {
                ...state,
                showingModalSurgeonTeamCreate: true,
                surgeonId: action.payload.surgeonId,
                onSuccessSurgeonTeamCreate:
                    action.payload.onSuccessSurgeonTeamCreate,
            };

        case HIDE_MODAL_SURGEON_TEAM_CREATE:
            return {
                ...state,
                surgeonId: '',
                showingModalSurgeonTeamCreate: false,
            };

        case SHOW_MODAL_SURGEON_TEAM_EDIT:
            return {
                ...state,
                showingModalSurgeonTeamEdit: true,
                surgeonTeamId: action.payload.surgeonTeamId,
                onSuccessSurgeonTeamEdit:
                    action.payload.onSuccessSurgeonTeamEdit,
            };
        case HIDE_MODAL_SURGEON_TEAM_EDIT:
            return {
                ...state,
                showingModalSurgeonTeamEdit: false,
                surgeonTeamId: '',
            };
        case SHOW_MODAL_DISCOUNT_CREATE:
            return {
                ...state,
                showingModalDiscountSurgeonProcedureCreate: true,
                surgeonId: action.payload.surgeonId,
                onSuccessDiscountSurgeonProcedureCreate:
                    action.payload.onSuccessDiscountSurgeonProcedureCreate,
            };
        case HIDE_MODAL_DISCOUNT_CREATE:
            return {
                ...state,
                surgeonId: '',
                showingModalDiscountSurgeonProcedureCreate: false,
            };
        case SHOW_MODAL_DISCOUNT_EDIT:
            return {
                ...state,
                showingModalDiscountSurgeonProcedureEdit: true,
                surgeonId: action.payload.surgeonId,
                discountId: action.payload.discountId,
                onSuccessDiscountSurgeonProcedureEdit:
                    action.payload.onSuccessDiscountSurgeonProcedureEdit,
            };
        case HIDE_MODAL_DISCOUNT_EDIT:
            return {
                ...state,
                discountId: '',
                showingModalDiscountSurgeonProcedureEdit: false,
            };
        default:
            return state;
    }
};

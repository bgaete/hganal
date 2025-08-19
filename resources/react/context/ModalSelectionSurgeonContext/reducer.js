import {
    SHOW_MODAL_SURGEON_SELECTION,
    HIDE_MODAL_SURGEON_SELECTION,
} from './types';

export default (state, action) => {
    switch (action.type) {
        case SHOW_MODAL_SURGEON_SELECTION:
            return {
                ...state,
                showingModalSurgeonSelection: true,
                onSuccessSurgeonSelection:
                    action.payload.onSuccessSurgeonSelection,
            };

        case HIDE_MODAL_SURGEON_SELECTION:
            return {
                ...state,
                showingModalSurgeonSelection: false,
            };
        default:
            return state;
    }
};

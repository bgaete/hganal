import React from 'react';
import List from './List';
import ModalCreateAssistant from './components/ModalCreateAssistant';
import ModalEditAssistant from './components/ModalEditAssistant';
import ModalAddSurgeon from './components/ModalAddSurgeon';
import AssistantProvider from '../../../context/Admin/AssistantContext';

const Assistants = () => {
    return (
        <AssistantProvider>
            <List />
            <ModalCreateAssistant />
            <ModalEditAssistant />
            <ModalAddSurgeon />
        </AssistantProvider>
    );
};

export default Assistants;

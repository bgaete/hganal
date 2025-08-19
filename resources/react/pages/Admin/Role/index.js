import React from 'react';
import List from './List';
import ModalCreateRole from './Components/ModalCreateRole';
import ModalEditRole from './Components/ModalEditRole';
import RoleProvider from '../../../context/Admin/RoleContext';

const Roles = () => {
    return (
        <RoleProvider>
            <List />
            <ModalCreateRole />
            <ModalEditRole />
        </RoleProvider>
    );
};

export default Roles;

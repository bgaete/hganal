import React from 'react';
import List from './List';
import ModalCreateAdmin from './components/ModalCreateAdmin';
import ModalEditAdmin from './components/ModalEditAdmin';
import AdminProvider from '../../../context/Admin/AdminContext';

const Admins = () => {
    return (
        <AdminProvider>
            <List />
            <ModalCreateAdmin />
            <ModalEditAdmin />
        </AdminProvider>
    );
};

export default Admins;

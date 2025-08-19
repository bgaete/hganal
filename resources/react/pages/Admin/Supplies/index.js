import React from 'react';
import List from './List';
import ModalCreateSupply from './components/ModalCreateSupply';
import ModalEditSupply from './components/ModalEditSupply';
import SupplyProvider from '../../../context/Admin/SupplyContext';

const Supplies = () => {
    return (
        <SupplyProvider>
            <List />
            <ModalCreateSupply />
            <ModalEditSupply />
        </SupplyProvider>
    );
};

export default Supplies;

import React from 'react';
import ReactDOM from 'react-dom';
import LazyLoading from './LazyLoading';
import DefaultCard from './default/DefaultCard';

const LazyLoadingWithCard = ({ height = '100vh' }) => {
    return (
        <DefaultCard>
            <LazyLoading height={height} />
        </DefaultCard>
    );
};

export default LazyLoadingWithCard;

import React from 'react';

import VerticalLayout from './VerticalLayout/';
import ModalSelectionSurgeon from '../pages/components/ModalSelectionSurgeon';

const DefaultLayout = (props) => {
    return (
        <VerticalLayout>
            <>
                <ModalSelectionSurgeon />
                {/*<div className="page-content">*/}
                {/*    <div className="container">*/}
                {/*        {props.title ?*/}
                {/*            <div className="row">*/}
                {/*                <div className="col-12">*/}
                {/*                    <h4>{props.title}</h4>*/}
                {/*                </div>*/}
                {/*            </div>*/}
                {/*            : null}*/}

                {/*        {*/}
                {/*            props.children*/}
                {/*        }*/}
                {/*    </div>*/}
                {/*</div>*/}
                {props.children}
            </>
        </VerticalLayout>
    );
};

export default DefaultLayout;

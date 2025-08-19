import React, { Fragment } from 'react';
import { Container } from 'react-bootstrap';
import Breadcrumb from '../../template/Common/Breadcrumb';

const DefaultContainer = ({
    children,
    title,
    breadcrumbItem,
    card,
    cardTitle,
}) => {
    return (
        <Fragment>
            {/*<MetaTags>*/}
            {/*    <title>{title}</title>*/}
            {/*</MetaTags>*/}
            <div className="page-content">
                <Container fluid>
                    <Breadcrumb title={title} breadcrumbItem={breadcrumbItem} />
                    {card ? (
                        <div className="row">
                            <div className="col-md-12">
                                <div className="card">
                                    <div className="card-body">
                                        {cardTitle ? (
                                            <div className="mb-3 h4 card-title">
                                                {cardTitle}
                                            </div>
                                        ) : null}
                                        <div className="row">
                                            <div className="col">
                                                {children}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <Fragment>{children}</Fragment>
                    )}
                </Container>
            </div>
        </Fragment>
    );
};
export default DefaultContainer;

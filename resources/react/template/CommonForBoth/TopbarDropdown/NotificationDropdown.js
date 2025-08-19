import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Dropdown, DropdownToggle, DropdownMenu, Row, Col } from 'reactstrap';
import SimpleBar from 'simplebar-react';

//Import images
import avatar3 from '../../../assets/images/default-user.png';

//i18n
const NotificationDropdown = (props) => {
    // Declare a new state variable, which we'll call "menu"
    const [menu, setMenu] = useState(false);

    return (
        <React.Fragment>
            <Dropdown
                isOpen={menu}
                toggle={() => setMenu(!menu)}
                className="dropdown d-inline-block"
                tag="li"
            >
                <DropdownMenu className="dropdown-menu dropdown-menu-lg p-0 dropdown-menu-end">
                    <div className="p-3">
                        <Row className="align-items-center">
                            <Col>
                                <h6 className="m-0"> Notifications </h6>
                            </Col>
                            <div className="col-auto">
                                <a href="#!" className="small">
                                    {' '}
                                    Ver Todas
                                </a>
                            </div>
                        </Row>
                    </div>

                    <SimpleBar style={{ height: '230px' }}>
                        <Link to="" className="text-reset notification-item">
                            <div className="media">
                                <div className="avatar-xs me-3">
                                    <span className="avatar-title bg-primary rounded-circle font-size-16">
                                        <i className="bx bx-cart" />
                                    </span>
                                </div>
                                <div className="media-body">
                                    <h6 className="mt-0 mb-1">
                                        Ejemplo de titulo
                                    </h6>
                                    <div className="font-size-12 text-muted">
                                        <p className="mb-1">
                                            Ejemplo de mensaje Lorem ipsum dolor
                                            sit amet.
                                        </p>
                                        <p className="mb-0">
                                            <i className="mdi mdi-clock-outline" />{' '}
                                            hace 3 min{' '}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                        <Link to="" className="text-reset notification-item">
                            <div className="media">
                                <img
                                    src={avatar3}
                                    className="me-3 rounded-circle avatar-xs"
                                    alt="user-pic"
                                />
                                <div className="media-body">
                                    <h6 className="mt-0 mb-1">Administrador</h6>
                                    <div className="font-size-12 text-muted">
                                        <p className="mb-1">
                                            Ejemplo de mensaje Lorem ipsum dolor
                                            sit amet.
                                        </p>
                                        <p className="mb-0">
                                            <i className="mdi mdi-clock-outline" />
                                            Hace 1 hora
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                        <Link to="" className="text-reset notification-item">
                            <div className="media">
                                <div className="avatar-xs me-3">
                                    <span className="avatar-title bg-success rounded-circle font-size-16">
                                        <i className="bx bx-badge-check" />
                                    </span>
                                </div>
                                <div className="media-body">
                                    <h6 className="mt-0 mb-1">Ejemplo 3</h6>
                                    <div className="font-size-12 text-muted">
                                        <p className="mb-1">
                                            Ejemplo de mensaje Lorem ipsum dolor
                                            sit amet.
                                        </p>
                                        <p className="mb-0">
                                            <i className="mdi mdi-clock-outline" />{' '}
                                            hace 3 horas
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </SimpleBar>
                    <div className="p-2 border-top d-grid">
                        <Link
                            className="btn btn-sm btn-link font-size-14 btn-block text-center"
                            to="#"
                        >
                            <i className="mdi mdi-arrow-right-circle me-1"></i>{' '}
                            Ver todas{' '}
                        </Link>
                    </div>
                </DropdownMenu>
            </Dropdown>
        </React.Fragment>
    );
};

export default NotificationDropdown;

NotificationDropdown.propTypes = {
    t: PropTypes.any,
};

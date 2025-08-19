import React from 'react';
import { Modal } from 'react-bootstrap';

const DefaultModal = ({
    children,
    title,
    show,
    size,
    handleClose,
    actionButton,
    centered,
    backdrop,
    onExited = null,
    cancelButton = true,
    cancelButtonText = 'Cancelar',
}) => {
    return (
        <Modal
            centered={centered}
            backdrop={backdrop ? backdrop : 'static'}
            show={show}
            size={size}
            onHide={handleClose}
            onExited={onExited}
        >
            <Modal.Header closeButton>
                <Modal.Title>
                    <h4 className="card-title text-uppercase mb-0">{title}</h4>
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>{children}</Modal.Body>
            <Modal.Footer>
                {cancelButton ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-outline-light btn-sm"
                        onClick={handleClose}
                    >
                        <i className="fa fa-times" /> {cancelButtonText}
                    </button>
                ) : null}

                {actionButton}
            </Modal.Footer>
        </Modal>
    );
};

export default DefaultModal;

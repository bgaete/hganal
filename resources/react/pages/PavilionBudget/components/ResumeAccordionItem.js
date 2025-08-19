import React from 'react';
import ReactDOM from 'react-dom';
import { Accordion } from 'react-bootstrap';

const ResumeAccordionItem = ({ eventKey, title, children }) => {
    return (
        <Accordion.Item eventKey={eventKey}>
            <Accordion.Header>
                <span className="text-uppercase">{title}</span>
            </Accordion.Header>
            <Accordion.Body>{children}</Accordion.Body>
        </Accordion.Item>
    );
};

export default ResumeAccordionItem;

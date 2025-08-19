import React from 'react';
import { Pagination } from 'react-bootstrap';

const DefaultPaginationLaravel = ({ data, changePage }) => {
    return (
        <Pagination>
            {data.links
                ? data.links.map((value, index) => {
                      let page = value.url ? value.url.split('?page=')[1] : 1;
                      if (value.label === '&laquo; Anterior') {
                          return (
                              <Pagination.Prev
                                  onClick={() => changePage(page)}
                              />
                          );
                      }

                      if (value.label === 'Siguiente &raquo;') {
                          return (
                              <Pagination.Next
                                  onClick={() => changePage(page)}
                              />
                          );
                      }

                      return (
                          <Pagination.Item
                              onClick={() => changePage(page)}
                              key={index}
                              active={value.active}
                          >
                              {value.label}
                          </Pagination.Item>
                      );
                  })
                : null}
        </Pagination>
    );
};

export default DefaultPaginationLaravel;

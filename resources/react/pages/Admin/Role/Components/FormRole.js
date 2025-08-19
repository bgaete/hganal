import React, { useContext, useEffect, useState } from 'react';
import { Accordion } from 'react-bootstrap';
import ToggleBox from '../../../../components/ToggleBox';
import { RoleContext } from '../../../../context/Admin/RoleContext';
import { SET_SELECTED_PERMISSIONS } from '../../../../context/Admin/RoleContext/types';

const FormRole = ({ data, setData, formId, showInputPassword = false }) => {
    const { groups, permissions, selectedPermissions } =
        useContext(RoleContext);

    const isSelectedPermission = (id) => {
        return !!data.permissions.find((s) => s.id === id);
    };

    const setSelectedPermissions = async (id) => {
        let selections = data.permissions;
        const permission = permissions.find((s) => s.id === id);

        if (isSelectedPermission(permission.id)) {
            const filtered = data.permissions.filter((s) => s.id !== id);
            selections = [...filtered.sort((a, b) => a.id - b.id)];
        } else {
            let newList = [...data.permissions, permission];
            selections = [...newList.sort((a, b) => a.id - b.id)];
        }
        console.log(selections);
        setData({
            ...data,
            permissions: selections,
        });
    };

    const dataOnChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <form
            id={formId}
            onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
            }}
        >
            <div className="row">
                <div className="col-md-12 ">
                    <label htmlFor="name" className="form-label">
                        Nombre
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={data.name}
                        onChange={dataOnChange}
                        placeholder="Nombre"
                    />
                    <div className="invalid-feedback" />
                </div>
                <div className="col-md-12">
                    <label htmlFor="name" className="form-label">
                        Permisos
                    </label>
                    <Accordion>
                        {groups && permissions
                            ? Object.values(groups).map((group, index) => {
                                  const _items = permissions.filter(
                                      (s) => s.public_group == group
                                  );

                                  return (
                                      <Accordion.Item
                                          eventKey={`group${index}`}
                                          key={`group${index}`}
                                      >
                                          <Accordion.Header>
                                              <span className="text-uppercase">
                                                  {group}
                                              </span>
                                          </Accordion.Header>
                                          <Accordion.Body>
                                              <div className="row pt-2">
                                                  {_items.map(
                                                      (permission, index) => {
                                                          return (
                                                              <ToggleBox
                                                                  key={`permission${index}`}
                                                                  onClick={() =>
                                                                      setSelectedPermissions(
                                                                          permission.id
                                                                      )
                                                                  }
                                                                  isSelected={isSelectedPermission(
                                                                      permission.id
                                                                  )}
                                                                  title={
                                                                      permission.public_name
                                                                  }
                                                                  name={
                                                                      permission.public_description
                                                                  }
                                                              />
                                                          );
                                                      }
                                                  )}
                                              </div>
                                          </Accordion.Body>
                                      </Accordion.Item>
                                  );
                              })
                            : null}
                    </Accordion>
                </div>
            </div>
        </form>
    );
};

export default FormRole;

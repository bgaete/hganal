import React from 'react';
import ToggleBox from './ToggleBox'; // Asegúrate de que la ruta sea correcta

const SupplyItem = ({
    supply,
    isBudget = false,
    incrementQuantity,
    decrementQuantity,
    selectedSupplies,
}) => {
    return (
        <div className="col-md-4">
            <div
                className={`card-surgery-selection card border`}
                style={{ height: 170 }}
            >
                <div
                    className="card-body"
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                    }}
                >
                    <div className="h5 mt-0 card-title">{supply.code}</div>
                    {supply.description ? (
                        <p className="card-text font-11">
                            {supply.description}
                        </p>
                    ) : null}
                    <div className="quantity-input">
                        <div
                            className="quantity-input-button"
                            onClick={() => decrementQuantity(supply)}
                        >
                            -
                        </div>
                        <div className="quantity-input-field">
                            <input
                                type="text"
                                min="0"
                                max={isBudget ? 9999 : supply.stock}
                                value={
                                    selectedSupplies.find(
                                        (s) => s.id === supply.id
                                    )
                                        ? selectedSupplies.find(
                                              (s) => s.id === supply.id
                                          ).quantity
                                        : 0
                                }
                                onChange={(e) => {
                                    // setSelectedSupplies([
                                    //     ...selectedSupplies,
                                    //     {
                                    //         ...supply,
                                    //         quantity: parseInt(e.target.value, 10)
                                    //     }
                                    // ]);
                                }}
                            />
                        </div>
                        <div
                            className="quantity-input-button"
                            onClick={() => incrementQuantity(supply)}
                        >
                            +
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SupplyItem;

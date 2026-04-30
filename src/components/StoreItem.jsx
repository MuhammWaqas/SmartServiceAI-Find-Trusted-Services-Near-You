"use client";

import { Row, Col, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import {
    addToCart,
    decreaseCart,
    removeItem
} from "../redux/slice";

const StoreItem = ({ item, line }) => {
    const dispatch = useDispatch();

    return (
        <div className={line ? "border-bottom pb-3 mb-3" : ""}>
            <Row>
                <Col lg={3}>
                    <img src={
                        item?.images?.[0]
                            ? `https://smartservicebackend-production.up.railway.app/uploads/services/${item.images[0]}`
                            : "/default-service.png"
                    }
                        alt={item.name}
                        className="img-fluid" />
                </Col>

                <Col lg={9}>
                    <div className="d-flex justify-content-between">
                        <h5>{item.name}</h5>

                        <p>Color : {item.color}</p>


                        <div className="d-flex gap-2">
                            <Button onClick={() => dispatch(decreaseCart(item))}>
                                -
                            </Button>

                            <span>{item.quantity}</span>

                            <Button onClick={() => dispatch(addToCart(item))}>
                                +
                            </Button>
                        </div>
                    </div>

                    <div className="d-flex justify-content-between mt-2">


                        <Button
                            className="btn-list"
                            // variant="danger"
                            onClick={() => dispatch(removeItem(item))}
                        >
                            Remove
                        </Button>

                        <h6>${item.price}</h6>
                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default StoreItem;

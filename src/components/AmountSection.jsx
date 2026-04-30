import { Row, Col, Button } from "react-bootstrap";
import Link from "next/link";

const AmountSection = ({ total }) => {
    return (
        <div>
            <div className="d-flex justify-content-between">
                <p>Temporary amount</p>
                <p>${total}</p>
            </div>

            <div className="d-flex justify-content-between">
                <p>Shipping</p>
                <p>Gratis</p>
            </div>

            <hr />

            <div className="d-flex justify-content-between">
                <strong>Total</strong>
                <strong>${total}</strong>
            </div>

            {/* <Row className="mt-2 d-flex justify-content-between">
                <Col>
                    <p className="p-total-label">The total amount of (Including VAT)</p>
                </Col>
                <Col>
                    <p className="p-total">${total}</p>
                </Col>
            </Row> */}
            <Row className="mt-3">
                <Col>
                    <Link href="/checkout">
                        <Button className="w-100" bsStyle="primary" bsSize="medium" block>
                            Go To Checkout
                        </Button>
                    </Link>
                </Col>
            </Row>
        </div>
    );
};

export default AmountSection;

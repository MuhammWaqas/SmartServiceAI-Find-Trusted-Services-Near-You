"use client";

import { useSelector } from "react-redux";
import { Container, Row, Col } from "react-bootstrap";
import Card from "@/components/Card";
import StoreItem from "@/components/StoreItem";
import AmountSection from "@/components/AmountSection";

export default function Page() {
  const { items, totalAmount } = useSelector(
    (state) => state.cart
  );

  return (
    <>
      <div className="container-xxl py-5 bg-primary hero-header">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 py-5">
            <div className="col-12 text-center">
              <h1 className="text-white animated slideInDown">Cart</h1>
              <hr className="bg-white mx-auto mt-0" style={{ width: 90 }} />
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item">
                    <a className="text-white" href="#">
                      Home
                    </a>
                  </li>
                  <li className="breadcrumb-item">
                    <a className="text-white" href="#">
                      Pages
                    </a>
                  </li>
                  <li
                    className="breadcrumb-item text-white active"
                    aria-current="page"
                  >
                    Cart
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <Container className="py-4">
        <Row>
          {/* LEFT */}
          <Col lg={8}>
            <Card>
              <h4>Cart ({items.length} items)</h4>

              {items.map((item, index) => (
                <StoreItem
                  key={item._id}
                  item={item}
                  
                  line={index !== items.length - 1}
                />
              ))}
            </Card>
          </Col>

          {/* RIGHT */}
          <Col lg={4}>
            <Card>
              <h4>Total Amount</h4>
              <AmountSection total={totalAmount} />
            </Card>
          </Col>
        </Row>
      </Container>

    </>
  );
}

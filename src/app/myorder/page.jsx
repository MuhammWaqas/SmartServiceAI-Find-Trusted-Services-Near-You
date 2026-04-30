"use client";

import { useEffect, useState } from "react";
import { getUserOrders } from "@/services/bookingService";

export default function MyOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await getUserOrders();
                setOrders(data);
            } catch (err) {
                console.error("Error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const getStatusBadge = (status) => {
        const map = {
            pending: "bg-warning text-dark",
            accepted: "bg-primary",
            "in-progress": "bg-info text-dark",
            completed: "bg-success",
            cancelled: "bg-danger",
        };

        return map[status] || "bg-secondary";
    };

    return (

        <div className="container-xxl bg-white p-0">
            <div className="container-xxl py-5 bg-primary hero-header">
                <div className="container my-5 py-5 px-lg-5">
                    <div className="row g-5 py-5">
                        <div className="col-12 text-center">
                            <h1 className="text-white animated slideInDown">My Order</h1>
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
                                        Order
                                    </li>
                                </ol>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container py-5">

                <h3 className="mb-4 fw-bold">My Orders</h3>

                {loading && <p>Loading...</p>}

                {!loading && orders.length === 0 && (
                    <p>No orders found</p>
                )}

                <div className="row">
                    {orders.map((order) => {
                        const service = order.service_id;

                        const image = service?.images?.[0]
                            ? `https://smartservicebackend-production.up.railway.app/uploads/services/${service.images[0]}`
                            : "/default-service.png";

                        const amount = (service?.price || 0) * (order.quantity || 1);

                        return (
                            <div className="col-md-4 mb-4" key={order._id}>
                                <div className="card shadow-sm border-0 h-100">

                                    {/* IMAGE */}
                                    <img
                                        src={image}
                                        alt={service?.name}
                                        className="card-img-top"
                                        style={{ height: "180px", objectFit: "cover" }}
                                    />

                                    <div className="card-body">

                                        {/* SERVICE NAME */}
                                        <h5 className="fw-bold mb-1">
                                            {service?.name || "Service"}
                                        </h5>

                                        {/* CATEGORY */}
                                        <p className="text-muted mb-2">
                                            {service?.category || "Category"}
                                        </p>

                                        {/* PROVIDER */}
                                        <p className="mb-2">
                                            <strong>Provider:</strong>{" "}
                                            {order.provider_id?.username || "N/A"}
                                        </p>

                                        {/* DATE + TIME INLINE */}
                                        <p className="mb-2">
                                            <strong>Schedule:</strong>{" "}
                                            {new Date(order.date).toLocaleDateString()} | {order.time}
                                        </p>

                                        {/* QUANTITY */}
                                        <p className="mb-2">
                                            <strong>Qty:</strong> {order.quantity || 1}
                                        </p>

                                        {/* AMOUNT */}
                                        <p className="mb-2">
                                            <strong>Amount:</strong>{" "}
                                            <span className="text-success fw-bold">
                                                Rs. {amount}
                                            </span>
                                        </p>

                                        {/* STATUS */}
                                        <span className={`badge ${getStatusBadge(order.status)}`}>
                                            {order.status}
                                        </span>

                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>

        </div>
    );
}

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getServiceBySlug } from "@/services/servicesApi";

export default function ServiceDetail() {
  const { category, slug } = useParams();
  const [service, setService] = useState(null);

  useEffect(() => {
    if (!category || !slug) return;

    const fetchData = async () => {
      const data = await getServiceBySlug(category, slug);
     setServices(data || []);
    };

    fetchData();
  }, [category, slug]);

  if (!service) return <p>Loading...</p>;

  return (
    <div className="container py-5">
      <h1>{service.name}</h1>
      <img src={service.images?.[0]} width="300" />
      <p>{service.description}</p>
      <h3>Rs {service.price}</h3>
    </div>
  );
}

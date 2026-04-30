import axiosInstance from "./axiosInstance";

export const getServices = async () => {
    const res = await axiosInstance.get("/services/public");
    return res.data;
};


export const getServicesByCategory = async (categorySlug) => {
    const res = await axiosInstance.get(`/services/category/${categorySlug}`);
    return res.data;
};

export const getServiceBySlug = async (categorySlug, slug) => {
    const res = await axiosInstance.get(`/services/${categorySlug}/${slug}`);
    return res.data;
};
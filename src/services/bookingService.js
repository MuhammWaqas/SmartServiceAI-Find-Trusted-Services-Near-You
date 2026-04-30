import axiosInstance from "./axiosInstance";

export const bookService = async (bookingData, token) => {
  const res = await axiosInstance.post("/bookings", bookingData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export const getUserOrders = async () => {
  const res = await axiosInstance.get("/bookings/my-orders");
  return res.data;
};


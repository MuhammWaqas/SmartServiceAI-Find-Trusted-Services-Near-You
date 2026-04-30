"use client";

import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { GoogleMap, Marker, useJsApiLoader, Autocomplete } from "@react-google-maps/api";
import { clearCart } from "@/redux/slice";
import { bookService } from "@/services/bookingService";

const mapContainerStyle = { width: "100%", height: "300px", borderRadius: "10px" };
const defaultCenter = { lat: 30.3753, lng: 69.3451 };

export default function CheckoutPage() {
  const { items, totalAmount } = useSelector((state) => state.cart);
  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  // Use a ref for the autocomplete instance
  const autocompleteRef = useRef(null);


  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: user?.email || "",
    phone: "", street: "", zip: "", city: "",
    date: "", time: "", paymentMethod: "cash"
  });

  const [location, setLocation] = useState(defaultCenter);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyBuBESc9Aw4gs-gTUkeUL5jUxRnnP22RPA", // Secure this in production!
    libraries: ["places"],
  });

  // --- Handle Autocomplete ---
  const onLoad = (autocomplete) => {
    autocompleteRef.current = autocomplete;
  };

  const onPlaceChanged = () => {
    if (autocompleteRef.current !== null) {
      const place = autocompleteRef.current.getPlace();
      if (place.geometry) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        const address = place.formatted_address;

        setLocation({ lat, lng });
        // Update the actual form state so validation passes
        setFormData(prev => ({ ...prev, street: address }));
      }
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // --- Fix: Get Current Location and update Form State ---
  const getCurrentLocation = () => {
    if (!navigator.geolocation) return alert("Geolocation not supported");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setLocation({ lat, lng });

        // Convert coordinates to a real address string
        if (window.google) {
          const geocoder = new window.google.maps.Geocoder();
          geocoder.geocode({ location: { lat, lng } }, (results, status) => {
            if (status === "OK" && results[0]) {
              // This replaces "Lat: 30..." with "Street Name, City, Pakistan"
              setFormData(prev => ({ ...prev, street: results[0].formatted_address }));
            }
          });
        }
      },
      (err) => alert("Location denied. Please enable GPS."),
      { enableHighAccuracy: true }
    );
  };

  const handleBooking = async () => {
    if (!formData.street || !formData.phone) {
      setError("Please fill in address and phone number.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Use the token from Redux (extracted via useSelector at the top of the component)
      if (!token) {
        setError("Session expired. Please login again.");
        router.push("/auth/login");
        return;
      }

      const payload = {
        ...formData,
        service_id: items[0]?._id,
        slug: items[0]?.slug || "booking",
        items,
        total_amount: totalAmount,
        address: formData.street,
        location: location,
      };

      // Pass the Redux token here
      await bookService(payload, token);

      dispatch(clearCart());
      router.push("/myorder");
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="container-xxl py-5 bg-primary hero-header">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 py-5 text-center">
            <h1 className="text-white">Checkout</h1>
          </div>
        </div>
      </div>

      {error && (
        <div className="container mt-3">
          <div className="alert alert-danger">{error}</div>
        </div>
      )}

      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-8">
            <div className="card shadow p-4">
              <h4 className="mb-4">Shipping & Service Details</h4>
              <div className="row g-3">
                <div className="col-md-6">
                  <input type="text" name="firstName" placeholder="First Name" className="form-control" onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <input type="text" name="lastName" placeholder="Last Name" className="form-control" onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <input type="email" name="email" value={formData.email} className="form-control" readOnly />
                </div>
                <div className="col-md-6">
                  <input type="text" name="phone" placeholder="Phone (e.g. 0300...)" className="form-control" onChange={handleInputChange} />
                </div>

                <div className="col-12">
                  {isLoaded ? (
                    <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
                      <input
                        type="text"
                        name="street"
                        className="form-control"
                        placeholder="Search street address..."
                        value={formData.street} // Controlled component
                        onChange={handleInputChange}
                      />
                    </Autocomplete>
                  ) : (
                    <input type="text" className="form-control" placeholder="Loading maps..." disabled />
                  )}
                </div>

                <div className="col-md-6">
                  <input type="text" name="city" placeholder="City" className="form-control" onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <input type="text" name="zip" placeholder="Zip Code" className="form-control" onChange={handleInputChange} />
                </div>
              </div>

              <h5 className="mt-4">Schedule</h5>
              <div className="row mb-3">
                <div className="col-md-6"><input type="date" name="date" className="form-control" onChange={handleInputChange} /></div>
                <div className="col-md-6"><input type="time" name="time" className="form-control" onChange={handleInputChange} /></div>
              </div>

              <button type="button" className="btn btn-outline-primary mb-3 w-100" onClick={getCurrentLocation}>
                📍 Use Current Location
              </button>

              <div className="mt-2">
                <h6>Confirm Location on Map</h6>
                {isLoaded && (
                  <GoogleMap
                    mapContainerStyle={mapContainerStyle}
                    center={location}
                    zoom={15}
                    onClick={(e) => {
                      const newLoc = { lat: e.latLng.lat(), lng: e.latLng.lng() };
                      setLocation(newLoc);
                    }}
                  >
                    <Marker position={location} draggable={true} onDragEnd={(e) => setLocation({ lat: e.latLng.lat(), lng: e.latLng.lng() })} />
                  </GoogleMap>
                )}
              </div>

              <button className="btn btn-success w-100 mt-4 py-3" onClick={handleBooking} disabled={loading}>
                {loading ? "Processing..." : `Confirm & Pay PKR ${totalAmount}`}
              </button>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow p-3">
              <h5>Order Summary</h5>
              {items.map((item) => (
                <div key={item._id} className="d-flex justify-content-between border-bottom py-2">
                  <span>{item.name}</span>
                  <span>PKR {item.price}</span>
                </div>
              ))}
              <div className="d-flex justify-content-between mt-3 font-weight-bold">
                <strong>Total</strong>
                <strong>PKR {totalAmount}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
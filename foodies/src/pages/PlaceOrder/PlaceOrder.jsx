import React, { useContext, useState } from "react";
import "./PlaceOrder.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import { calculateCartTotals } from "../../utils/CartUtils";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  createOrder,
  verifyPayment,
  deleteOrder,
  clearCart,
} from "../../service/orderService";
import { RAZORPAY_KEY } from "../../utils/Constants";

const PlaceOrder = () => {
  const navigate = useNavigate();
  const { foodList, quantities, token } = useContext(StoreContext);

  const cartItems = foodList.filter((food) => quantities[food.id] > 0);
  const { subTotal, shippingCharge, tax, total } = calculateCartTotals(
    cartItems,
    quantities
  );

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    phone: "",
    email: "",
    zip: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // 🔹 Razorpay Payment
  const initiateRazorpayPayment = (order) => {
    console.log("🟩 Initiating Razorpay Payment with order:", order);

    const amountInPaise = Math.round(order.amount * 100);

    const options = {
      key: RAZORPAY_KEY,
      amount: amountInPaise,
      currency: "INR",
      name: "Foodies",
      description: "Food Order Payment",
      order_id: order.razorpayOrderId,
      handler: async (razorpayResponse) => {
        console.log("🟢 Razorpay Response received:", razorpayResponse);
        try {
          console.log("🟨 Sending payment verification payload:", {
            razorpayOrderId: razorpayResponse.razorpay_order_id,
            razorpayPaymentId: razorpayResponse.razorpay_payment_id,
            razorpaySignature: razorpayResponse.razorpay_signature,
          });

          await verifyPayment(razorpayResponse, token);
          toast.success("Payment successful ✅");

          console.log("🧹 Clearing cart after payment success...");
          await clearCart(token);
          navigate("/");
        } catch (error) {
          console.error("❌ Payment verification failed:", error);

          const status = error.response?.status;
          toast.error(
            status === 403
              ? "Verification failed (server permission issue)"
              : status === 404
              ? "Order not found. Contact support."
              : "Payment verification failed. Try again."
          );
          navigate("/myOrders");
        }
      },
      prefill: {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        contact: data.phone,
      },
      theme: { color: "#3399cc" },
      modal: {
        ondismiss: async () => {
          console.warn("⚠️ Payment popup closed by user");
          if (order.id) {
            console.log("🗑️ Deleting pending order:", order.id);
            await deleteOrder(order.id, token);
          }
          toast.error("Payment cancelled ❌");
        },
      },
    };

    console.log("🟦 Razorpay Options object:", options);
    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  // 🔹 Form Submission
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!token) {
      toast.error("Please log in to place an order");
      navigate("/login");
      return;
    }

    setIsSubmitting(true);
    const amountInRupees = parseFloat(total.toFixed(2));

    if (amountInRupees < 1) {
      toast.error("Order amount must be at least 1 INR");
      setIsSubmitting(false);
      return;
    }

    const orderData = {
      userAddress: `${data.firstName} ${data.lastName}, ${data.address}, ${data.city}, ${data.state}, ${data.zip}`,
      phoneNumber: data.phone,
      email: data.email,
      orderedItems: cartItems.map((item) => ({
        foodId: item.id,
        quantity: quantities[item.id],
        price: item.price * quantities[item.id],
        category: item.category,
        name: item.name,
        imageUrl: item.imageUrl,
        description: item.description,
      })),
      amount: amountInRupees,
      orderStatus: "Preparing",
    };

    console.log("🟧 Sending order creation payload:", orderData);

    try {
      const response = await createOrder(orderData, token);
      console.log("🟩 Backend order creation response:", response);

      if (response.status === 201 && response.data.razorpayOrderId) {
        initiateRazorpayPayment(response.data);
      } else {
        console.error("🚫 Unexpected order response:", response);
        toast.error("Error placing order");
      }
    } catch (error) {
      console.error("❌ Order creation failed:", error);
      const status = error.response?.status;
      if (status === 403) {
        toast.error("Auth failed—log in again");
        navigate("/login");
      } else if (status === 400) {
        toast.error("Invalid order data. Please check your cart and try again.");
      } else {
        toast.error("Error placing order");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- JSX ---
  return (
    <div className="container mt-4">
      <div className="py-5 text-center">
        <img
          className="d-block mx-auto"
          src={assets.logo}
          alt="Foodies Logo"
          width="72"
          height="72"
        />
      </div>

      <div className="row">
        {/* Cart Summary */}
        <div className="col-md-4 order-md-2 mb-4">
          <h4 className="d-flex justify-content-between align-items-center mb-3">
            <span className="text-muted">Your cart</span>
            <span className="badge badge-secondary badge-pill">
              {cartItems.length}
            </span>
          </h4>
          <ul className="list-group mb-3">
            {cartItems.map((food) => (
              <li
                key={food.id}
                className="list-group-item d-flex justify-content-between"
              >
                <div>
                  <h6 className="my-0">{food.name}</h6>
                  <small className="text-muted">
                    Quantity: {quantities[food.id]}
                  </small>
                </div>
                <span className="text-muted">
                  ₹{food.price * quantities[food.id]}
                </span>
              </li>
            ))}
            <li className="list-group-item d-flex justify-content-between">
              <div>
                <h6 className="my-0">Shipping Charges</h6>
              </div>
              <span className="text-muted">₹{shippingCharge.toFixed(2)}</span>
            </li>
            <li className="list-group-item d-flex justify-content-between">
              <div>
                <h6 className="my-0">Tax</h6>
              </div>
              <span className="text-muted">₹{tax.toFixed(2)}</span>
            </li>
            <li className="list-group-item d-flex justify-content-between">
              <span>Total (INR)</span>
              <strong>₹{total.toFixed(2)}</strong>
            </li>
          </ul>
        </div>

        {/* Billing Form */}
        <div className="col-md-8 order-md-1">
          <h4 className="mb-3">Billing address</h4>
          <form onSubmit={onSubmitHandler} noValidate>
            {/* Name Fields */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="firstName">First name</label>
                <input
                  type="text"
                  className="form-control"
                  id="firstName"
                  placeholder="John"
                  value={data.firstName}
                  onChange={handleChange}
                  name="firstName"
                  required
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="lastName">Last name</label>
                <input
                  type="text"
                  className="form-control"
                  id="lastName"
                  placeholder="Doe"
                  value={data.lastName}
                  onChange={handleChange}
                  name="lastName"
                  required
                />
              </div>
            </div>

            {/* Email + Phone */}
            <div className="mb-3">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="you@example.com"
                value={data.email}
                onChange={handleChange}
                name="email"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                id="phone"
                placeholder="1234567890"
                value={data.phone}
                onChange={handleChange}
                name="phone"
                required
              />
            </div>

            {/* Address */}
            <div className="mb-3">
              <label htmlFor="address">Address</label>
              <input
                type="text"
                className="form-control"
                id="address"
                placeholder="1234 Main St"
                value={data.address}
                onChange={handleChange}
                name="address"
                required
              />
            </div>

            {/* City/State/Zip */}
            <div className="row">
              <div className="col-md-5 mb-3">
                <label htmlFor="state">State</label>
                <select
                  className="custom-select d-block w-100"
                  id="state"
                  value={data.state}
                  onChange={handleChange}
                  name="state"
                  required
                >
                  <option value="">Choose...</option>
                  <option value="Maharashtra">Maharashtra</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label htmlFor="city">City</label>
                <select
                  className="custom-select d-block w-100"
                  id="city"
                  value={data.city}
                  onChange={handleChange}
                  name="city"
                  required
                >
                  <option value="">Choose...</option>
                  <option value="Mumbai">Mumbai</option>
                </select>
              </div>
              <div className="col-md-3 mb-3">
                <label htmlFor="zip">Zip</label>
                <input
                  type="text"
                  className="form-control"
                  id="zip"
                  placeholder="410210"
                  value={data.zip}
                  onChange={handleChange}
                  name="zip"
                  required
                />
              </div>
            </div>

            <hr className="mb-4" />
            <button
              className="btn btn-primary btn-lg btn-block"
              type="submit"
              disabled={cartItems.length === 0 || isSubmitting}
            >
              {isSubmitting ? "Processing..." : "Continue to checkout"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;

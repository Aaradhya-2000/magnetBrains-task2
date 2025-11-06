import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Table from "react-bootstrap/Table";
import { FaCirclePlus, FaCircleMinus } from "react-icons/fa6";
import { proIncrement, proDecrement } from "./cartSlice";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { Modal, Button, Form } from "react-bootstrap";

const fetchClientSecret = async (amount) => {
  const response = await fetch("http://localhost:3333/api/payment/create-payment-intent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount }),
  });
  const data = await response.json();
  return data.clientSecret;
};

const CartData = () => {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.items);

  const [email, setEmail] = useState(""); // State to hold the email
  const [showModal, setShowModal] = useState(false); // State to handle modal visibility

  const totalPrice = cartItems.reduce((acc, item) => acc + item.qnty * item.price, 0);

  // Handle the modal close and show
  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  // Handle email input change
  const handleEmailChange = (e) => setEmail(e.target.value);

  // Handle email submission
  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter your email address.");
      return;
    }
    // Close the modal and proceed with payment
    setShowModal(false);
    handlePay();
  };

  const handlePay = async () => {
    if (!stripe || !elements) return;

    const totalAmount = Math.round(totalPrice * 100); // convert dollars → cents
    const clientSecret = await fetchClientSecret(totalAmount);

    if (!clientSecret) {
      alert("Unable to start payment. Please try again.");
      return;
    }

    const cardElement = elements.getElement(CardElement);
    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: { card: cardElement },
    });

    if (error) {
      console.error("❌ Payment failed:", error.message);
      alert(error.message);
    } else if (paymentIntent.status === "succeeded") {
      console.log("✅ Payment successful!");
      window.location.href = "http://localhost:5173/success";
    }
  };

  return (
    <div>
      <h2>Cart Items:</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total Price</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item, i) => (
            <tr key={item.id}>
              <th>{i + 1}</th>
              <td>{item.name}</td>
              <td>{item.description}</td>
              <td>${item.price}</td>
              <td>
                <FaCircleMinus
                  onClick={() => item.qnty > 1 && dispatch(proDecrement({ id: item.id }))} />
                {item.qnty}
                <FaCirclePlus onClick={() => dispatch(proIncrement({ id: item.id }))} />
              </td>
              <td>${(item.qnty * item.price).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <div>
        <h4>Total: ${totalPrice.toFixed(2)}</h4>
      </div>

      {/* Pay Now Button */}
      <button onClick={handleShow} disabled={!stripe}>
        Pay ${totalPrice.toFixed(2)}
      </button>

      {/* Modal for Email Input */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Enter Your Email</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleEmailSubmit}>
            <Form.Group controlId="formEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={handleEmailChange}
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              Proceed to Payment
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Card Payment Form */}
      <form onSubmit={(e) => e.preventDefault()}>
        <div style={{ margin: "20px 0" }}>
          <CardElement />
        </div>
      </form>
    </div>
  );
};

export default CartData;

import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Button } from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";

export const Checkout: React.FC = () => {
  const { items, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState<"form" | "success">("form");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep("success");
      clearCart();
    }, 1500);
  };

  if (step === "success") {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center max-w-lg mx-auto px-4 text-center">
        <CheckCircle size={64} className="text-green-600 mb-6" />
        <h1 className="text-3xl font-serif font-bold text-coffee-900 mb-4">
          Order Confirmed!
        </h1>
        <p className="text-coffee-600 mb-8">
          Thank you for your purchase. Your order number is{" "}
          <span className="font-bold">#FV-99210</span>. We have emailed your
          receipt.
        </p>
        <div className="space-y-3 w-full">
          <Link to="/profile">
            <Button fullWidth variant="outline">
              View Order
            </Button>
          </Link>
          <Link to="/">
            <Button fullWidth>Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="mb-4">Your cart is empty.</p>
        <Link to="/products">
          <Button>Go Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
        {/* Left Column: Form */}
        <section className="lg:col-span-7">
          <h2 className="text-2xl font-serif font-bold text-coffee-900 mb-8">
            Checkout
          </h2>

          <form
            id="checkout-form"
            onSubmit={handlePlaceOrder}
            className="space-y-8"
          >
            {/* Contact */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-coffee-100">
              <h3 className="text-lg font-medium text-coffee-900 mb-4">
                Contact Information
              </h3>
              <div className="space-y-4">
                <input
                  type="email"
                  placeholder="Email address"
                  required
                  className="w-full px-4 py-2 border border-coffee-200 rounded focus:ring-1 focus:ring-coffee-500 outline-none"
                />
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="newsletter"
                    className="rounded text-coffee-600 focus:ring-coffee-500"
                  />
                  <label
                    htmlFor="newsletter"
                    className="text-sm text-coffee-600"
                  >
                    Email me with news and offers
                  </label>
                </div>
              </div>
            </div>

            {/* Shipping */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-coffee-100">
              <h3 className="text-lg font-medium text-coffee-900 mb-4">
                Shipping Address
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First name"
                  required
                  className="w-full px-4 py-2 border border-coffee-200 rounded focus:ring-1 focus:ring-coffee-500 outline-none"
                />
                <input
                  type="text"
                  placeholder="Last name"
                  required
                  className="w-full px-4 py-2 border border-coffee-200 rounded focus:ring-1 focus:ring-coffee-500 outline-none"
                />
                <input
                  type="text"
                  placeholder="Address"
                  required
                  className="w-full md:col-span-2 px-4 py-2 border border-coffee-200 rounded focus:ring-1 focus:ring-coffee-500 outline-none"
                />
                <input
                  type="text"
                  placeholder="Apartment, suite, etc."
                  className="w-full md:col-span-2 px-4 py-2 border border-coffee-200 rounded focus:ring-1 focus:ring-coffee-500 outline-none"
                />
                <input
                  type="text"
                  placeholder="City"
                  required
                  className="w-full px-4 py-2 border border-coffee-200 rounded focus:ring-1 focus:ring-coffee-500 outline-none"
                />
                <input
                  type="text"
                  placeholder="Postal code"
                  required
                  className="w-full px-4 py-2 border border-coffee-200 rounded focus:ring-1 focus:ring-coffee-500 outline-none"
                />
              </div>
            </div>

            {/* Payment (Mock) */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-coffee-100">
              <h3 className="text-lg font-medium text-coffee-900 mb-4">
                Payment
              </h3>
              <div className="space-y-3">
                <div className="flex items-center p-4 border border-coffee-200 rounded bg-coffee-50">
                  <input
                    type="radio"
                    checked
                    readOnly
                    className="h-4 w-4 text-coffee-600 focus:ring-coffee-500 border-gray-300"
                  />
                  <span className="ml-3 text-sm font-medium text-coffee-900">
                    Credit Card (Mock - No charge)
                  </span>
                </div>
                <div className="p-4 border border-coffee-200 rounded opacity-50 cursor-not-allowed">
                  <span className="text-sm text-coffee-500">
                    PayPal (Coming Soon)
                  </span>
                </div>
              </div>
            </div>
          </form>
        </section>

        {/* Right Column: Order Summary */}
        <section className="lg:col-span-5 mt-10 lg:mt-0">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-coffee-100 sticky top-24">
            <h3 className="text-lg font-medium text-coffee-900 mb-6">
              Order Summary
            </h3>
            <ul className="space-y-4 mb-6 max-h-64 overflow-auto pr-2">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.selectedSize}`}
                  className="flex py-2"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="h-16 w-16 object-cover rounded border border-coffee-100"
                  />
                  <div className="ml-4 flex-1">
                    <div className="flex justify-between font-medium text-sm text-coffee-900">
                      <span>{item.title}</span>
                      <span>
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-coffee-500 mt-1">
                      {item.selectedColor} / {item.selectedSize} (x
                      {item.quantity})
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-coffee-100 pt-4 space-y-2">
              <div className="flex justify-between text-sm text-coffee-600">
                <span>Subtotal</span>
                <span>₹{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-coffee-600">
                <span>Shipping</span>
                <span>Calculated at next step</span>
              </div>
            </div>

            <div className="border-t border-coffee-100 pt-4 mt-4 flex justify-between items-center mb-6">
              <span className="text-lg font-bold text-coffee-900">Total</span>
              <span className="text-lg font-bold text-coffee-900">
                ₹{cartTotal.toLocaleString()}
              </span>
            </div>

            <Button
              fullWidth
              size="lg"
              type="submit"
              form="checkout-form"
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : "Pay Now"}
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

import React from "react";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { Button } from "./Button";
import { useNavigate } from "react-router-dom";

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    items,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-0 sm:pl-10">
        <div className="w-full max-w-md transform transition-transform duration-300 ease-in-out bg-cream shadow-2xl flex flex-col h-full border-l border-coffee-100">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-6 border-b border-coffee-100 bg-white/50">
            <h2 className="text-xl font-serif font-bold text-coffee-900">
              Shopping Cart ({items.length})
            </h2>
            <button
              type="button"
              className="text-coffee-400 hover:text-coffee-900 transition-colors p-2 rounded-full hover:bg-coffee-50"
              onClick={() => setIsCartOpen(false)}
            >
              <X size={24} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
                <div className="h-24 w-24 bg-coffee-50 rounded-full flex items-center justify-center text-coffee-300 mb-2">
                  <ShoppingBag size={48} />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-medium text-coffee-900 mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-coffee-500 max-w-xs mx-auto">
                    Looks like you haven't added anything to your cart yet.
                    Explore our latest collections.
                  </p>
                </div>
                <Button
                  size="lg"
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate("/products");
                  }}
                  className="min-w-[200px]"
                >
                  Start Shopping
                </Button>
              </div>
            ) : (
              <ul className="space-y-6">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.selectedSize}-${item.selectedColor}`}
                    className="flex py-2 group"
                  >
                    <div className="h-28 w-24 flex-shrink-0 overflow-hidden rounded-md border border-coffee-100 bg-white">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="ml-4 flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex justify-between text-base font-medium text-coffee-900">
                          <h3 className="line-clamp-1">{item.title}</h3>
                          <p className="ml-4 font-serif">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                        <p className="mt-1 text-sm text-coffee-500">
                          {item.selectedColor} | Size: {item.selectedSize}
                        </p>
                      </div>
                      <div className="flex flex-1 items-end justify-between text-sm">
                        <div className="flex items-center border border-coffee-200 rounded-md bg-white">
                          <button
                            className="p-1.5 hover:bg-coffee-50 text-coffee-600 transition-colors"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.selectedSize,
                                item.selectedColor,
                                -1
                              )
                            }
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-2 text-coffee-900 font-medium min-w-[1.5rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            className="p-1.5 hover:bg-coffee-50 text-coffee-600 transition-colors"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.selectedSize,
                                item.selectedColor,
                                1
                              )
                            }
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          className="font-medium text-coffee-400 hover:text-red-500 transition-colors p-1"
                          onClick={() =>
                            removeFromCart(
                              item.productId,
                              item.selectedSize,
                              item.selectedColor
                            )
                          }
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-coffee-100 px-6 py-6 bg-white">
              <div className="flex justify-between text-base font-medium text-coffee-900 mb-2">
                <p>Subtotal</p>
                <p className="font-serif text-lg">
                  ₹{cartTotal.toLocaleString()}
                </p>
              </div>
              <p className="mt-0.5 text-sm text-coffee-500 mb-6">
                Shipping and taxes calculated at checkout.
              </p>
              <div className="space-y-3">
                <Button
                  fullWidth
                  size="lg"
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate("/checkout");
                  }}
                >
                  Checkout
                </Button>
                <Button
                  fullWidth
                  variant="outline"
                  onClick={() => setIsCartOpen(false)}
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

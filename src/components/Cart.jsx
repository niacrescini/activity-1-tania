import React from 'react';

const Cart = ({ cartItems, onRemoveFromCart}) => {
  

    return (
        <div className="bg-white rounded-lg shadow-md p-6 border-2 border-green-800 sticky top-6">
            <h2 className= " text-2xl font-bold text-[#526600] mb-4"> Add to Cart</h2>

            
            {cartItems.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                    <p>Your cart is empty</p>
                    </div>
            ):(
                <div className="space-y-3 max-h-96 overflow-y-auto">
                    {cartItems.map(item => (
                        <div key={item.id} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                            <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded border-2 border-yellow-300"/>
                            <div  className="flex-1">
                                <h4 className="font-semibold text-gray-800">{item.name}</h4>
                                <p className="text-sm text-gray-600">${item.price} x {item.quantity}</p>
                                <p className="text-sm font-bold text-green-600">
                                    Subtotal: ${(item.price * item.quantity).toFixed(2)}

                                </p>
                            </div>
                            <button 
                            onClick={() => onRemoveFromCart(item.id)}
                            className="px-3 py-1 bg-red-600 hover:bg-red-400 text-white rounded-lg font-semibold transition-colors text-sm">

                            Remove 
                            </button>
                        </div>
                    ))}
                    </div>
            )}
            
        </div>
    )
    };
export default Cart;
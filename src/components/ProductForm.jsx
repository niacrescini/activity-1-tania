import React from 'react'

const ProductForm = ({ formData, onInputChange, onSubmit, isEditing, onCancel}) => {
    return (
        <div className=" bg--50 rounded-lg shadow-md p-6 mb-8 border-2 border-[#00663c]">
            <h2 className="text-2xl font-bold text-[#bdb76b] mb-4">
                {isEditing ? 'Edit Product' : 'Add New Product'}
            </h2>

            <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="  block text-sm font-medium text-white mb-1 ">
                            Product Name
                        </label>
                        <input 
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={onInputChange}
                            placeholder="Enter product name"
                            className="w-full bg-white px-4 py-2 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-400 hover:border-green-600" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-white mb-1">
                            Price
                        </label>
                        <input 
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={onInputChange}
                            placeholder="Enter price"
                            step="0.01"
                            className="w-full bg-white px-4 py-2 border-2  border-green-200 rounded-lg focus:outline-none hover:border-green-500"/>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-white mb-1">
                            Image URL
                        </label>
                        <input
                            type="text"
                            name="image"
                            value={formData.image}
                            onChange={onInputChange}
                            placeholder="Enter image URL"
                            className="w-full bg-white px-4 py-2 border-2 border-green-200 rounded-lg focus:outline-none hover:border-green-400"/>
                    </div>
                                        <div className="flex gap-2">
                                            <button
                                                type="submit"
                                                className="flex justify-center bg-yellow-50 hover:bg-[#6b8e23] text-[#000000] px-6 py-2 rounded-lg font-semibold transition-colors shadow-md">
                                                {isEditing ? 'Update Product': 'Submit'}
                                            </button>
                    
                                            {isEditing && (
                                                <button
                                                    type="button"
                                                    onClick={onCancel}
                                                    className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                                                    Cancel
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </form>
                            </div>
                        )
                    }
                    
                    export default ProductForm;
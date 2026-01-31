import { useState } from "react";
import ProductForm from "./components/ProductForm.jsx";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx"
const App = () => {

  
    const [products, setProducts] = useState([
      
    ]);

    const [formData, setFormData] = useState({
      name: "",
      price: "",
      image: "",
    });

    const [editingId, setEditingId] = useState(null);

    const [cartItems, setCartItems] = useState([]);


    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

 const handleSubmit = (e) => {
   e.preventDefault();

   if (!formData.name || !formData.price || !formData.image) {
     alert("Please fill in all boxes");
     return;
   }

   if (editingId) {
     setProducts((prev) =>
       prev.map((product) =>
         product.id === editingId
           ? {
               ...product,
               name: formData.name,
               price: parseFloat(formData.price),
               image: formData.image,
             }
           : product,
       ),
     );
     setEditingId(null);
   } else {
     const newProduct = {
       id: Date.now(),
       name: formData.name,
       price: parseFloat(formData.price),
       image: formData.image,
     };
     setProducts((prev) => [...prev, newProduct]);
   }
   setFormData({ name: "", price: "", image: "" });
 };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      image: product.image,
    });
    setEditingId(product.id);
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: "", price: "", image: "" });
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);

      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  
  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };
  
  return (
    <div className="min-h-screen bg-lime-950">
      <div className="container mx-auto px-4 py-8">
      

        <ProductForm
          formData={formData}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          isEditing={editingId !== null}
          onCancel={handleCancel}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-[#BDB76B] mb-4">
             PRODUCTS
             {products.lenght}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  productNumber={index + 1}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>

            {products.length === 0 && (
              <div className="text center py-12 bg-yellow-50 rounded-lg border-2 border-[#00663c]">
                <p className="text gray-300 text-lg ">
      
                  No products yet. Please add your first product
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <Cart
              cartItems={cartItems}
              onRemoveFromCart={handleRemoveFromCart}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default App;

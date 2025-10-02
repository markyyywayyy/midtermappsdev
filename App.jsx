import { useState, useEffect } from "react";
import header from "./components/Header";
import searchandfilters from "./components/SearchandFilters";
import productgrid from "./components/Productgrid";
import productmodal from "./components/ProductModal";
import cartdrawer from "./components/CartDrawer";
import checkoutmodal from "./components/CheckoutModal";
import "./app.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    priceMin: "",
    priceMax: "",
    sort: "",
  });

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // ✅ FULL FILTER FEATURE APPLIED HERE
  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(filters.search.toLowerCase())
    )
    .filter((product) =>
      filters.category ? product.category === filters.category : true
    )
    .filter((product) =>
      filters.priceMin ? product.price >= parseFloat(filters.priceMin) : true
    )
    .filter((product) =>
      filters.priceMax ? product.price <= parseFloat(filters.priceMax) : true
    )
    .sort((a, b) => {
      if (filters.sort === "price-asc") return a.price - b.price;
      if (filters.sort === "price-desc") return b.price - a.price;
      return 0;
    });

  // ✅ PAGINATION STATE
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    alert("✅ Added to cart!");
  };

  const handleBuyNow = (product) => {
    alert(`✅ Successful purchase of ${product.name}!`);
  };

  const handleOpenCart = () => setCartOpen(true);
  const handleCloseCart = () => setCartOpen(false);

  useEffect(() => {
    const sampleProducts = [
      { id: 1, 
        name: "Yellow Green Jacket", 
        price: 1500, 
        category: "Clothing", 
        image: "1.jpg"
       },
      { id: 2, name: "Dark Green Sweater", price: 700, category: "Clothing", image: "2.jpg" },
      { id: 3, name: "Green Polo", price: 500, category: "Clothing", image: "3.jpg" },
      { id: 4, name: "Dark Green Polo", price: 500, category: "Clothing", image: "4.jpg" },
      { id: 5, name: "Aqua Polo", price: 500, category: "Clothing", image: "5.jpg" },
      { id: 6, name: "Nike Sneakers shoes", price: 850, category: "Shoes", image: "6.webp" },
      { id: 7, name: "New Balance shoes", price: 1500, category: "Shoes", image: "7.jpg" },
      { id: 8, name: "Under Armor shoes", price: 1600, category: "Shoes", image: "8.jpg" },
      { id: 9, name: "White Blue Sneakers shoes", price: 850, category: "Shoes", image: "9.jpg" },
      { id: 10, name: "White Sneakers Shoes", price: 850, category: "Shoes", image: "10.webp" },
      { id: 11, name: "Vintage Jeans Men", price: 550, category: "Clothing", image: "jeans 11.webp" },
      { id: 12, name: "Gray Denim Jeans", price: 450, category: "Clothing", image: "12.jpg" },
      { id: 13, name: "Jeans Gr140", price: 400, category: "Clothing", image: "13.jpg" },
      { id: 14, name: "Public Baggy Jeans", price: 600, category: "Clothing", image: "14.jpg" },
      { id: 15, name: "Gray Jeans", price: 450, category: "Clothing", image: "15.jpg" },
 { id: 16, name: "Blue Jeans", price: 400, category: "Clothing", image: "16.webp" }
    ];

    setProducts(sampleProducts);
    setCategories(["Shoes", "Clothing",]);
  }, []);

  return (
    <div>
      <Header
        cartCount={cart.length}
        onOpenCart={handleOpenCart}
        onSearch={(text) => setFilters((prev) => ({ ...prev, search: text }))}
      />

      <SearchAndFilters filters={filters} setFilters={setFilters} categories={categories} />

      <ProductGrid
        products={currentProducts}  // ✅ Show paginated products
        onProductClick={setSelectedProduct}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <CartDrawer
  open={cartOpen}
  onClose={() => setCartOpen(false)}
  cartItems={cart}
  onRemove={(id) => setCart(prev => prev.filter(item => item.id !== id))}
  onCheckout={() => {
    setCartOpen(false);
    setCheckoutOpen(true);
  }}
/>

<CheckoutModal
  open={checkoutOpen}
  onClose={() => setCheckoutOpen(false)}
  cartItems={cart.map(item => ({
      ...item,
      title: item.name,          // ✅ Rename for consistency
      qty: item.qty || 1         // ✅ Default qty = 1 if not present
  }))}
  onConfirm={() => {
    alert("🎉 Order placed successfully!");
    setCart([]);
    setCheckoutOpen(false);
  }}
/>


    </div>
  );
}
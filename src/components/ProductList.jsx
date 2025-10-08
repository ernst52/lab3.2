import React, { useState } from "react";
import PropTypes from "prop-types";
import ProductCard from "./ProductCard";
import "./ProductList.css";

function ProductList({ products, categories, onAddToCart, onViewDetails }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  // กรองสินค้าตามหมวดหมู่ + search
  let filteredProducts = products.filter(
    (product) =>
      (selectedCategory === "all" || product.category === selectedCategory) &&
      (product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // sorting
  if (sortBy === "name-asc") filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === "name-desc") filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
  if (sortBy === "price-asc") filteredProducts.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filteredProducts.sort((a, b) => b.price - a.price);
  if (sortBy === "rating-asc") filteredProducts.sort((a, b) => a.rating - b.rating);
  if (sortBy === "rating-desc") filteredProducts.sort((a, b) => b.rating - a.rating);

  return (
    <div className="product-list-container">
      {/* Header */}
      <div className="header">
        <h1>🛍️ ร้านค้าออนไลน์</h1>
        <p>Lab 3.2 - การสร้าง Components และ Props</p>
      </div>

      {/* Simple Category Filter */}
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <label htmlFor="category-select">หมวดหมู่: </label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: "5px", fontSize: "16px" }}
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {/* Challenge 3 - Search & Sort */}
      <div style={{ marginBottom: "15px", textAlign: "center" }}>
        <input
          type="text"
          placeholder="ค้นหาสินค้า..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ padding: "5px 10px", fontSize: "16px", width: "250px" }}
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{ padding: "5px 10px", fontSize: "16px", marginLeft: "10px" }}
        >
          <option value="default">เรียงลำดับ</option>
          <option value="name-asc">ชื่อ A-Z</option>
          <option value="name-desc">ชื่อ Z-A</option>
          <option value="price-asc">ราคาต่ำ→สูง</option>
          <option value="price-desc">ราคาสูง→ต่ำ</option>
          <option value="rating-desc">Rating สูง→ต่ำ</option>
          <option value="rating-asc">Rating ต่ำ→สูง</option>
        </select>
      </div>

      {/* Products Display */}
      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </div>
  );
}

ProductList.propTypes = {
  products: PropTypes.array.isRequired,
  categories: PropTypes.array.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
};

export default ProductList;

import { useDispatch, useSelector } from "react-redux";
import './Veg.css'; // Reusing Veg.css for consistent styling
import { AddToCart } from "./store";
import { useState, useRef, useEffect } from "react";
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";

function NonVeg() {
  const dispatch = useDispatch();
  const nonvegproducts = useSelector(globalState => globalState.products.nonveg);

  const priceRanges = [
    { label: "Below ₹100", min: 0, max: 100 },
    { label: "₹101 - ₹200", min: 101, max: 200 },
    { label: "₹201 - ₹300", min: 201, max: 300 },
    { label: "₹301 - ₹400", min: 301, max: 400 },
    { label: "₹401 - ₹500", min: 401, max: 500 },
    { label: "₹501 - ₹600", min: 501, max: 600 },
    { label: "Above ₹601", min: 601, max: Infinity }
  ];

  const [selectedRanges, setSelectedRanges] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  const handleRangeChange = (range) => {
    const exists = selectedRanges.find(r => r.label === range.label);
    if (exists) {
      setSelectedRanges(selectedRanges.filter(r => r.label !== range.label));
    } else {
      setSelectedRanges([...selectedRanges, range]);
    }
  };

  const clearAllFilters = () => {
    setSelectedRanges([]);
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredProducts = selectedRanges.length === 0
    ? nonvegproducts
    : nonvegproducts.filter(product =>
        selectedRanges.some(range => product.price >= range.min && product.price <= range.max)
      );

  const productListItems = filteredProducts.map((product, index) => (
    <li key={index}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price} Rs</p>
      <button onClick={() => {
        dispatch(AddToCart(product));
        toast.success('Item added to cart');
      }}>
        Add to Cart
      </button>
    </li>
  ));

  return (
    <>
      <h1 style={{ textAlign: "center", color: 'green' }}>Non-Veg Items</h1>

      <div className="container">
        <ToastContainer position="top-right" autoClose={3000} />

        {/* Sidebar */}
        <div className="sidebar">


          <div className="dropdown" ref={dropdownRef} style={{ marginTop: '10px' }}>
            <button
              className="dropdown-btn"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              Select Price Range {dropdownOpen ? "▲" : "▼"}
            </button>

            {dropdownOpen && (
              <div className="dropdown-content">
                {priceRanges.map((range, idx) => (
                  <label key={idx} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={selectedRanges.some(r => r.label === range.label)}
                      onChange={() => handleRangeChange(range)}
                    />
                    {range.label}
                  </label>
                ))}

                {selectedRanges.length > 0 && (
                  <button className="clear-button" onClick={clearAllFilters}>
                    Clear All
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Show selected filters */}
          {selectedRanges.length > 0 && (
            <ul className="selected-filters-list" style={{ marginTop: '15px' }}>
              {selectedRanges.map((range, idx) => (
                <li key={idx} className="selected-filter-item">
                  ✅ {range.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Product List */}
        <div className="product-list">
          <ol>
            {productListItems}
          </ol>
        </div>
      </div>
    </>
  );
}

export default NonVeg;

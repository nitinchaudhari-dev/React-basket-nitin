import { useDispatch, useSelector } from "react-redux";
import './Veg.css'; // Make sure CSS supports dropdown styling
import { AddToCart } from "./store";
import { useState, useRef, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

function Veg() {
  const dispatch = useDispatch();

  const vegproducts = useSelector(globalState => globalState.products.veg);

  // Price ranges
  const priceRanges = [
    { label: "Below ₹20", min: 0, max: 20 },
    { label: "₹21 - ₹30", min: 21, max: 30 },
    { label: "₹31 - ₹40", min: 31, max: 40 },
    { label: "₹41 - ₹50", min: 41, max: 50 },
    { label: "₹51 - ₹60", min: 51, max: 60 },
    { label: "₹61 - ₹70", min: 61, max: 70 },
    { label: "Above ₹71", min: 71, max: Infinity }
  ];

  const [selectedRanges, setSelectedRanges] = useState([]);

  // Dropdown open/close state
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Ref for dropdown to handle outside clicks
  const dropdownRef = useRef();

  // Toggle checkbox selection
  const handleCheckboxChange = (range) => {
    const exists = selectedRanges.find(r => r.label === range.label);
    if (exists) {
      setSelectedRanges(selectedRanges.filter(r => r.label !== range.label));
    } else {
      setSelectedRanges([...selectedRanges, range]);
    }
  };

  // Clear all filters
  const clearAllFilters = () => {
    setSelectedRanges([]);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter products based on selected price ranges
  const filteredProducts = selectedRanges.length === 0
    ? vegproducts
    : vegproducts.filter(product =>
        selectedRanges.some(range => product.price >= range.min && product.price <= range.max)
      );

  const vegListItems = filteredProducts.map((product, index) => (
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
      <h1 style={{ textAlign: "center", color: 'green' }}>Veg Items</h1>

      <div className="container">
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="sidebar">
         

          <div className="dropdown" ref={dropdownRef}>
            <button className="dropdown-btn" onClick={() => setDropdownOpen(!dropdownOpen)}>
              Select Price Range {dropdownOpen ? "▲" : "▼"}
            </button>

            {dropdownOpen && (
              <div className="dropdown-content">
                {priceRanges.map((range, idx) => (
                  <label key={idx} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={selectedRanges.some(r => r.label === range.label)}
                      onChange={() => handleCheckboxChange(range)}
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

          {/* Display selected filters below dropdown */}
          {selectedRanges.length > 0 && (
            <ul className="selected-filters-list">
              {selectedRanges.map((range, idx) => (
                <li key={idx} className="selected-filter-item">
                  ✅ {range.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="product-list">
          <ol>
            {vegListItems}
          </ol>
        </div>
      </div>
    </>
  );
}

export default Veg;

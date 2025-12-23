import { useDispatch, useSelector } from "react-redux";
import './store';
import './Veg.css'; // Assuming this has your styles
import { AddToCart } from "./store";
import { useState, useRef, useEffect } from "react";
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";

function Chocolate() {
  const dispatch = useDispatch();
  const chocolateProducts = useSelector(globalState => globalState.products.chocolate);

  const priceRanges = [
    { label: "Below ₹10", min: 0, max: 10 },
    { label: "₹11 - ₹20", min: 11, max: 20 },
    { label: "₹21 - ₹30", min: 21, max: 30 },
    { label: "₹31 - ₹40", min: 31, max: 40 },
    { label: "₹41 - ₹50", min: 41, max: 50 },
    { label: "₹51 - ₹60", min: 51, max: 60 },
    { label: "Above ₹61", min: 61, max: Infinity }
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
    ? chocolateProducts
    : chocolateProducts.filter(product =>
        selectedRanges.some(range => product.price >= range.min && product.price <= range.max)
      );

  const chocolateListItems = filteredProducts.map((product, index) => (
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
      <h1 style={{ textAlign: "center", color: 'green' }}>Chocolate</h1>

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
            {chocolateListItems}
          </ol>
        </div>
      </div>
    </>
  );
}

export default Chocolate;

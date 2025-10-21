 import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import './App.css';

// ==================== DATA ====================

// Products Data - YOU CAN ADD MORE PRODUCTS HERE
const productsData = [
  {
    id: 1,
    name: "Handwoven Rattan Basket",
    price: 1299,
    originalPrice: 1599,
    discount: 19,
    quantity: 15,
    category: "Home Decor",
    rating: 4.5,
    reviews: 28,
    colors: ['Natural', 'Brown', 'White'],
    // ADD YOUR OWN IMAGES HERE - Replace with your image URLs or local paths
    images: [
      "https://images.unsplash.com/photo-1588854337115-1c67d9247e4d?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&h=800&fit=crop"
    ],
    description: "Beautiful handwoven basket crafted by skilled artisans using natural rattan. Perfect for storage, organization, or as a stunning decorative piece.",
    story: "Crafted by artisan communities in rural India, each basket tells a story of heritage and sustainable living.",
    featured: true
  },
  {
    id: 2,
    name: "Ceramic Pottery Set",
    price: 2499,
    originalPrice: 2999,
    discount: 17,
    quantity: 8,
    category: "Kitchenware",
    rating: 4.8,
    reviews: 42,
    colors: ['Blue', 'Green', 'Multi-color'],
    images: [
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=800&h=800&fit=crop"
    ],
    description: "Exquisite ceramic pottery set with intricate hand-painted designs. Includes plates and bowls adorned with traditional patterns.",
    story: "Hand-painted by master ceramicists, preserving centuries-old pottery traditions from the heart of India.",
    featured: true
  },
  {
    id: 3,
    name: "Wooden Carved Elephant Sculpture",
    price: 3299,
    originalPrice: 3999,
    discount: 18,
    quantity: 5,
    category: "Art & Decor",
    rating: 5.0,
    reviews: 35,
    colors: ['Natural Wood', 'Dark Brown', 'Painted'],
    images: [
      "https://images.unsplash.com/photo-1565021523196-16e9e7edc14a?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1596003906949-67221c37965a?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&h=600&fit=crop"
    ],
    description: "Majestic wooden elephant sculpture hand-carved from premium teak wood. Features intricate details and a polished finish.",
    story: "Carved by fourth-generation woodworkers, each elephant represents good fortune and wisdom in Indian culture.",
    featured: true
  },
  // ADD MORE PRODUCTS BY COPYING THIS TEMPLATE:
  /*
  {
    id: 4,
    name: "YOUR PRODUCT NAME",
    price: 1999,
    originalPrice: 2499,
    discount: 20,
    quantity: 10,
    category: "YOUR CATEGORY",
    rating: 4.5,
    reviews: 20,
    colors: ['Color1', 'Color2', 'Color3'],
    images: [
      "/images/product1.jpg",  // Your local images
      "/images/product2.jpg",
      "/images/product3.jpg",
      "/images/product4.jpg"
    ],
    description: "Your product description here (under 100 words)",
    story: "Artisan story about your product",
    featured: true
  }
  */
];

const artStoriesData = [
  {
    id: 1,
    title: "The Weaver's Heritage",
    excerpt: "Discover the ancient art of handloom weaving passed through generations in rural Bengal.",
    image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800&h=600&fit=crop",
    artist: "Priya Sharma",
    date: "Oct 15, 2025",
    category: "Textiles"
  },
  {
    id: 2,
    title: "Pottery: From Clay to Art",
    excerpt: "Journey into the world of master potters who transform simple clay into masterpieces.",
    image: "https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=800&h=600&fit=crop",
    artist: "Rajesh Kumar",
    date: "Oct 12, 2025",
    category: "Ceramics"
  },
  {
    id: 3,
    title: "Wood Carving Traditions",
    excerpt: "Explore the intricate world of traditional wood carving and its cultural significance.",
    image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&h=600&fit=crop",
    artist: "Amit Patel",
    date: "Oct 10, 2025",
    category: "Wood Art"
  }
];

// ==================== GLOBAL STATE ====================

let globalCart = [];
let globalUser = null;

// ==================== COMPONENTS ====================

// Header Component with Login
function Header() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    setCartCount(globalCart.length);
    setUser(globalUser);
    setIsLoggedIn(!!globalUser);
  }, []);

  return (
    <>
      <header className="main-header">
        <div className="header-container">
          <Link to="/" className="brand-logo">
            <span className="logo-icon">🎨</span>
            Artisan Corner
          </Link>

          <nav className="main-nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/shop" className="nav-link">Shop All</Link>
            <Link to="/about" className="nav-link">About Us</Link>
            <Link to="/contact" className="nav-link">Contact Us</Link>
          </nav>

          <div className="header-actions">
            <button className="cart-icon-btn" onClick={() => navigate('/cart')}>
              🛒 Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            
            {isLoggedIn ? (
              <div className="user-profile">
                <div className="profile-avatar">{user?.name?.[0] || 'U'}</div>
                <span className="profile-name">{user?.name || user?.contact}</span>
              </div>
            ) : (
              <button className="login-btn" onClick={() => setShowLogin(true)}>
                <span className="login-icon">👤</span> Login
              </button>
            )}
          </div>
        </div>
      </header>

      {showLogin && (
        <LoginModal 
          onClose={() => setShowLogin(false)} 
          onLogin={(userData) => {
            globalUser = userData;
            setUser(userData);
            setIsLoggedIn(true);
            setShowLogin(false);
          }} 
        />
      )}
    </>
  );
}

// Login Modal with OTP
function LoginModal({ onClose, onLogin }) {
  const [step, setStep] = useState(1); // 1: Enter contact, 2: Enter OTP
  const [contact, setContact] = useState('');
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    const randomOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(randomOtp);
    alert(`Your OTP is: ${randomOtp} (In production, this will be sent via SMS/Email)`);
    setStep(2);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp === generatedOtp) {
      onLogin({ contact, name: contact.includes('@') ? contact.split('@')[0] : contact });
    } else {
      alert('Invalid OTP. Please try again.');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose}>×</button>
        
        {step === 1 ? (
          <>
            <h2>Login to Continue</h2>
            <p className="login-subtitle">Enter your mobile number or email</p>
            <form onSubmit={handleSendOtp}>
              <input 
                type="text" 
                placeholder="Mobile Number or Email" 
                className="input-field" 
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required 
              />
              <button type="submit" className="submit-btn">Send OTP</button>
            </form>
          </>
        ) : (
          <>
            <h2>Verify OTP</h2>
            <p className="login-subtitle">Enter the 6-digit OTP sent to {contact}</p>
            <form onSubmit={handleVerifyOtp}>
              <input 
                type="text" 
                placeholder="Enter OTP" 
                className="input-field" 
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                required 
              />
              <button type="submit" className="submit-btn">Verify & Login</button>
              <button type="button" className="resend-otp-btn" onClick={handleSendOtp}>
                Resend OTP
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

// Product Card with Image Carousel on Hover
function ProductCard({ product }) {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let interval;
    if (isHovering && product.images.length > 1) {
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
      }, 800); // Change image every 800ms
    } else {
      setCurrentImageIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovering, product.images.length]);

  return (
    <div 
      className="product-card-new" 
      onClick={() => navigate(`/product/${product.id}`)}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="product-image-wrapper">
        <img 
          src={product.images[currentImageIndex]} 
          alt={product.name} 
          className="product-main-image" 
        />
        {product.discount && (
          <div className="discount-badge">-{product.discount}%</div>
        )}
        <div className="image-indicators">
          {product.images.map((_, idx) => (
            <span 
              key={idx} 
              className={`indicator-dot ${idx === currentImageIndex ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>
      
      <div className="product-card-content">
        <div className="product-category-tag">{product.category}</div>
        <h3 className="product-card-title">{product.name}</h3>
        
        <div className="product-rating">
          <span className="stars">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5-Math.floor(product.rating))}</span>
          <span className="rating-count">({product.reviews})</span>
        </div>

        <div className="product-card-footer">
          <div className="price-section">
            <span className="current-price">₹{product.price}</span>
            {product.originalPrice && (
              <span className="original-price">₹{product.originalPrice}</span>
            )}
          </div>
          <div className="stock-info">Stock: {product.quantity}</div>
        </div>
      </div>
    </div>
  );
}

// Art Story Card
function ArtStoryCard({ story }) {
  return (
    <div className="art-story-card">
      <div className="story-image-container">
        <img src={story.image} alt={story.title} className="story-image" />
        <div className="story-category-badge">{story.category}</div>
      </div>
      <div className="story-content">
        <h3 className="story-title">{story.title}</h3>
        <p className="story-excerpt">{story.excerpt}</p>
        <div className="story-meta">
          <span className="story-artist">By {story.artist}</span>
          <span className="story-date">{story.date}</span>
        </div>
        <button className="read-more-btn">Read More →</button>
      </div>
    </div>
  );
}

// Home Page
function HomePage() {
  const featuredProducts = productsData.filter(p => p.featured);

  return (
    <div className="homepage-new">
      <section className="hero-banner">
        <div className="hero-overlay"></div>
        <div className="hero-content-wrapper">
          <h1 className="hero-main-title">Artisan Corner</h1>
          <p className="hero-subtitle">Discover Authentic Handcrafted Treasures</p>
          <p className="hero-description">
            Bringing traditional craftsmanship to your home. Each piece tells a story of heritage, skill, and passion.
          </p>
          <Link to="/shop" className="hero-cta-btn">Explore Collection</Link>
        </div>
      </section>

      <section className="section-container">
        <div className="section-header-new">
          <h2 className="section-heading">Featured Products</h2>
          <p className="section-subheading">Handpicked handicrafts made with love and care</p>
        </div>
        <div className="products-grid-new">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section-container art-stories-section">
        <div className="section-header-new">
          <h2 className="section-heading">Art Stories</h2>
          <p className="section-subheading">Meet the artisans and discover their craft journeys</p>
        </div>
        <div className="art-stories-grid">
          {artStoriesData.map(story => (
            <ArtStoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2 className="cta-title">Ready to Discover More?</h2>
        <p className="cta-text">Explore our complete collection of handcrafted masterpieces</p>
        <Link to="/shop" className="cta-button-large">Shop All Products</Link>
      </section>

      <Footer />
    </div>
  );
}

// Shop Page with Filters
function ShopPage() {
  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    sortBy: 'relevant',
    category: 'all',
    discount: false
  });
  const [filteredProducts, setFilteredProducts] = useState(productsData);

  const applyFilters = () => {
    let filtered = [...productsData];
    filtered = filtered.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);
    if (filters.category !== 'all') filtered = filtered.filter(p => p.category === filters.category);
    if (filters.discount) filtered = filtered.filter(p => p.discount > 0);
    
    if (filters.sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
    else if (filters.sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
    else if (filters.sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    
    setFilteredProducts(filtered);
  };

  return (
    <div className="shop-page">
      <div className="shop-header-banner">
        <h1>Shop All Products</h1>
        <p>Explore our complete collection of handcrafted treasures</p>
      </div>

      <div className="shop-container">
        <aside className="filters-sidebar">
          <div className="filter-header">
            <h3>Filters</h3>
            <button className="clear-filters-btn" onClick={() => {
              setFilters({ priceRange: [0, 5000], sortBy: 'relevant', category: 'all', discount: false });
              setFilteredProducts(productsData);
            }}>Clear All</button>
          </div>

          <div className="filter-group">
            <h4>Sort By</h4>
            <select value={filters.sortBy} onChange={(e) => setFilters({...filters, sortBy: e.target.value})} className="filter-select">
              <option value="relevant">Relevant</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          <div className="filter-group">
            <h4>Category</h4>
            <select value={filters.category} onChange={(e) => setFilters({...filters, category: e.target.value})} className="filter-select">
              <option value="all">All Categories</option>
              <option value="Home Decor">Home Decor</option>
              <option value="Kitchenware">Kitchenware</option>
              <option value="Art & Decor">Art & Decor</option>
            </select>
          </div>

          <div className="filter-group">
            <h4>Price Range</h4>
            <input type="range" min="0" max="5000" value={filters.priceRange[1]} 
              onChange={(e) => setFilters({...filters, priceRange: [0, parseInt(e.target.value)]})} 
              className="price-slider" />
            <div className="price-range-display">₹0 - ₹{filters.priceRange[1]}</div>
          </div>

          <div className="filter-group">
            <label className="checkbox-label">
              <input type="checkbox" checked={filters.discount} onChange={(e) => setFilters({...filters, discount: e.target.checked})} />
              <span>Show Only Discounted Items</span>
            </label>
          </div>

          <button className="apply-filters-btn" onClick={applyFilters}>Apply Filters</button>
        </aside>

        <div className="products-main-area">
          <div className="results-info">
            <p>Showing {filteredProducts.length} products</p>
          </div>
          <div className="shop-products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Product Detail Page with Add to Cart
function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = productsData.find(p => p.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="not-found-page">
        <h2>Product Not Found</h2>
        <button onClick={() => navigate('/')} className="back-home-btn">Back to Home</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    const cartItem = {
      ...product,
      selectedColor: product.colors[selectedColor],
      selectedQuantity: quantity,
      cartId: Date.now()
    };
    globalCart.push(cartItem);
    alert('Product added to cart!');
  };

  const handleGoToCart = () => {
    handleAddToCart();
    navigate('/cart');
  };

  return (
    <div className="product-detail-page-new">
      <div className="product-detail-wrapper">
        <div className="product-gallery">
          <div className="main-image-container">
            <img src={product.images[selectedImage]} alt={product.name} className="main-product-image" />
          </div>
          <div className="thumbnail-gallery">
            {product.images.map((img, idx) => (
              <img key={idx} src={img} alt={`${product.name} ${idx + 1}`}
                className={`thumbnail-image ${selectedImage === idx ? 'active' : ''}`}
                onClick={() => setSelectedImage(idx)} />
            ))}
          </div>
        </div>

        <div className="product-info-section">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.name}
          </div>

          <h1 className="product-detail-title">{product.name}</h1>
          
          <div className="rating-section">
            <span className="stars-large">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5-Math.floor(product.rating))}</span>
            <span className="rating-text">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <div className="price-info-section">
            <span className="detail-current-price">₹{product.price}</span>
            {product.originalPrice && (
              <>
                <span className="detail-original-price">₹{product.originalPrice}</span>
                <span className="savings-badge">Save {product.discount}%</span>
              </>
            )}
          </div>

          <p className="product-description-text">{product.description}</p>

          <div className="options-section">
            <h4>Available Colors:</h4>
            <div className="color-options">
              {product.colors.map((color, idx) => (
                <button key={idx} className={`color-option-btn ${selectedColor === idx ? 'selected' : ''}`}
                  onClick={() => setSelectedColor(idx)}>
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="quantity-control">
            <h4>Quantity:</h4>
            <div className="quantity-buttons">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span className="quantity-value">{quantity}</span>
              <button onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}>+</button>
            </div>
            <span className="stock-status">{product.quantity} items in stock</span>
          </div>

          <div className="product-actions">
            <button className="add-to-cart-btn-new" onClick={handleAddToCart}>Add to Cart</button>
            <button className="buy-now-btn-new" onClick={handleGoToCart}>Go to Cart →</button>
          </div>

          <div className="artist-story-box">
            <h4>✨ Artisan Story</h4>
            <p>{product.story}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Cart Page
function CartPage() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(globalCart);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const removeItem = (cartId) => {
    globalCart = globalCart.filter(item => item.cartId !== cartId);
    setCartItems([...globalCart]);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.selectedQuantity), 0);
  };

  const handleProceedToCheckout = () => {
    if (!globalUser) {
      setShowLoginPrompt(true);
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart-page">
        <h2>🛒 Your Cart is Empty</h2>
        <p>Add some beautiful handicrafts to your cart!</p>
        <Link to="/shop" className="shop-now-btn">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1 className="cart-title">Shopping Cart ({cartItems.length} items)</h1>
        
        <div className="cart-items-list">
          {cartItems.map(item => (
            <div key={item.cartId} className="cart-item">
              <img src={item.images[0]} alt={item.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>Color: {item.selectedColor}</p>
                <p>Quantity: {item.selectedQuantity}</p>
              </div>
              <div className="cart-item-price">
                <p className="item-price">₹{item.price * item.selectedQuantity}</p>
                <button className="remove-btn" onClick={() => removeItem(item.cartId)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>₹{getTotalPrice()}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>₹50</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>₹{getTotalPrice() + 50}</span>
          </div>
          <button className="checkout-btn" onClick={handleProceedToCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>

      {showLoginPrompt && (
        <LoginModal 
          onClose={() => setShowLoginPrompt(false)}
          onLogin={(userData) => {
            globalUser = userData;
            setShowLoginPrompt(false);
            navigate('/checkout');
          }}
        />
      )}
    </div>
  );
}

// Checkout Page with Payment Options
function CheckoutPage() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');

  const totalAmount = globalCart.reduce((total, item) => total + (item.price * item.selectedQuantity), 0) + 50;

  const handlePayment = (e) => {
    e.preventDefault();
    if (!paymentMethod) {
      alert('Please select a payment method');
      return;
    }

    const orderId = 'ORD' + Date.now();
    navigate('/order-success', { state: { orderId, totalAmount } });
  };

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1>Checkout</h1>
        
        <div className="checkout-grid">
          <div className="payment-section">
            <h2>Select Payment Method</h2>
            
            <form onSubmit={handlePayment}>
              <div className="payment-option">
                <label className="payment-label">
                  <input type="radio" name="payment" value="upi" onChange={(e) => setPaymentMethod(e.target.value)} />
                  <span className="payment-text">💳 UPI Payment</span>
                </label>
                {paymentMethod === 'upi' && (
                  <input type="text" placeholder="Enter UPI ID" className="payment-input" 
                    value={upiId} onChange={(e) => setUpiId(e.target.value)} required />
                )}
              </div>

              <div className="payment-option">
                <label className="payment-label">
                  <input type="radio" name="payment" value="card" onChange={(e) => setPaymentMethod(e.target.value)} />
                  <span className="payment-text">💳 Credit/Debit Card</span>
                </label>
                {paymentMethod === 'card' && (
                  <div className="card-inputs">
                    <input type="text" placeholder="Card Number" className="payment-input" 
                      value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} maxLength={16} required />
                    <div className="card-row">
                      <input type="text" placeholder="MM/YY" className="payment-input-small" required />
                      <input type="text" placeholder="CVV" className="payment-input-small" maxLength={3} required />
                    </div>
                  </div>
                )}
              </div>

              <div className="payment-option">
                <label className="payment-label">
                  <input type="radio" name="payment" value="cod" onChange={(e) => setPaymentMethod(e.target.value)} />
                  <span className="payment-text">💵 Cash on Delivery</span>
                </label>
              </div>

              <button type="submit" className="pay-now-btn">
                {paymentMethod === 'cod' ? 'Place Order' : `Pay ₹${totalAmount}`}
              </button>
            </form>
          </div>

          <div className="order-review-section">
            <h2>Order Review</h2>
            {globalCart.map(item => (
              <div key={item.cartId} className="review-item">
                <img src={item.images[0]} alt={item.name} />
                <div>
                  <p className="review-item-name">{item.name}</p>
                  <p className="review-item-qty">Qty: {item.selectedQuantity}</p>
                </div>
                <p className="review-item-price">₹{item.price * item.selectedQuantity}</p>
              </div>
            ))}
            <div className="review-total">
              <span>Total:</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Order Success Page
function OrderSuccessPage() {
  const navigate = useNavigate();
  const location = useNavigate();
  const { orderId, totalAmount } = location.state || {};

  useEffect(() => {
    globalCart = []; // Clear cart after successful order
  }, []);

  return (
    <div className="order-success-page">
      <div className="success-container">
        <div className="success-icon">✅</div>
        <h1>Order Placed Successfully!</h1>
        <p className="success-message">Thank you for your purchase</p>
        
        <div className="order-details-box">
          <h3>Order Details</h3>
          <p><strong>Order ID:</strong> {orderId}</p>
          <p><strong>Total Amount:</strong> ₹{totalAmount}</p>
          <p><strong>Status:</strong> <span className="status-badge">Processing</span></p>
          <p><strong>Estimated Delivery:</strong> 5-7 business days</p>
        </div>

        <div className="tracking-info">
          <h4>📦 Track Your Order</h4>
          <div className="tracking-steps">
            <div className="tracking-step active">Order Placed</div>
            <div className="tracking-step">Processing</div>
            <div className="tracking-step">Shipped</div>
            <div className="tracking-step">Delivered</div>
          </div>
        </div>

        <button className="continue-shopping-btn" onClick={() => navigate('/')}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-column">
          <h3>Artisan Corner</h3>
          <p>Celebrating traditional craftsmanship and supporting artisan communities across India.</p>
        </div>
        <div className="footer-column">
          <h4>Quick Links</h4>
          <Link to="/shop">Shop All</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-column">
          <h4>Contact</h4>
          <p>Email: info@artisancorner.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Artisan Corner. All rights reserved.</p>
      </div>
    </footer>
  );
}

// Static Pages
function AboutPage() {
  return (
    <div className="static-page">
      <h1>About Us</h1>
      <p>We celebrate traditional craftsmanship and support artisan communities across India.</p>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="static-page">
      <h1>Contact Us</h1>
      <p>Email: info@artisancorner.com | Phone: +91 98765 43210</p>
    </div>
  );
}

// Main App
function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

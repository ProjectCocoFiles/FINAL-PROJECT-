// Optional
// 1. Improve the spacing/width of the grid/flex to be 
// more accurate with the original design
// (the elements just be anchroed all the way to both ends)

import { Link } from 'react-router-dom'
import './Footer.css' 

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">

        <div className="footer-brand">
        {/* Logo */}
        <Link to="/" className="header-logo" onClick={() => setMenuOpen(false)}>
          <div className="coconutnut">
            <img
              src="https://www.fit-biz.com/images/website/partner_logo/COCOFIBER_LOGO%202.png"
              alt="Coconut coir products"
            />
          </div>
        </Link>

          <p className="footer-brand-desc">
          Developed By: Lance Karol Mamaril | John Laurence Guevarra | King Gee Uang | Dwyane Heckle Geda | TW-22 | In accomplishement of the Final Project of Advance Web Design
          </p>
        </div>

        <div className="footer-links">
          <h4 className="footer-col-title">Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/storefront">Storefront</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4 className="footer-col-title">Contact Us</h4>
          <ul>
            <li>📧 sixseven@cocofiber.ph</li>
            <li>📞 +63 9123456789</li>
            <li>📍 Manila, Philippines</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 CocoFiber Philippines. All rights reserved.</p>
        <p className="footer-disclaimer">For educational purposes only, and no copyright infringement is intended.</p>
      </div>
    </footer>
  )
}

export default Footer
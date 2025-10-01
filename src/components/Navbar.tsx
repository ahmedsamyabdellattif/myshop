"use client";
import Link from "next/link";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav>
      <div className="navbar-container">
        {/* زر Sign In على اليسار */}
        <div className="left">
          <Link href="/auth/login" className="cta-btn">
            Sign In
          </Link>
        </div>

        {/* روابط الصفحات في الوسط */}
        <div className="center">
          <ul className="nav-links">
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/wishlist">Wishlist</Link></li>
            <li><Link href="/checkout">Checkout</Link></li>
          </ul>
        </div>

        {/* الشعار على اليمين */}
        <div className="right">
          <Link href="/" className="logo">
            MyShop
          </Link>
        </div>
      </div>
    </nav>
  );
}

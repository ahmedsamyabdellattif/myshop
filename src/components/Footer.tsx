import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} MyShop. All rights reserved.
    </footer>
  );
}

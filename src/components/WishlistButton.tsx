import React, { useState } from "react";
import "./WishlistButton.css";

type WishlistButtonProps = {
  _productId: number; // ضع _ لتجنب تحذير ESLint
};

export default function WishlistButton({ _productId }: WishlistButtonProps) {
  const [added, setAdded] = useState(false);

  const toggleWishlist = () => {
    setAdded(!added);
    // هنا ممكن تضيف منطق حفظ الـ wishlist في state أعلى أو localStorage
    // مثال:
    // if (!added) addToWishlist(_productId); else removeFromWishlist(_productId);
  };

  return (
    <button
      className={`wishlist-btn ${added ? "added" : ""}`}
      onClick={toggleWishlist}
    >
      {added ? "♥" : "♡"} {/* قلب مليء إذا مضاف، فارغ إذا لا */}
    </button>
  );
}

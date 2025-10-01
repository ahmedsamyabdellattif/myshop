import React, { useState } from "react";
import "./WishlistButton.css";

type WishlistButtonProps = {
  productId: number;
};

export default function WishlistButton({ productId }: WishlistButtonProps) {
  const [added, setAdded] = useState(false);

  const toggleWishlist = () => {
    setAdded(!added);
    // هنا ممكن تضيف منطق حفظ الـ wishlist في state أعلى أو localStorage
    // مثال:
    // if (!added) addToWishlist(productId); else removeFromWishlist(productId);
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

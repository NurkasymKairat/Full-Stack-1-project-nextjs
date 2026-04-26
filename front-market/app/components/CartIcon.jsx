"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { useCart } from "@/app/lib/CartContext";
import "@/app/lib/fontawesome";

export default function CartIcon() {
  const { totalCount, totalPrice } = useCart();

  return (
    <div className="carter">
      <div className="carter_wrapper">
        <Link href="/cart" className="carter_icon">
          <FontAwesomeIcon icon={faCartShopping} />
        </Link>
        <div className="carter_price">
          {totalPrice || 0} тенге.<span>{totalCount}</span>
        </div>
      </div>
    </div>
  );
}

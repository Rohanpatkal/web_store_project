"use client";

import Link from "next/link";
import CSS from "./Header.module.css";
import { useRouter } from "next/navigation";

export default function Header() {
   const router = useRouter();
  
    const handleredirectCartsection = (cardData) => {
      router.push("/cartPage");
    };

  return (
    <header className={CSS.header}>
      <nav className={CSS.nav}>
        <div className={CSS.logo}>
          Shoopy Fire <span>🔥</span>
        </div>
        <div className={CSS.searchBox}>
          <input
            type="text"
            placeholder="Try Saree, Kurti or search by product code"
          />
        </div>

        <ul className={CSS.actions}>
          <li className={CSS.iconText}>
            <img src="/user.png" alt="profile" />
            <span>Profile</span>
          </li>
          <li className={CSS.iconText} onClick={()=>handleredirectCartsection()}>
            <img src="/shopping-bag.png" alt="cart" />
            <span>Cart</span>
          </li>
        </ul>

      </nav>
    </header>
  );
}

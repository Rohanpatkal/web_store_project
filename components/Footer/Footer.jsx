import Link from "next/link";
import CSS from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={CSS.footer}>
      <div className={CSS.footer_container}>
        
        {/* Left side */}
        <p className={CSS.copy}>
          © {new Date().getFullYear()} MyApp. All rights reserved.
        </p>

        {/* Right side (nav links like header) */}
        <div className={CSS.footer_links}>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
        </div>

      </div>
    </footer>
  );
}

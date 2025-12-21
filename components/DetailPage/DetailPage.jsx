import CSS from "./DetailPage.module.css";

export default function ProductDetail(props) {
  return (
    <div className={CSS.productPage}>
      
      {/* LEFT: Product Images */}
      <div className={CSS.imageSection}>
        <img
          src="https://images.meesho.com/images/marketing/1744634835018.webp"
          alt="Product"
        />
      </div>

      {/* RIGHT: Product Info */}
      <div className={CSS.detailsSection}>
        <h1 className={CSS.title}>
          Women Printed Cotton Kurti
        </h1>

        <p className={CSS.brand}>Brand: Shoopy Fire</p>

        <div className={CSS.priceSection}>
          <span className={CSS.price}>₹899</span>
          <span className={CSS.mrp}>₹1,499</span>
          <span className={CSS.discount}>40% OFF</span>
        </div>

        <p className={CSS.description}>
          Premium quality cotton kurti with beautiful prints.
          Comfortable for daily wear and festive occasions.
        </p>

        {/* Actions */}
        <div className={CSS.actions}>
          <button className={CSS.addToCart}>Add to Cart</button>
          <button className={CSS.buyNow}>Buy Now</button>
        </div>

        {/* Extra info */}
        <ul className={CSS.highlights}>
          <li>✔ Free Delivery</li>
          <li>✔ 7 Days Easy Return</li>
          <li>✔ Cash on Delivery Available</li>
        </ul>
      </div>

    </div>
  );
}

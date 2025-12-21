import CSS from "./CartPage.module.css";

export default function CartPage() {
  return (
    <div className={CSS.cartPage}>
      
      <h1 className={CSS.pageTitle}>My Cart</h1>

      <div className={CSS.cartLayout}>
        
        {/* LEFT: Cart Items */}
        <div className={CSS.cartItems}>
          
          {/* Cart Item */}
          <div className={CSS.cartItem}>
            <img
              src="https://images.meesho.com/images/marketing/1744634835018.webp"
              alt="product"
            />

            <div className={CSS.itemDetails}>
              <h2>Women Printed Cotton Kurti</h2>
              <p className={CSS.price}>₹899</p>

              <div className={CSS.quantity}>
                <button>-</button>
                <span>1</span>
                <button>+</button>
              </div>

              <button className={CSS.removeBtn}>Remove</button>
            </div>
          </div>

        </div>

        {/* RIGHT: Price Summary */}
        <div className={CSS.summary}>
          <h2>Price Details</h2>

          <div className={CSS.summaryRow}>
            <span>Price (1 item)</span>
            <span>₹899</span>
          </div>

          <div className={CSS.summaryRow}>
            <span>Delivery Charges</span>
            <span className={CSS.free}>FREE</span>
          </div>

          <hr />

          <div className={CSS.totalRow}>
            <span>Total Amount</span>
            <span>₹899</span>
          </div>

          <button className={CSS.checkoutBtn}>
            Place Order
          </button>
        </div>

      </div>
    </div>
  );
}

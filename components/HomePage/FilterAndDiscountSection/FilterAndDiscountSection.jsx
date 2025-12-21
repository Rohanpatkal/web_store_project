import CSS from "./FilterAndDiscountSection.module.css";

const FilterAndDiscountSection = () => {
  return (
    <div className={CSS.FilterMainContainer}>
      
      {/* Offer Section */}
      <div className={CSS.Filter_discount}>
        <div className={CSS.Filter_discount_child}>
          <img
            className={CSS.Filter_discount_child_image}
            src="./homePage/disncount_image.png"
            alt="Discount banner"
          />
        </div>
      </div>

      {/* Categories Section */}
      <div className={CSS.Filter_Categorys}>
        <div className={CSS.filterCard}>
          <img className={CSS.filterCardImage} src="https://images.meesho.com/images/marketing/1762433786046.webp" />
          <p className={CSS.filterCardParagraph}>Trending Now</p>
        </div>

        <div className={CSS.filterCard}>
          <img className={CSS.filterCardImage} src="https://images.meesho.com/images/marketing/1762433761056.webp" />
          <p className={CSS.filterCardParagraph}>Budget Buys</p>
        </div>

        <div className={CSS.filterCard}>
          <img className={CSS.filterCardImage} src="https://images.meesho.com/images/marketing/1762433804035.webp" />
          <p className={CSS.filterCardParagraph}>Top Rated Picks</p>
        </div>

        <div className={CSS.filterCard}>
          <img className={CSS.filterCardImage} src="https://images.meesho.com/images/marketing/1762433722680.webp" />
          <p className={CSS.filterCardParagraph}>Daily Essentials</p>
        </div>
      </div>
    </div>
  );
};

export default FilterAndDiscountSection;

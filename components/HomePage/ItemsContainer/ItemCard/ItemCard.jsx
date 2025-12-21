import css from "./ItemCard.module.css";

const ItemCard = ({ cardData , handleRedirectToDetailPage }) => {
    return (
        <div className={css.Item_card} onClick={()=>handleRedirectToDetailPage(cardData)}>
            <img src={cardData.img} alt="item image" />

            <div className={css.Item_card_content}>
                <h2>{cardData.title}</h2>
                <span>{cardData.price}</span>
            </div>

            <div className={css.Item_card_footer}>
                <h2>ADD TO CART</h2>
                <img src="/heart.png" alt="like" />
            </div>
        </div>
    );
};

export default ItemCard;

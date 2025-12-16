import css from "./ItemCard.module.css"

const ItemCard = () => {
    return <>
        <div>
            <div>
                <img src="https://images.meesho.com/images/marketing/1744634835018.webp" alt="item image" />
            </div>
            <div>
                <h2>item heading</h2>
                <span>price $20</span>
            </div>
            <div>
                <h2>ADD TO </h2>
                <img src="./heart." alt="like" />
            </div>
        </div>
    </>
}

export default ItemCard;
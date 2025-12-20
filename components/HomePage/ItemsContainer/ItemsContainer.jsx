import css from "./ItemsContainer.module.css"
import ItemCard from "./ItemCard/ItemCard"

const ItemsContainer = () => {
    const cardData = [
        {

        }
    ]
    return <>
        <ItemCard
            CardData={cardData}
        />
    </>
}

export default ItemsContainer;
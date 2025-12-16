import css from "./ItemsContainer.module.css"
import ItemCard from "./ItemCard/ItemCard"

const ItemsContainer = () => {
    return <>
        <ItemCard
            CardData = {cardData}
        />
    </>
}

export default ItemsContainer;
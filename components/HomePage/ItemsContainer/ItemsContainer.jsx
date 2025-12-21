import css from "./ItemsContainer.module.css"
import ItemCard from "./ItemCard/ItemCard"

const ItemsContainer = ({handleRedirectToDetailPage}) => {
    const cardData = [{
        img: "https://images.meesho.com/images/marketing/1744634835018.webp",
        title: "Item Heading",
        price: "price $20"
    },
    {
        img: "https://images.meesho.com/images/marketing/1744634835018.webp",
        title: "Item Heading",
        price: "price $20"
    },
    {
        img: "https://images.meesho.com/images/marketing/1744634835018.webp",
        title: "Item Heading",
        price: "price $20"
    },
    {
        img: "https://images.meesho.com/images/marketing/1744634835018.webp",
        title: "Item Heading",
        price: "price $20"
    },
    {
        img: "https://images.meesho.com/images/marketing/1744634835018.webp",
        title: "Item Heading",
        price: "price $20"
    },
    {
        img: "https://images.meesho.com/images/marketing/1744634835018.webp",
        title: "Item Heading",
        price: "price $20"
    },
    {
        img: "https://images.meesho.com/images/marketing/1744634835018.webp",
        title: "Item Heading",
        price: "price $20"
    },
    {
        img: "https://images.meesho.com/images/marketing/1744634835018.webp",
        title: "Item Heading",
        price: "price $20"
    }]
    return <>
        <div className={`${css.ItemsContainer}`}>
            {
                cardData.map((item, index) =>
                    <ItemCard
                        key={index}
                        cardData={item}
                        handleRedirectToDetailPage={handleRedirectToDetailPage}
                    />
                )
            }
        </div>
    </>
}

export default ItemsContainer;
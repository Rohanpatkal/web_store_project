import css from "./HomePage.module.css"

import FilterAndDiscountSection from "./FilterAndDiscountSection/FilterAndDiscountSection";
import CategorySection from "./CategorySection/CategorySection"
import ItemsContainer from "./ItemsContainer/ItemsContainer";

const HomePage = () => {
    return <>
        <div>
            <CategorySection/>
            <FilterAndDiscountSection/>
            <ItemsContainer/>
        </div>
    </>
}

export default HomePage;
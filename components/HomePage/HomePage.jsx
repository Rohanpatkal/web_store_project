"use client";

import css from "./HomePage.module.css"

import FilterAndDiscountSection from "./FilterAndDiscountSection/FilterAndDiscountSection";
import CategorySection from "./CategorySection/CategorySection"
import ItemsContainer from "./ItemsContainer/ItemsContainer";
import { useRouter } from "next/navigation";

const HomePage = () => {

  const router = useRouter();

  const handleRedirectToDetailPage = (cardData) => {
    router.push("/detailPage");
  };

    return <>
        <div>
            <CategorySection />
            <FilterAndDiscountSection />
            <ItemsContainer
                handleRedirectToDetailPage={handleRedirectToDetailPage}
            />
        </div>
    </>
}

export default HomePage;
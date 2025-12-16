import css from "./CategorySection.module.css"
const CategorySection = () => {
    return <>
        <section className={css.category_bar}>
            <nav  className={css.category_container}>
                <a href="#"className={css.category_link}>Popular</a>
                <a href="#" className={css.category_link}>Kurti, Saree & Lehenga</a>
                <a href="#" className={css.category_link}>Women Western</a>
                <a href="#" className={css.category_link}>Lingerie</a>
                <a href="#" className={css.category_link}>Men</a>
                <a href="#" className={css.category_link}>Kids & Toys</a>
                <a href="#" className={css.category_link}>Home & Kitchen</a>
                <a href="#" className={css.category_link}>Beauty & Health</a>
                <a href="#" className={css.category_link}>Jewellery & Accessories</a>
                <a href="#" className={`${css.category_link} ${css.active}`}>Bags & Footwear</a>
            </nav>
        </section>

    </>
}
export default CategorySection;
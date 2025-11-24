import HeaderClient from '../../components/headerClient'
import './styles.css'
import SearchBar from '../../components/SearchBar';
import CatalogCard from '../../components/CatalogCard';
import type { ProductDTO } from '../../models/product';

const product: ProductDTO = {
    id: 2,
    name: "Smart TV",
    description: "A Smart TV é bonita",
    price: 2500.00,
    imgUrl: "https://raw.githubusercontent.com/devsuperior/dscatalog-resources/9b5846b1157b296c3012f16c817f70ad1929fa6f/backend/img/2-big.jpg",
    categories: [
        {
            id: 2,
            name: "Eletrônicos"
        },
        {
            id: 3,
            name: "computadores"
        },
        {
            id: 4,
            name: "importados"
        }
    ]
}

export default function Catalog() {
    return (
        <>
            <HeaderClient />
            <main>
                <section id="catalog-section" className="dsc-container">
                    <SearchBar />

                    <div className="dsc-catalog-cards dsc-mb20 dsc-mt20">
                        <CatalogCard product={product} />
                        <CatalogCard product={product} />
                        <CatalogCard product={product} />
                        <CatalogCard product={product} />
                        <CatalogCard product={product} />
                        <CatalogCard product={product} />
                        <CatalogCard product={product} />
                    </div>

                    <div className="dsc-btn-next-page">Carregar mais</div>
                </section>
            </main>
        </>
    )
}
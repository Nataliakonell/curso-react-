import type { CategoryDTO } from "./category";


/*data transfer object - representar um objeto simples na tranferencia de dados - objeto que trafega dados*/
export type ProductDTO ={
    id: number;
    name: string;
    description: string;
    price: number;
    imgUrl: string;
    categories: CategoryDTO[];
}
    

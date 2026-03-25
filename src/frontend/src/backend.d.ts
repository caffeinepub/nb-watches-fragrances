import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ProductId = bigint;
export interface Product {
    featured: boolean;
    name: string;
    description: string;
    category: Category;
    price: bigint;
}
export enum Category {
    clothing = "clothing",
    watches = "watches",
    accessories = "accessories",
    shoes = "shoes",
    fragrances = "fragrances"
}
export interface backendInterface {
    getAllProducts(): Promise<Array<Product>>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getProductById(id: ProductId): Promise<Product>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
}

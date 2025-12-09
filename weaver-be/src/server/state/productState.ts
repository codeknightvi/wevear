import { Product } from "@/types/product";

let products: Product[] = [
  {
    id: 1,
    title: "iPhone 13 Pro 256GB",
    slug: "iphone-13-pro-256",
    description: "สภาพดีมาก ติดฟิล์มกระจก เคสแถมให้",
    price: 25000,
    condition: "like_new",
    category: "phone",
    brand: "Apple",
    is_sold: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Nintendo Switch OLED",
    slug: "nintendo-switch-oled",
    description: "มี joycon ครบ กล่องอยู่ เกมโหลดในเครื่อง",
    price: 9000,
    condition: "used",
    category: "console",
    brand: "Nintendo",
    is_sold: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

let nextId = products.length + 1;

type NewProductInput = Omit<
  Product,
  "id" | "created_at" | "updated_at" | "is_sold" | "sold_at"
> & {
  is_sold?: boolean;
  sold_at?: string;
};

export const productState = {
  all(): Product[] {
    return products;
  },

  findById(id: number): Product | undefined {
    return products.find((p) => p.id === id);
  },

  insert(input: NewProductInput): Product {
    const now = new Date().toISOString();
    const product: Product = {
      id: nextId++,
      title: input.title,
      slug: input.slug,
      description: input.description,
      price: input.price,
      condition: input.condition,
      category: input.category,
      brand: input.brand,
      is_sold: input.is_sold ?? false,
      sold_at: input.sold_at,
      created_at: now,
      updated_at: now,
    };

    products.push(product);
    return product;
  },
};

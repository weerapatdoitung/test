// src/app/dashboard/types.ts

import { z } from "zod";


export const productSchema = z.object({
  name: z.string().min(1, "Please enter product name"),
  description: z.string().optional(),
  price: z.coerce.number().min(0, "Price must be at least 0"),

  categoryId: z.coerce.number().min(1, "Please select a category"), // เพิ่ม categoryId

  image: z.any().optional(), 
});


export type ProductFormValues = z.infer<typeof productSchema>;


export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;

  image: string | null;

  
  created_at: Date;

  categoryId: number | null; 
  category?: {
    id: number;
    name: string;
  } | null;
}
import { supabase } from "./supabase";

export interface Category {
  id?: string;
  user_id?: string;
  name: string;
  color?: string;
}

export const getCategories =
  async () => {
    const { data, error } =
      await supabase
        .from("categories")
        .select("*")
        .order("name");

    if (error) throw error;

    return data;
  };

export const addCategory =
  async (
    category: Category
  ) => {
    const {
      data: { user },
    } =
      await supabase.auth.getUser();

    const { data, error } =
      await supabase
        .from("categories")
        .insert([
          {
            ...category,
            user_id: user?.id,
          },
        ])
        .select()
        .single();

    if (error) throw error;

    return data;
  };

export const updateCategory =
  async (
    id: string,
    category: Partial<Category>
  ) => {
    const { data, error } =
      await supabase
        .from("categories")
        .update(category)
        .eq("id", id)
        .select()
        .single();

    if (error) throw error;

    return data;
  };

export const deleteCategory =
  async (id: string) => {
    const { error } =
      await supabase
        .from("categories")
        .delete()
        .eq("id", id);

    if (error) throw error;
  };
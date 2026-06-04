import { supabase } from "./supabase";

export interface Budget {
  id?: string;
  category_id?: string;
  budget_amount: number;
  month: number;
  year: number;
}

export const getBudgets = async () => {
  const { data, error } = await supabase
    .from("budgets")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) throw error;

  return data;
};

export const addBudget = async (
  budget: Budget
) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } =
    await supabase
      .from("budgets")
      .insert([
        {
          ...budget,
          user_id: user?.id,
        },
      ])
      .select()
      .single();

  if (error) throw error;

  return data;
};

export const deleteBudget =
  async (id: string) => {
    const { error } =
      await supabase
        .from("budgets")
        .delete()
        .eq("id", id);

    if (error) throw error;
  };
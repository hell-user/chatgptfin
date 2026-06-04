import { supabase } from "./supabase";

export interface Expense {
  id?: string;
  user_id?: string;

  amount: number;

  category_id?: string;

  expense_type: string;

  payment_method?: string;

  merchant_name?: string;

  place_name?: string;

  notes?: string;

  expense_date: string;
}

export const getExpenses =
  async () => {
    const { data, error } =
      await supabase
        .from("expenses")
        .select(`
          *,
          categories (
            name
          )
        `)
        .order(
          "expense_date",
          {
            ascending: false,
          }
        );

    if (error) throw error;

    return data;
  };

export const addExpense =
  async (
    expense: Expense
  ) => {
    const {
      data: { user },
    } =
      await supabase.auth.getUser();

    const { data, error } =
      await supabase
        .from("expenses")
        .insert([
          {
            ...expense,
            user_id: user?.id,
          },
        ])
        .select()
        .single();

    if (error) throw error;

    return data;
  };

export const deleteExpense =
  async (id: string) => {
    const { error } =
      await supabase
        .from("expenses")
        .delete()
        .eq("id", id);

    if (error) throw error;
  };

export const updateExpense =
  async (
    id: string,
    expense: Partial<Expense>
  ) => {
    const { data, error } =
      await supabase
        .from("expenses")
        .update(expense)
        .eq("id", id)
        .select()
        .single();

    if (error) throw error;

    return data;
  };
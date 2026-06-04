import { supabase } from "./supabase";

export interface Income {
  id?: string;
  user_id?: string;
  amount: number;
  source: string;
  notes?: string;
  recurring?: boolean;
  date: string;
}

export const getIncome = async () => {
  const { data, error } = await supabase
    .from("income")
    .select("*")
    .order("date", {
      ascending: false,
    });

  if (error) throw error;

  return data;
};

export const addIncome = async (
  income: Income
) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } =
    await supabase
      .from("income")
      .insert([
        {
          ...income,
          user_id: user?.id,
        },
      ])
      .select()
      .single();

  if (error) throw error;

  return data;
};

export const updateIncome =
  async (
    id: string,
    income: Partial<Income>
  ) => {
    const { data, error } =
      await supabase
        .from("income")
        .update(income)
        .eq("id", id)
        .select()
        .single();

    if (error) throw error;

    return data;
  };

export const deleteIncome =
  async (id: string) => {
    const { error } =
      await supabase
        .from("income")
        .delete()
        .eq("id", id);

    if (error) throw error;
  };
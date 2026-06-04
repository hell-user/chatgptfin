import { supabase } from "./supabase";

export interface SavingsGoal {
  id?: string;

  goal_name: string;

  target_amount: number;

  current_amount: number;

  target_date?: string;
}

export const getGoals =
  async () => {
    const { data, error } =
      await supabase
        .from("savings_goals")
        .select("*")
        .order("created_at", {
          ascending: false,
        });

    if (error) throw error;

    return data;
  };

export const addGoal =
  async (
    goal: SavingsGoal
  ) => {
    const {
      data: { user },
    } =
      await supabase.auth.getUser();

    const { data, error } =
      await supabase
        .from("savings_goals")
        .insert([
          {
            ...goal,
            user_id: user?.id,
          },
        ])
        .select()
        .single();

    if (error) throw error;

    return data;
  };

export const deleteGoal =
  async (id: string) => {
    const { error } =
      await supabase
        .from("savings_goals")
        .delete()
        .eq("id", id);

    if (error) throw error;
  };
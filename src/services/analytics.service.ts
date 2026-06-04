import { supabase } from "./supabase";

export const getAnalyticsData =
  async () => {

    const { data: income } =
      await supabase
        .from("income")
        .select("*");

    const { data: expenses } =
      await supabase
        .from("expenses")
        .select("*");

    return {
      income: income || [],
      expenses: expenses || [],
    };
  };
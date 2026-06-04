import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import CategoryForm from "../../components/categories/CategoryForm";

import CategoryList from "../../components/categories/CategoryList";

import {
  addCategory,
  deleteCategory,
  getCategories,
} from "../../services/category.service";

export default function CategoriesPage() {

  const [categories,
    setCategories] =
    useState<any[]>([]);

  const loadCategories =
    async () => {
      const data =
        await getCategories();

      setCategories(data);
    };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAdd =
    async (
      category: any
    ) => {
      await addCategory(
        category
      );

      loadCategories();
    };

  const handleDelete =
    async (
      id: string
    ) => {
      await deleteCategory(
        id
      );

      loadCategories();
    };

  return (
    <DashboardLayout>

      <div className="grid lg:grid-cols-2 gap-6">

        <CategoryForm
          onSubmit={
            handleAdd
          }
        />

        <CategoryList
          categories={
            categories
          }
          onDelete={
            handleDelete
          }
        />

      </div>

    </DashboardLayout>
  );
}
import Category, { categoryMetadata, categoryPaths, type CategoryProps } from "@/app/(en)/services/category";

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryPaths();
}

export async function generateMetadata({params}: CategoryProps) {
  return categoryMetadata((await params).category, "en");
}

export default async function CategoryPage({params}: CategoryProps) {
  return <Category slug={(await params).category} lang="en"/>;
}

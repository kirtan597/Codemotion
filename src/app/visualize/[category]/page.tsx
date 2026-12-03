import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { ALGORITHMS } from '@/lib/algorithms/registry';

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  
  const algorithms = ALGORITHMS.filter(
    (algo) => algo.category === category
  );

  if (algorithms.length === 0) {
    return {
      title: 'Category Not Found',
    };
  }

  const categoryName = algorithms[0]?.categoryName || category;

  return {
    title: `${categoryName} Algorithms | CodeMotion`,
    description: `Explore ${categoryName} algorithms with interactive visualizations`,
  };
}

export async function generateStaticParams() {
  const categories = new Set(
    ALGORITHMS.map((algo) => algo.category)
  );

  return Array.from(categories).map((category) => ({
    category,
  }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  
  const algorithms = ALGORITHMS.filter(
    (algo) => algo.category === category
  );

  if (algorithms.length === 0) {
    notFound();
  }

  // Redirect to home page with category filter
  // The home page should handle showing algorithms for this category
  redirect(`/?category=${category}`);
}

import type { FoodItem, ApiResponse } from "@/types"

const mockFoodItems: FoodItem[] = [
  {
    id: 1,
    name: "Tom's Burgers",
    image: "/delicious-burger.png",
    rating: 4.5,
    price: 12.99,
    category: "Fast Food",
    tags: ["Trending"],
  },
  {
    id: 2,
    name: "Grilled Sandwich",
    image: "/grilled-sandwich.png",
    rating: 4.2,
    price: 8.99,
    category: "Sandwich",
    tags: ["Healthy"],
  },
  {
    id: 3,
    name: "Pancake",
    image: "/fluffy-pancakes.png",
    rating: 4.7,
    price: 6.99,
    category: "Breakfast",
    tags: ["Sweet"],
  },
  {
    id: 4,
    name: "Cup Cake",
    image: "/colorful-cupcakes.png",
    rating: 4.3,
    price: 4.99,
    category: "Dessert",
    tags: ["Sweet"],
  },
  {
    id: 5,
    name: "Creamy Steak",
    image: "/juicy-steak-with-sauce.png",
    rating: 4.8,
    price: 24.99,
    category: "Main Course",
    tags: ["Premium"],
  },
  {
    id: 6,
    name: "Salad with Chicken",
    image: "/fresh-chicken-salad.png",
    rating: 4.4,
    price: 14.99,
    category: "Healthy",
    tags: ["Healthy"],
  },
  {
    id: 7,
    name: "Indian Spicy Soup",
    image: "/spicy-indian-soup.png",
    rating: 4.6,
    price: 9.99,
    category: "Soup",
    tags: ["Spicy"],
  },
  {
    id: 8,
    name: "Grilled Chicken",
    image: "/grilled-chicken-breast.png",
    rating: 4.5,
    price: 18.99,
    category: "Main Course",
    tags: ["Healthy"],
  },
]

export async function getFeaturedMeals(): Promise<ApiResponse<FoodItem[]>> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  return {
    data: mockFoodItems,
    success: true,
    message: "Featured meals fetched successfully",
  }
}

export async function searchFood(query: string, location: string): Promise<ApiResponse<FoodItem[]>> {
  await new Promise((resolve) => setTimeout(resolve, 300))

  const filteredItems = mockFoodItems.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase()),
  )

  return {
    data: filteredItems,
    success: true,
    message: `Found ${filteredItems.length} results for "${query}" in ${location}`,
  }
}

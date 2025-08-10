import { Star } from "lucide-react"
import type { FoodItem } from "@/types/index"

interface FoodCardProps {
  item: FoodItem
}

export default function FoodCard({ item }: FoodCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-48 object-cover" />
        <div className="absolute top-2 left-2">
          {item.tags.map((tag, index) => (
            <span
              key={index}
              className={`inline-block px-2 py-1 rounded-full text-xs font-semibold mr-1 ${
                tag === "Trending"
                  ? "bg-blue-500 text-white"
                  : tag === "Healthy"
                    ? "bg-green-500 text-white"
                    : tag === "Sweet"
                      ? "bg-yellow-500 text-white"
                      : tag === "Premium"
                        ? "bg-purple-500 text-white"
                        : tag === "Spicy"
                          ? "bg-red-500 text-white"
                          : "bg-gray-500 text-white"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(item.rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
              />
            ))}
            <span className="ml-1 text-sm text-gray-600">({item.rating})</span>
          </div>
        </div>

        <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-2">{item.category}</p>
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-orange-500">${item.price}</span>
          <span className="text-sm text-green-600 bg-green-100 px-2 py-1 rounded">Open</span>
        </div>
      </div>
    </div>
  )
}

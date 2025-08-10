export interface FoodItem {
  id: number
  name: string
  image: string
  rating: number
  price: number
  category: string
  tags: string[]
}

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

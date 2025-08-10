"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Search } from "lucide-react"
import { searchFood } from "@/api/api"

export default function HeroSection() {
  const [location, setLocation] = useState("")
  const [foodQuery, setFoodQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async () => {
    if (!foodQuery.trim()) return

    setIsSearching(true)
    try {
      const result = await searchFood(foodQuery, location || "Current Location")
      console.log("Search results:", result)
      // Here you would typically update the UI with search results
    } catch (error) {
      console.error("Search failed:", error)
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <section className="bg-gradient-to-r from-orange-400 to-yellow-400 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Are you starving?</h1>
            <p className="text-lg md:text-xl mb-8 opacity-90">
              Within a few clicks, find meals that are accessible near you
            </p>

            <div className="bg-white rounded-lg p-4 shadow-lg">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex items-center flex-1 border-r border-gray-200 pr-4">
                  <MapPin className="w-5 h-5 text-orange-500 mr-2" />
                  <Input
                    placeholder="Enter Your Address"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="border-0 focus-visible:ring-0 text-gray-700"
                  />
                </div>
                <div className="flex items-center flex-1">
                  <Search className="w-5 h-5 text-orange-500 mr-2" />
                  <Input
                    placeholder="Find food"
                    value={foodQuery}
                    onChange={(e) => setFoodQuery(e.target.value)}
                    className="border-0 focus-visible:ring-0 text-gray-700"
                    onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <Button
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8"
                >
                  {isSearching ? "Searching..." : "Find Food"}
                </Button>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 bg-pink-500 rounded-full"></div>
              <img
                src="/delicious-food-bowl.png"
                alt="Delicious Food"
                className="absolute inset-4 w-72 h-72 object-cover rounded-full"
              />
              <div className="absolute bottom-4 right-4 bg-pink-500 text-white px-4 py-2 rounded-full font-semibold">
                Shalom Adeniyi
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

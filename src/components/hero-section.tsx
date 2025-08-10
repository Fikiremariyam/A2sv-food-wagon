"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Search , Bike, Handbag  } from "lucide-react"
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
    <section className="bg-gradient-to-r from-orange-400 to-yellow-400 relative overflow-hidden  max-h-[400px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Are you starving?</h1>
            <p className="text-lg md:text-xl mb-8 opacity-90">
              Within a few clicks, find meals that are accessible near you
            </p>

            <div className="bg-white rounded-lg p-4 shadow-lg">
              
              
              <div className="flex flex-col md:flex-row items-center gap-1 my-3">
          <Button
            onClick={handleSearch}
            disabled={isSearching}
            className="bg-orange-600  hover:text-orange-600 text-white "
          >
            <Bike  className="w-5 h-5 text-white  mr-2" />
            {isSearching ? "Searching..." : "Dilevery"}
          </Button>


          <Button
            onClick={handleSearch}
            disabled={isSearching}
            className="bg-gray-300 hover:bg-orange-600  text-white "
          >
            <Handbag className="w-5 h-5 text-white mr-2" />
            {isSearching ? "Searching..." : "Pick Up "}
          </Button>
        </div>

          {/* Vertical divider */}
          <div className="hidden md:block w-full h-[1px] bg-orange-200 my-3" />

              <div className="flex flex-col md:flex-row gap-4">
              
                <div className="flex items-center flex-1">
                  <Search className="w-5 h-5 text-orange-500 mr-2" />
                  <Input
                    placeholder="Find Meal"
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
                  <Search className="w-5 h-5 text-white mr-2" />
                  
                  {isSearching ? "Searching..." : "Find Meal"}
                </Button>
              </div>
            </div>
          </div>

          <div className="relative">
          <div className="relative w-[20rem] h-[20rem] mx-auto rounded-full overflow-hidden">
            <img
              src="/bowelofnoodles.png"
              alt="Delicious Food"
              className="w-full h-full object-cover scale-120 object-[center_46%]"
            />
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}

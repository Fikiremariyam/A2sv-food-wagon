"use client"

import { Button } from "@/components/ui/button"
import { MapPin, User } from "lucide-react"

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="ml-2 text-xl font-bold text-gray-900">FoodWagon</span>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-orange-500 font-medium">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-500 font-medium">
              Browse Food
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-500 font-medium">
              Pages
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-500 font-medium">
              Blog
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="hidden md:flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              Deliver to
            </Button>
            <Button variant="ghost" size="sm" className="hidden md:flex items-center">
              <User className="w-4 h-4 mr-1" />
              Login
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">Get Started</Button>
          </div>
        </div>
      </div>
    </header>
  )
}

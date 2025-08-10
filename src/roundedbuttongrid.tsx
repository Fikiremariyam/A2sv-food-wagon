"use client"

import { Button } from "@/components/ui/button"

export default function Component() {
  const buttons = [
    { label: "Home", icon: "🏠" },
    { label: "Profile", icon: "👤" },
    { label: "Settings", icon: "⚙️" },
    { label: "Messages", icon: "💬" },
    { label: "Notifications", icon: "🔔" },
    { label: "Search", icon: "🔍" },
    { label: "Favorites", icon: "❤️" },
    { label: "Calendar", icon: "📅" },
    { label: "Photos", icon: "📸" },
    { label: "Music", icon: "🎵" },
    { label: "Videos", icon: "🎥" },
    { label: "Documents", icon: "📄" },
    { label: "Downloads", icon: "⬇️" },
    { label: "Maps", icon: "🗺️" },
    { label: "Weather", icon: "🌤️" },
    { label: "Calculator", icon: "🧮" },
    { label: "Camera", icon: "📷" },
    { label: "Gallery", icon: "🖼️" },
    { label: "Contacts", icon: "📞" },
    { label: "Email", icon: "📧" },
  ]

  const handleButtonClick = (label: string) => {
    console.log(`${label} button clicked`)
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-center mb-8">App Menu</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {buttons.map((button, index) => (
          <Button
            key={index}
            variant="outline"
            className="h-20 w-full rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
            onClick={() => handleButtonClick(button.label)}
          >
            <span className="text-2xl">{button.icon}</span>
            <span className="text-xs font-medium">{button.label}</span>
          </Button>
        ))}
      </div>
    </div>
  )
}

"use client"

import Navbar from "@/components/navbar/Navbar"

export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex flex-col min-h-screen ">
      <Navbar/>
      <main>
        {children}
      </main>

    </div>
  )
}

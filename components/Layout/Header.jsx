"use client"

import { useState, useEffect } from "react"
import { Menu, IndianRupee, TrendingUp } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { UserMenu } from "./UserMenu"
import { ThemeToggle } from "./ThemeToggle"
import { Card } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"

export function Header({ onMenuClick, user: userProp, farmName: farmNameProp }) {
  const { user: authUser, profile } = useAuth()
  
  // Use auth data if available, otherwise fall back to props
  const user = authUser || userProp
  const farmName = profile?.farm_name || farmNameProp
  const [stats, setStats] = useState({
    totalExpenses: 0,
    totalRevenue: 0,
  })

  // TODO: Fetch actual stats from Supabase
  useEffect(() => {
    // Placeholder - replace with actual data fetching
    // const fetchStats = async () => {
    //   const { data } = await supabase.rpc('get_user_stats', { user_id: user.id })
    //   setStats(data)
    // }
    // if (user) fetchStats()
  }, [user])

  const netProfit = stats.totalRevenue - stats.totalExpenses

  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Farm name - hidden on mobile */}
        {farmName && (
          <div className="hidden md:flex items-center">
            <h2 className="text-lg font-semibold text-foreground">
              {farmName}
            </h2>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Actions */}
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <UserMenu user={user} farmName={farmName} />
        </div>
      </div>
    </header>
  )
}


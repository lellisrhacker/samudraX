"use client"

import { motion } from "framer-motion"
import { AlertTriangle, Shield, Users, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AnimatedCounter } from "./animated-counter"

const mockStats = {
  liveAlerts: 247,
  activeSentinels: 1834,
  reportsToday: 89,
  coastlineProtected: 2847,
}

interface LandingPageProps {
  onReportClick: () => void
}

export const LandingPage = ({ onReportClick }: LandingPageProps) => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/placeholder-5h9l4.png')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="p-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-white">INCOIS Citizen Sentinel</span>
            </div>
            <div className="hidden md:flex items-center space-x-6 text-white/80">
              <span>About</span>
              <span>Reports</span>
              <span>Contact</span>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 text-balance">
              Your Report,
              <br />
              <span className="text-primary">Their Shield.</span>
            </h1>
            <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto text-pretty">
              Join thousands of coastal guardians protecting India's shoreline. Report hazards, earn rewards, save
              lives.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={onReportClick}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-2xl"
              >
                <AlertTriangle className="mr-3 h-6 w-6" />
                Report a Hazard Now
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Cards */}
        <div className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Live Alerts Today", value: mockStats.liveAlerts, icon: AlertTriangle },
              { label: "Active Citizen Sentinels", value: mockStats.activeSentinels, icon: Users },
              { label: "Reports Today", value: mockStats.reportsToday, icon: TrendingUp },
              { label: "Coastline Protected (km)", value: mockStats.coastlineProtected, icon: Shield },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-card/20 backdrop-blur-md border-white/20 hover:bg-card/30 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                    <div className="text-3xl font-bold text-white mb-2">
                      <AnimatedCounter end={stat.value} />
                    </div>
                    <div className="text-sm text-white/70">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { motion } from "framer-motion"
import { Shield, PlusCircle, Award, Trophy, Zap, CheckCircle, Eye, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

// Mock data for Kratika Mishra
const mockUserData = {
  name: "Kratika Mishra",
  rank: "Coastal Guardian",
  points: 1250,
  level: 5,
  nextLevelPoints: 1500,
  badges: ["First Reporter", "Verified Contributor", "Ocean Protector", "Alert Champion"],
  reports: [
    { id: 1, title: "Coastal Erosion - Marina Beach", status: "Verified", date: "2024-01-15", points: 100 },
    { id: 2, title: "Oil Spill - Kovalam Coast", status: "AI Analyzing", date: "2024-01-12", points: 75 },
    { id: 3, title: "Unusual Wave Pattern", status: "Pending", date: "2024-01-10", points: 50 },
  ],
}

const mockLeaderboard = [
  { name: "Kratika Mishra", points: 1250, rank: 1 },
  { name: "Arjun Patel", points: 1180, rank: 2 },
  { name: "Priya Sharma", points: 1050, rank: 3 },
  { name: "Vikram Singh", points: 980, rank: 4 },
  { name: "Anita Rao", points: 920, rank: 5 },
]

interface CitizenDashboardProps {
  onReportClick: () => void
}

export const CitizenDashboard = ({ onReportClick }: CitizenDashboardProps) => {
  const progressPercentage = (mockUserData.points / mockUserData.nextLevelPoints) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('/subtle-topographical-map-blue-digital-satellite-gr.jpg')`,
        }}
      />

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-white">INCOIS Citizen Sentinel</span>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                Level {mockUserData.level}
              </Badge>
              <div className="text-right">
                <div className="text-sm text-white/60">Welcome back,</div>
                <div className="font-semibold text-white">{mockUserData.name}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Three Panel Layout */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6">
          {/* Left Panel - Profile & Gamification */}
          <div className="space-y-6">
            {/* Profile Card */}
            <Card className="bg-card/20 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">KM</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{mockUserData.name}</h3>
                  <p className="text-primary font-semibold">{mockUserData.rank}</p>
                </div>

                {/* Points & Progress */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white/70">Points</span>
                    <span className="text-2xl font-bold text-primary">{mockUserData.points}</span>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm text-white/70 mb-2">
                      <span>Level {mockUserData.level}</span>
                      <span>{mockUserData.nextLevelPoints - mockUserData.points} to next level</span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                  </div>
                </div>

                {/* Badges */}
                <div className="mt-6">
                  <h4 className="text-white font-semibold mb-3">Earned Badges</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {mockUserData.badges.map((badge) => (
                      <div key={badge} className="flex items-center space-x-2 text-sm">
                        <Award className="h-4 w-4 text-yellow-400" />
                        <span className="text-white/80">{badge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center Panel - My Reports */}
          <div>
            <Card className="bg-card/20 backdrop-blur-md border-white/20 h-full">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-white mb-6">My Hazard Reports</h3>

                <div className="space-y-4">
                  {mockUserData.reports.map((report) => (
                    <motion.div
                      key={report.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-white/5 rounded-lg p-4 border border-white/10"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-white text-sm">{report.title}</h4>
                        <Badge
                          variant={
                            report.status === "Verified"
                              ? "default"
                              : report.status === "AI Analyzing"
                                ? "secondary"
                                : "outline"
                          }
                          className={
                            report.status === "Verified"
                              ? "bg-green-500/20 text-green-400 border-green-500/30"
                              : report.status === "AI Analyzing"
                                ? "bg-blue-500/20 text-blue-400 border-blue-500/30"
                                : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                          }
                        >
                          {report.status === "Verified" && <CheckCircle className="w-3 h-3 mr-1" />}
                          {report.status === "AI Analyzing" && <Eye className="w-3 h-3 mr-1" />}
                          {report.status === "Pending" && <Clock className="w-3 h-3 mr-1" />}
                          {report.status}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-white/60">{report.date}</span>
                        <span className="text-primary font-semibold">+{report.points} pts</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Actions & Leaderboard */}
          <div className="space-y-6">
            {/* Report Button */}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={onReportClick}
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg font-semibold rounded-xl"
              >
                <PlusCircle className="mr-3 h-6 w-6" />
                Report a New Hazard
              </Button>
            </motion.div>

            {/* Leaderboard */}
            <Card className="bg-card/20 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                  <Trophy className="mr-2 h-5 w-5 text-yellow-400" />
                  Top Coastal Guardians
                </h3>

                <div className="space-y-3">
                  {mockLeaderboard.map((user, index) => (
                    <div key={user.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            index === 0
                              ? "bg-yellow-500 text-black"
                              : index === 1
                                ? "bg-gray-400 text-black"
                                : index === 2
                                  ? "bg-amber-600 text-white"
                                  : "bg-white/20 text-white"
                          }`}
                        >
                          {user.rank}
                        </div>
                        <span
                          className={`text-sm ${user.name === mockUserData.name ? "text-primary font-semibold" : "text-white/80"}`}
                        >
                          {user.name}
                        </span>
                      </div>
                      <span className="text-sm text-primary font-semibold">{user.points}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card className="bg-card/20 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                  <Zap className="mr-2 h-5 w-5 text-green-400" />
                  Live System Status
                </h3>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm">AI Analysis</span>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Online</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm">Satellite Feed</span>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm">Alert System</span>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Ready</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

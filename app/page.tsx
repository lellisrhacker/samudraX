"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing-page"
import { RoleSelectionModal } from "@/components/role-selection-modal"
import { CitizenDashboard } from "@/components/citizen-dashboard"
import { ReportModal } from "@/components/report-modal"
import { SuccessAnimation } from "@/components/success-animation"

export default function App() {
  const [currentView, setCurrentView] = useState<"landing" | "dashboard">("landing")
  const [showRoleModal, setShowRoleModal] = useState(false)
  const [showReportModal, setShowReportModal] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleReportClick = () => {
    if (currentView === "landing") {
      setShowRoleModal(true)
    } else {
      setShowReportModal(true)
    }
  }

  const handleCitizenSelect = () => {
    setShowRoleModal(false)
    setCurrentView("dashboard")
  }

  const handleReportSubmit = () => {
    setShowReportModal(false)
    setShowSuccess(true)
  }

  const handleSuccessComplete = () => {
    setShowSuccess(false)
  }

  return (
    <div className="min-h-screen">
      {currentView === "landing" ? (
        <LandingPage onReportClick={handleReportClick} />
      ) : (
        <CitizenDashboard onReportClick={handleReportClick} />
      )}

      <RoleSelectionModal
        isOpen={showRoleModal}
        onClose={() => setShowRoleModal(false)}
        onCitizenSelect={handleCitizenSelect}
      />

      <ReportModal isOpen={showReportModal} onClose={() => setShowReportModal(false)} onSubmit={handleReportSubmit} />

      <SuccessAnimation isVisible={showSuccess} onComplete={handleSuccessComplete} />
    </div>
  )
}

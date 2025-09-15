"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Users, Shield, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface RoleSelectionModalProps {
  isOpen: boolean
  onClose: () => void
  onCitizenSelect: () => void
}

export const RoleSelectionModal = ({ isOpen, onClose, onCitizenSelect }: RoleSelectionModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl"
          >
            <div
              className="bg-cover bg-center rounded-2xl overflow-hidden"
              style={{
                backgroundImage: `url('/dark-abstract-digital-plexus-grid-technology-backg.jpg')`,
              }}
            >
              <div className="bg-gradient-to-br from-black/80 via-black/60 to-black/80 p-8">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>

                <div className="text-center mb-8">
                  <h2 className="text-4xl font-bold text-white mb-4">Select Your Role</h2>
                  <p className="text-white/70">Choose how you want to contribute to coastal safety</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Citizen Reporter Card */}
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onCitizenSelect}
                    className="cursor-pointer"
                  >
                    <Card className="bg-card/20 backdrop-blur-md border-primary/30 hover:border-primary/60 transition-all duration-300 h-full">
                      <CardContent className="p-8 text-center">
                        <div className="bg-primary/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                          <Users className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">Citizen Reporter</h3>
                        <p className="text-white/70 mb-4">
                          Report hazards, earn points, and help protect our coastline
                        </p>
                        <div className="flex items-center justify-center text-primary">
                          <span className="mr-2">Get Started</span>
                          <ChevronRight className="h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Authority Login Card */}
                  <motion.div whileHover={{ scale: 1.02, y: -5 }} className="cursor-pointer opacity-60">
                    <Card className="bg-card/20 backdrop-blur-md border-white/20 h-full">
                      <CardContent className="p-8 text-center">
                        <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                          <Shield className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">Authority Login</h3>
                        <p className="text-white/70 mb-4">Access administrative dashboard and manage reports</p>
                        <div className="flex items-center justify-center text-white/50">
                          <span className="mr-2">Coming Soon</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

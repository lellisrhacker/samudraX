"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AlertTriangle, Camera, FileText, MapPin, X, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface ReportModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: () => void
}

export const ReportModal = ({ isOpen, onClose, onSubmit }: ReportModalProps) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    hazardType: "",
    evidence: "",
    description: "",
    location: "",
  })

  const steps = [
    { number: 1, title: "Hazard", icon: AlertTriangle },
    { number: 2, title: "Evidence", icon: Camera },
    { number: 3, title: "Details", icon: FileText },
    { number: 4, title: "Location", icon: MapPin },
  ]

  const hazardTypes = [
    "Coastal Erosion",
    "Oil Spill",
    "Unusual Wave Pattern",
    "Marine Debris",
    "Water Discoloration",
    "Dead Marine Life",
    "Structural Damage",
    "Other",
  ]

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    } else {
      onSubmit()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const resetForm = () => {
    setCurrentStep(1)
    setFormData({
      hazardType: "",
      evidence: "",
      description: "",
      location: "",
    })
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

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
            onClick={handleClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden"
          >
            <Card className="bg-card/95 backdrop-blur-md border-white/20">
              <CardContent className="p-0">
                {/* Header */}
                <div className="p-6 border-b border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-white">Report New Hazard</h2>
                    <button onClick={handleClose} className="text-white/60 hover:text-white transition-colors">
                      <X className="h-6 w-6" />
                    </button>
                  </div>

                  {/* Progress Indicator */}
                  <div className="flex items-center space-x-4">
                    {steps.map((step, index) => (
                      <React.Fragment key={step.number}>
                        <div className="flex items-center space-x-2">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                              currentStep >= step.number ? "bg-primary text-white" : "bg-white/20 text-white/60"
                            }`}
                          >
                            {currentStep > step.number ? <CheckCircle className="h-4 w-4" /> : step.number}
                          </div>
                          <span
                            className={`text-sm font-medium ${
                              currentStep >= step.number ? "text-white" : "text-white/60"
                            }`}
                          >
                            {step.title}
                          </span>
                        </div>
                        {index < steps.length - 1 && (
                          <div className={`flex-1 h-0.5 ${currentStep > step.number ? "bg-primary" : "bg-white/20"}`} />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Form Content */}
                <div className="p-6 min-h-[400px]">
                  <AnimatePresence mode="wait">
                    {/* Step 1: Hazard Type */}
                    {currentStep === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-2">
                            What type of hazard are you reporting?
                          </h3>
                          <p className="text-white/70">
                            Select the category that best describes the hazard you observed.
                          </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {hazardTypes.map((type) => (
                            <motion.button
                              key={type}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setFormData({ ...formData, hazardType: type })}
                              className={`p-4 rounded-lg border-2 transition-all text-left ${
                                formData.hazardType === type
                                  ? "border-primary bg-primary/20 text-white"
                                  : "border-white/20 bg-white/5 text-white/80 hover:border-white/40"
                              }`}
                            >
                              <AlertTriangle className="h-5 w-5 mb-2" />
                              <div className="font-medium">{type}</div>
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Step 2: Evidence */}
                    {currentStep === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-2">Upload Evidence</h3>
                          <p className="text-white/70">Add photos or videos to support your report.</p>
                        </div>

                        <div className="border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                          <Camera className="h-12 w-12 text-white/60 mx-auto mb-4" />
                          <p className="text-white/80 mb-2">Drag and drop files here, or click to browse</p>
                          <p className="text-white/60 text-sm">Supports JPG, PNG, MP4 (Max 10MB)</p>
                          <Button
                            variant="outline"
                            className="mt-4 border-white/30 text-white hover:bg-white/10 bg-transparent"
                          >
                            Choose Files
                          </Button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3: Details */}
                    {currentStep === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-2">Describe the Hazard</h3>
                          <p className="text-white/70">Provide detailed information about what you observed.</p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-white font-medium mb-2">Description</label>
                            <Textarea
                              placeholder="Describe the hazard in detail..."
                              value={formData.description}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              className="bg-white/10 border-white/20 text-white placeholder:text-white/50 min-h-[120px]"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-white font-medium mb-2">Severity Level</label>
                              <select className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white">
                                <option value="">Select severity</option>
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                                <option value="critical">Critical</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-white font-medium mb-2">Time Observed</label>
                              <Input type="datetime-local" className="bg-white/10 border-white/20 text-white" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 4: Location */}
                    {currentStep === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-2">Specify Location</h3>
                          <p className="text-white/70">Mark the exact location where you observed the hazard.</p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-white font-medium mb-2">Address or Landmark</label>
                            <Input
                              placeholder="Enter location details..."
                              value={formData.location}
                              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                              className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                            />
                          </div>

                          {/* Interactive Map Placeholder */}
                          <div className="bg-white/10 border border-white/20 rounded-lg overflow-hidden">
                            <div
                              className="h-64 bg-cover bg-center relative"
                              style={{
                                backgroundImage: `url('/interactive-map-interface-coastal-area-india-satel.jpg')`,
                              }}
                            >
                              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                <div className="bg-white/90 rounded-lg p-4 text-center">
                                  <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
                                  <p className="text-slate-800 font-medium">Click to mark location</p>
                                  <p className="text-slate-600 text-sm">Drag to adjust position</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-white/20 flex justify-between">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                    className="border-white/30 text-white hover:bg-white/10 bg-transparent"
                  >
                    Previous
                  </Button>

                  <Button onClick={handleNext} className="bg-primary hover:bg-primary/90 text-white">
                    {currentStep === 4 ? "Submit Report" : "Next"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

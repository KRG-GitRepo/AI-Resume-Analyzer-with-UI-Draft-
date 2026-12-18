"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ATSScore } from "@/lib/types"

interface ATSScoreCardProps {
  score: ATSScore
}

export function ATSScoreCard({ score }: ATSScoreCardProps) {
  const getScoreColor = (value: number) => {
    if (value >= 80) return "text-chart-3"
    if (value >= 60) return "text-chart-4"
    return "text-destructive"
  }

  const getScoreLabel = (value: number) => {
    if (value >= 80) return "Excellent"
    if (value >= 60) return "Good"
    if (value >= 40) return "Fair"
    return "Needs Work"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>ATS Compatibility Score</CardTitle>
        <CardDescription>How well your resume passes ATS filters</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Score */}
        <div className="flex items-center gap-8">
          <div className="relative">
            <svg className="h-32 w-32 -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                className="text-muted"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="56"
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                strokeLinecap="round"
                initial={{ strokeDasharray: "0 352" }}
                animate={{ strokeDasharray: `${(score.overall / 100) * 352} 352` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={getScoreColor(score.overall)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className={`text-4xl font-bold ${getScoreColor(score.overall)}`}
              >
                {score.overall}
              </motion.span>
              <span className="text-xs text-muted-foreground">out of 100</span>
            </div>
          </div>
          <div>
            <div className={`text-lg font-semibold ${getScoreColor(score.overall)}`}>
              {getScoreLabel(score.overall)}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Your resume is {score.overall >= 70 ? "well optimized" : "below average"} for ATS systems.
              {score.overall < 70 && " Follow the suggestions to improve."}
            </p>
          </div>
        </div>

        {/* Breakdown */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Score Breakdown</h4>
          {Object.entries(score.breakdown).map(([key, value], index) => (
            <motion.div 
              key={key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 * index }}
            >
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="capitalize">{key}</span>
                <span className={`font-medium ${getScoreColor(value)}`}>{value}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className={`h-full rounded-full ${
                    value >= 80 ? 'bg-chart-3' :
                    value >= 60 ? 'bg-chart-4' :
                    'bg-destructive'
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

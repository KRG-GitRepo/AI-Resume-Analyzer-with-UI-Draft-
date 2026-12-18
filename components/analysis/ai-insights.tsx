"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AIAnalysis } from "@/lib/types"
import { 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  Lightbulb,
  Briefcase,
  Sparkles,
  RefreshCw
} from "lucide-react"

interface AIInsightsProps {
  analysis: AIAnalysis
}

export function AIInsights({ analysis }: AIInsightsProps) {
  const [isRewriting, setIsRewriting] = useState<number | null>(null)
  const [rewrittenItems, setRewrittenItems] = useState<Record<number, string>>({})

  const handleRewrite = async (index: number, original: string) => {
    setIsRewriting(index)
    // Simulate AI rewriting
    await new Promise(resolve => setTimeout(resolve, 1500))
    const improved = `${original} - Enhanced with quantifiable metrics and action-oriented language for maximum impact.`
    setRewrittenItems(prev => ({ ...prev, [index]: improved }))
    setIsRewriting(null)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* AI Summary */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI-Generated Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">{analysis.summary}</p>
        </CardContent>
      </Card>

      {/* Strengths */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-chart-3">
            <TrendingUp className="h-5 w-5" />
            Strengths
          </CardTitle>
          <CardDescription>What makes your resume stand out</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {analysis.strengths.map((strength, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-start gap-3 rounded-lg border border-chart-3/20 bg-chart-3/5 p-3"
              >
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-chart-3/20">
                  <TrendingUp className="h-3 w-3 text-chart-3" />
                </div>
                <span className="text-sm">{strength}</span>
              </motion.li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Weaknesses */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <TrendingDown className="h-5 w-5" />
            Areas for Improvement
          </CardTitle>
          <CardDescription>Aspects that need attention</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {analysis.weaknesses.map((weakness, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-start gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-3"
              >
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive/20">
                  <TrendingDown className="h-3 w-3 text-destructive" />
                </div>
                <span className="text-sm">{weakness}</span>
              </motion.li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Missing Skills */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-chart-4">
            <AlertCircle className="h-5 w-5" />
            Missing Skills
          </CardTitle>
          <CardDescription>Skills you might want to add</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {analysis.missingSkills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="rounded-full border border-chart-4/30 bg-chart-4/10 px-3 py-1 text-sm text-chart-4"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommended Roles */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Briefcase className="h-5 w-5" />
            Recommended Roles
          </CardTitle>
          <CardDescription>Jobs that match your profile</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {analysis.recommendedRoles.map((role, index) => (
              <motion.div
                key={role}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 p-3"
              >
                <Briefcase className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{role}</span>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Improvement Suggestions with AI Rewrite */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-chart-4" />
            AI-Powered Improvements
          </CardTitle>
          <CardDescription>Click &quot;Rewrite&quot; to get AI-improved versions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analysis.improvements.map((improvement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="rounded-lg border border-border p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className={`text-sm ${rewrittenItems[index] ? 'text-muted-foreground line-through' : ''}`}>
                      {improvement}
                    </p>
                    {rewrittenItems[index] && (
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 rounded-lg bg-primary/5 p-3 text-sm text-primary"
                      >
                        {rewrittenItems[index]}
                      </motion.p>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRewrite(index, improvement)}
                    disabled={isRewriting === index || !!rewrittenItems[index]}
                    className="shrink-0 gap-2"
                  >
                    {isRewriting === index ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        Rewriting...
                      </>
                    ) : rewrittenItems[index] ? (
                      "Rewritten"
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        AI Rewrite
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

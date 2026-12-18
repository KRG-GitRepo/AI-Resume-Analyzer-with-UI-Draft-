"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { JobMatch } from "@/lib/types"
import { 
  Target, 
  CheckCircle2, 
  XCircle, 
  Lightbulb,
  Loader2,
  ArrowRight
} from "lucide-react"

interface JobMatchAnalyzerProps {
  initialMatch: JobMatch
}

export function JobMatchAnalyzer({ initialMatch }: JobMatchAnalyzerProps) {
  const [jobDescription, setJobDescription] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [match, setMatch] = useState<JobMatch | null>(initialMatch)

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) return
    
    setIsAnalyzing(true)
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Generate mock results based on input
    setMatch({
      matchPercentage: Math.floor(Math.random() * 30) + 60,
      missingKeywords: [
        "Leadership experience",
        "Project management",
        "Stakeholder communication"
      ],
      matchedKeywords: [
        "JavaScript",
        "React",
        "Team collaboration",
        "Problem-solving"
      ],
      recommendations: [
        "Add more leadership-oriented language to your experience section",
        "Highlight any project management experience you have",
        "Include specific examples of stakeholder interactions"
      ]
    })
    setIsAnalyzing(false)
  }

  const getMatchColor = (percentage: number) => {
    if (percentage >= 80) return "text-chart-3"
    if (percentage >= 60) return "text-chart-4"
    return "text-destructive"
  }

  return (
    <div className="space-y-6">
      {/* Job Description Input */}
      <Card>
        <CardHeader>
          <CardTitle>Job Description</CardTitle>
          <CardDescription>
            Paste a job description to see how well your resume matches
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            rows={6}
            className="resize-none"
          />
          <Button 
            onClick={handleAnalyze} 
            disabled={!jobDescription.trim() || isAnalyzing}
            className="w-full sm:w-auto"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Target className="mr-2 h-4 w-4" />
                Analyze Match
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Match Results */}
      {match && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid gap-6 lg:grid-cols-2"
        >
          {/* Match Score */}
          <Card>
            <CardHeader>
              <CardTitle>Match Score</CardTitle>
              <CardDescription>How well your resume fits this job</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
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
                      animate={{ strokeDasharray: `${(match.matchPercentage / 100) * 352} 352` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={getMatchColor(match.matchPercentage)}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-3xl font-bold ${getMatchColor(match.matchPercentage)}`}>
                      {match.matchPercentage}%
                    </span>
                    <span className="text-xs text-muted-foreground">Match</span>
                  </div>
                </div>
                <div>
                  <div className={`text-lg font-semibold ${getMatchColor(match.matchPercentage)}`}>
                    {match.matchPercentage >= 80 ? "Strong Match" :
                     match.matchPercentage >= 60 ? "Good Match" : "Needs Improvement"}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {match.matchPercentage >= 70
                      ? "Your resume aligns well with this position."
                      : "Consider tailoring your resume for this role."}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Keywords Analysis */}
          <Card>
            <CardHeader>
              <CardTitle>Keyword Analysis</CardTitle>
              <CardDescription>Keywords found and missing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="mb-2 flex items-center gap-2 text-sm font-medium text-chart-3">
                  <CheckCircle2 className="h-4 w-4" />
                  Matched Keywords
                </h4>
                <div className="flex flex-wrap gap-2">
                  {match.matchedKeywords.map((keyword) => (
                    <Badge key={keyword} variant="outline" className="border-chart-3/30 bg-chart-3/10 text-chart-3">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="mb-2 flex items-center gap-2 text-sm font-medium text-destructive">
                  <XCircle className="h-4 w-4" />
                  Missing Keywords
                </h4>
                <div className="flex flex-wrap gap-2">
                  {match.missingKeywords.map((keyword) => (
                    <Badge key={keyword} variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-chart-4" />
                Recommendations
              </CardTitle>
              <CardDescription>How to improve your match score</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {match.recommendations.map((rec, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3 rounded-lg border border-chart-4/20 bg-chart-4/5 p-4"
                  >
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-chart-4" />
                    <span className="text-sm">{rec}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}

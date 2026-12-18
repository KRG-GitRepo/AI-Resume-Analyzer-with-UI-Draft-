"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockATSScore, mockAnalysisHistory, mockUser, mockAIAnalysis } from "@/lib/mock-data"
import { 
  Upload, 
  TrendingUp, 
  Clock, 
  FileText, 
  ArrowRight,
  Target,
  Lightbulb,
  AlertCircle
} from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-bold md:text-3xl">
          Welcome back, {mockUser.name.split(' ')[0]}
        </h1>
        <p className="mt-1 text-muted-foreground">
          Here&apos;s an overview of your resume analysis journey.
        </p>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Link href="/dashboard/upload">
          <Card className="group cursor-pointer transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/10">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <Upload className="h-6 w-6" />
              </div>
              <div>
                <div className="font-semibold">Upload Resume</div>
                <div className="text-sm text-muted-foreground">Start new analysis</div>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">{mockATSScore.overall}</div>
              <div className="text-sm text-muted-foreground">Latest ATS Score</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-3/10 text-chart-3">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">+23%</div>
              <div className="text-sm text-muted-foreground">Score Improvement</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-chart-4/10 text-chart-4">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">{mockAnalysisHistory.length}</div>
              <div className="text-sm text-muted-foreground">Total Analyses</div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Analysis</CardTitle>
                <CardDescription>Your latest resume analysis results</CardDescription>
              </div>
              <Link href="/dashboard/analysis/1">
                <Button variant="ghost" size="sm" className="gap-1">
                  View Details
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                {/* ATS Score Circle */}
                <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-muted/30 p-6">
                  <div className="relative">
                    <svg className="h-32 w-32 -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="12"
                        className="text-muted"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray={`${(mockATSScore.overall / 100) * 352} 352`}
                        className="text-primary transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold">{mockATSScore.overall}</span>
                      <span className="text-xs text-muted-foreground">ATS Score</span>
                    </div>
                  </div>
                  <p className="mt-4 text-center text-sm text-muted-foreground">
                    Your resume is performing above average
                  </p>
                </div>

                {/* Score Breakdown */}
                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Score Breakdown</h4>
                  {Object.entries(mockATSScore.breakdown).map(([key, value]) => (
                    <div key={key}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span className="capitalize">{key}</span>
                        <span className="font-medium">{value}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div 
                          className="h-full bg-primary transition-all duration-500"
                          style={{ width: `${value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Quick Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border border-chart-3/30 bg-chart-3/5 p-4">
                <h4 className="mb-2 flex items-center gap-2 text-sm font-medium text-chart-3">
                  <TrendingUp className="h-4 w-4" />
                  Top Strength
                </h4>
                <p className="text-sm text-muted-foreground">
                  {mockAIAnalysis.strengths[0]}
                </p>
              </div>

              <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
                <h4 className="mb-2 flex items-center gap-2 text-sm font-medium text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  Needs Attention
                </h4>
                <p className="text-sm text-muted-foreground">
                  {mockAIAnalysis.weaknesses[0]}
                </p>
              </div>

              <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                <h4 className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                  <Target className="h-4 w-4" />
                  Recommended Role
                </h4>
                <p className="text-sm text-muted-foreground">
                  {mockAIAnalysis.recommendedRoles[0]}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Analysis History</CardTitle>
              <CardDescription>Your previous resume analyses</CardDescription>
            </div>
            <Link href="/dashboard/history">
              <Button variant="ghost" size="sm" className="gap-1">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockAnalysisHistory.slice(0, 3).map((analysis) => (
                <Link
                  key={analysis.id}
                  href={`/dashboard/analysis/${analysis.id}`}
                  className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="font-medium">{analysis.fileName}</div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {analysis.uploadedAt.toLocaleDateString()}
                        {analysis.jobTitle && (
                          <>
                            <span>•</span>
                            <span>{analysis.jobTitle}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      analysis.atsScore >= 70 ? 'bg-chart-3/10 text-chart-3' :
                      analysis.atsScore >= 50 ? 'bg-chart-4/10 text-chart-4' :
                      'bg-destructive/10 text-destructive'
                    }`}>
                      <span className="text-sm font-bold">{analysis.atsScore}</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

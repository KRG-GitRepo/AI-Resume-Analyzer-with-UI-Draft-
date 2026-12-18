"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { 
  mockResumeData, 
  mockATSScore, 
  mockAIAnalysis, 
  mockJobMatch 
} from "@/lib/mock-data"
import { ATSScoreCard } from "@/components/analysis/ats-score-card"
import { SkillsVisualization } from "@/components/analysis/skills-visualization"
import { AIInsights } from "@/components/analysis/ai-insights"
import { JobMatchAnalyzer } from "@/components/analysis/job-match-analyzer"
import { ResumeDetails } from "@/components/analysis/resume-details"
import { ImprovementChecklist } from "@/components/analysis/improvement-checklist"
import { 
  Download, 
  Share2, 
  RefreshCw,
  FileText,
  Clock
} from "lucide-react"

export default function AnalysisPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
            <FileText className="h-7 w-7 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{mockResumeData.fileName}</h1>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              Analyzed on {mockResumeData.uploadedAt.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Re-analyze
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">ATS Score</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-primary">{mockATSScore.overall}</span>
              <span className="text-sm text-muted-foreground">/100</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Skills Found</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl font-bold">{mockResumeData.skills.length}</span>
              <span className="text-sm text-muted-foreground">skills</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Experience</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl font-bold">{mockResumeData.experience.length}</span>
              <span className="text-sm text-muted-foreground">positions</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Improvements</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl font-bold">{mockATSScore.suggestions.length}</span>
              <span className="text-sm text-muted-foreground">suggested</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Content Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 lg:w-auto lg:grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
            <TabsTrigger value="jobmatch">Job Match</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <ATSScoreCard score={mockATSScore} />
              <ImprovementChecklist suggestions={mockATSScore.suggestions} />
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Top Skills</CardTitle>
                  <CardDescription>Your most prominent skills from resume analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {mockResumeData.skills.slice(0, 10).map((skill, index) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <Badge variant="secondary" className="px-3 py-1">
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>AI Summary</CardTitle>
                  <CardDescription>AI-generated overview of your resume</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {mockAIAnalysis.summary}
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="skills">
            <SkillsVisualization 
              skills={mockResumeData.skills} 
              breakdown={mockATSScore.breakdown}
            />
          </TabsContent>

          <TabsContent value="insights">
            <AIInsights analysis={mockAIAnalysis} />
          </TabsContent>

          <TabsContent value="jobmatch">
            <JobMatchAnalyzer initialMatch={mockJobMatch} />
          </TabsContent>

          <TabsContent value="details">
            <ResumeDetails resume={mockResumeData} />
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  )
}

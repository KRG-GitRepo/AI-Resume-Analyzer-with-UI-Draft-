"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { mockAnalysisHistory } from "@/lib/mock-data"
import { 
  FileText, 
  Clock, 
  ArrowRight, 
  Search,
  Trash2,
  Filter
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"date" | "score">("date")

  const filteredHistory = mockAnalysisHistory
    .filter(analysis => 
      analysis.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      analysis.jobTitle?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "date") {
        return b.uploadedAt.getTime() - a.uploadedAt.getTime()
      }
      return b.atsScore - a.atsScore
    })

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Analysis History</h1>
          <p className="mt-1 text-muted-foreground">
            View and manage your previous resume analyses.
          </p>
        </div>
        <Link href="/dashboard/upload">
          <Button>New Analysis</Button>
        </Link>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col gap-4 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by filename or job title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Sort by {sortBy === "date" ? "Date" : "Score"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setSortBy("date")}>
              Sort by Date
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("score")}>
              Sort by Score
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </motion.div>

      {/* History List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>All Analyses</CardTitle>
            <CardDescription>
              {filteredHistory.length} {filteredHistory.length === 1 ? 'analysis' : 'analyses'} found
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredHistory.length > 0 ? (
              <div className="space-y-3">
                {filteredHistory.map((analysis, index) => (
                  <motion.div
                    key={analysis.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <div className="group flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50">
                      <Link
                        href={`/dashboard/analysis/${analysis.id}`}
                        className="flex flex-1 items-center gap-4"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                          <FileText className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{analysis.fileName}</div>
                          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {analysis.uploadedAt.toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              })}
                            </span>
                            {analysis.jobTitle && (
                              <>
                                <span>•</span>
                                <span className="truncate">{analysis.jobTitle}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </Link>
                      <div className="flex items-center gap-3">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-full ${
                          analysis.atsScore >= 70 ? 'bg-chart-3/10 text-chart-3' :
                          analysis.atsScore >= 50 ? 'bg-chart-4/10 text-chart-4' :
                          'bg-destructive/10 text-destructive'
                        }`}>
                          <span className="font-bold">{analysis.atsScore}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete analysis</span>
                        </Button>
                        <Link href={`/dashboard/analysis/${analysis.id}`}>
                          <Button variant="ghost" size="icon">
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <FileText className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <h3 className="mt-4 text-lg font-medium">No analyses found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {searchQuery ? "Try a different search term" : "Upload a resume to get started"}
                </p>
                {!searchQuery && (
                  <Link href="/dashboard/upload">
                    <Button className="mt-4">Upload Resume</Button>
                  </Link>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

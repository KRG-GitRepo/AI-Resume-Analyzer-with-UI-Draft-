"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Star, Play, X } from "lucide-react"

export function HeroSection() {
  const [showDemo, setShowDemo] = useState(false)

  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-accent/20 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">AI-Powered Resume Analysis</span>
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="h-3 w-3 fill-current" />
                <span className="text-xs font-medium">4.9</span>
              </div>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Land Your Dream Job{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Faster
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-xl"
          >
            Get instant AI-powered feedback on your resume. Optimize for ATS, improve your
            chances of landing interviews, and stand out from the competition.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/dashboard">
              <Button size="lg" className="group gap-2 px-8">
                Analyze My Resume
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              className="gap-2 px-8"
              onClick={() => setShowDemo(true)}
            >
              <Play className="h-4 w-4" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-background bg-gradient-to-br from-primary/80 to-accent/80"
                  />
                ))}
              </div>
              <span>50,000+ resumes analyzed</span>
            </div>
            <div className="hidden h-4 w-px bg-border sm:block" />
            <div>Trusted by job seekers worldwide</div>
          </motion.div>
        </div>

        {/* Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-16 max-w-5xl"
        >
          <div className="relative rounded-2xl border border-border/50 bg-card/50 p-2 shadow-2xl backdrop-blur-sm">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary/10 via-transparent to-accent/10" />
            <div className="relative overflow-hidden rounded-xl bg-background">
              {/* Mock Dashboard Preview */}
              <div className="aspect-video w-full bg-gradient-to-br from-muted/50 to-muted p-6">
                <div className="flex h-full flex-col gap-4">
                  {/* Top bar */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-3 w-3 rounded-full bg-red-500/70" />
                      <div className="h-3 w-3 rounded-full bg-yellow-500/70" />
                      <div className="h-3 w-3 rounded-full bg-green-500/70" />
                    </div>
                    <div className="h-4 w-40 rounded-full bg-border" />
                  </div>
                  {/* Content grid */}
                  <div className="grid flex-1 grid-cols-3 gap-4">
                    {/* ATS Score */}
                    <div className="flex flex-col items-center justify-center rounded-xl bg-card p-4">
                      <div className="mb-2 text-xs text-muted-foreground">ATS Score</div>
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-primary bg-primary/10">
                        <span className="text-2xl font-bold text-primary">78</span>
                      </div>
                    </div>
                    {/* Skills */}
                    <div className="rounded-xl bg-card p-4">
                      <div className="mb-3 text-xs text-muted-foreground">Skills Detected</div>
                      <div className="flex flex-wrap gap-1">
                        {["React", "Node.js", "Python", "SQL", "AWS"].map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    {/* Improvements */}
                    <div className="rounded-xl bg-card p-4">
                      <div className="mb-3 text-xs text-muted-foreground">Improvements</div>
                      <div className="space-y-2">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="h-3 w-full rounded bg-border" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Demo Video Modal */}
      <AnimatePresence>
        {showDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
            onClick={() => setShowDemo(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                variant="ghost"
                size="icon"
                className="absolute -top-12 right-0 text-foreground hover:bg-secondary"
                onClick={() => setShowDemo(false)}
              >
                <X className="h-6 w-6" />
              </Button>
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
                <div className="aspect-video w-full bg-muted">
                  {/* Demo Video Content */}
                  <div className="flex h-full flex-col items-center justify-center gap-6 p-8">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                      <Play className="h-10 w-10 text-primary" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-2xl font-bold">See ResumeIQ in Action</h3>
                      <p className="mt-2 text-muted-foreground max-w-md">
                        Watch how our AI analyzes your resume, identifies improvements, and helps you land more interviews.
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-4 w-full max-w-lg">
                      <div className="rounded-lg bg-secondary/50 p-4 text-center">
                        <div className="text-2xl font-bold text-primary">1</div>
                        <div className="text-xs text-muted-foreground mt-1">Upload Resume</div>
                      </div>
                      <div className="rounded-lg bg-secondary/50 p-4 text-center">
                        <div className="text-2xl font-bold text-primary">2</div>
                        <div className="text-xs text-muted-foreground mt-1">AI Analysis</div>
                      </div>
                      <div className="rounded-lg bg-secondary/50 p-4 text-center">
                        <div className="text-2xl font-bold text-primary">3</div>
                        <div className="text-xs text-muted-foreground mt-1">Get Results</div>
                      </div>
                    </div>
                    <Button className="mt-4" onClick={() => setShowDemo(false)}>
                      <Link href="/dashboard">Try It Now</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

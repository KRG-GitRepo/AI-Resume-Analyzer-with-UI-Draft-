"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ATSBreakdown } from "@/lib/types"
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts"

interface SkillsVisualizationProps {
  skills: string[]
  breakdown: ATSBreakdown
}

export function SkillsVisualization({ skills, breakdown }: SkillsVisualizationProps) {
  // Group skills by category (mock categorization)
  const skillCategories = {
    "Programming": skills.filter(s => 
      ["JavaScript", "TypeScript", "Python", "Node.js", "React", "Next.js"].includes(s)
    ),
    "Database": skills.filter(s => 
      ["SQL", "MongoDB", "PostgreSQL", "Redis"].includes(s)
    ),
    "Cloud & DevOps": skills.filter(s => 
      ["AWS", "Docker", "CI/CD", "Kubernetes", "Git"].includes(s)
    ),
    "Other": skills.filter(s => 
      ["Agile", "REST APIs", "GraphQL"].includes(s)
    ),
  }

  const categoryData = Object.entries(skillCategories)
    .filter(([, skills]) => skills.length > 0)
    .map(([name, skills]) => ({
      name,
      value: skills.length,
    }))

  const breakdownData = Object.entries(breakdown).map(([key, value]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    score: value,
  }))

  const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))']

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Skills Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Skills Distribution</CardTitle>
          <CardDescription>Breakdown of your skills by category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-8">
            <div className="h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {categoryData.map((category, index) => (
                <div key={category.name} className="flex items-center gap-2">
                  <div 
                    className="h-3 w-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-sm">{category.name}</span>
                  <span className="text-sm text-muted-foreground">({category.value})</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ATS Breakdown Chart */}
      <Card>
        <CardHeader>
          <CardTitle>ATS Score Breakdown</CardTitle>
          <CardDescription>Performance across different ATS criteria</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={breakdownData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis type="category" dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`${value}%`, 'Score']}
                />
                <Bar 
                  dataKey="score" 
                  fill="hsl(var(--primary))" 
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* All Skills */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>All Detected Skills</CardTitle>
          <CardDescription>Skills extracted from your resume with AI analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {Object.entries(skillCategories)
              .filter(([, skills]) => skills.length > 0)
              .map(([category, categorySkills], categoryIndex) => (
                <div key={category}>
                  <h4 className="mb-3 text-sm font-medium text-muted-foreground">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill, index) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: (categoryIndex * 0.1) + (index * 0.03) }}
                      >
                        <Badge 
                          variant="outline" 
                          className="px-3 py-1.5 text-sm hover:bg-primary/10 transition-colors cursor-default"
                        >
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

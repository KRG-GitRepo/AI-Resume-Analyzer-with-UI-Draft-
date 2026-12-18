"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckCircle2 } from "lucide-react"

interface ImprovementChecklistProps {
  suggestions: string[]
}

export function ImprovementChecklist({ suggestions }: ImprovementChecklistProps) {
  const [checked, setChecked] = useState<Record<number, boolean>>({})

  const completedCount = Object.values(checked).filter(Boolean).length

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Improvement Checklist</CardTitle>
            <CardDescription>Track your resume improvements</CardDescription>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <CheckCircle2 className="h-4 w-4" />
            {completedCount}/{suggestions.length}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {suggestions.map((suggestion, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`flex items-start gap-3 rounded-lg border p-3 transition-colors ${
                checked[index] ? 'border-primary/30 bg-primary/5' : 'border-border'
              }`}
            >
              <Checkbox
                id={`suggestion-${index}`}
                checked={checked[index] || false}
                onCheckedChange={(value) => 
                  setChecked(prev => ({ ...prev, [index]: value === true }))
                }
                className="mt-0.5"
              />
              <label
                htmlFor={`suggestion-${index}`}
                className={`flex-1 cursor-pointer text-sm ${
                  checked[index] ? 'text-muted-foreground line-through' : ''
                }`}
              >
                {suggestion}
              </label>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

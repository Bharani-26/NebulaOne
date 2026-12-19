"use client";

import { MapPin, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { useInternships, useUpdateInternship } from "@/hooks/use-nebula-data";
import { INTERNSHIP_STAGE_META } from "@/constants";
import { formatShortDate } from "@/utils/date";
import { cn } from "@/lib/utils";
import type { InternshipStage } from "@/types";

const STAGES: InternshipStage[] = ["saved", "applied", "assessment", "interview", "offer", "rejected"];

export function InternshipsView() {
  const { data: internships = [] } = useInternships();
  const updateInternship = useUpdateInternship();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Internships"
        description="Manage AI/ML internship applications, assessments, and interview prep."
      />

      {/* Stage summary pills */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {STAGES.map((stage) => {
          const count = internships.filter((i) => i.stage === stage).length;
          const meta = INTERNSHIP_STAGE_META[stage];
          return (
            <Card key={stage}>
              <CardContent className="p-3.5">
                <p className={cn("text-[11px] font-medium", meta.color)}>{meta.label}</p>
                <p className="mt-1 text-xl font-semibold">{count}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="space-y-3">
        {internships.map((item) => {
          const meta = INTERNSHIP_STAGE_META[item.stage];
          return (
            <Card key={item.id} className="transition-colors hover:border-primary/30">
              <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold">{item.company}</h3>
                    <span className="text-xs text-muted-foreground">— {item.role}</span>
                    {item.matchScore && (
                      <Badge variant="default" className="gap-1">
                        <Sparkles className="h-3 w-3" /> {item.matchScore}% match
                      </Badge>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {item.location} ({item.workMode})
                    </span>
                    {item.stipend && <span>• {item.stipend}</span>}
                    <span>• Source: {item.source}</span>
                  </div>
                  {item.nextStepNote && (
                    <p className="text-xs text-foreground/85">
                      Next: {item.nextStepNote} ({formatShortDate(item.nextStepDate)})
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    aria-label={`Stage for ${item.company}`}
                    value={item.stage}
                    onChange={(e) =>
                      updateInternship.mutate({
                        id: item.id,
                        patch: { stage: e.target.value as InternshipStage },
                      })
                    }
                    className={cn(
                      "h-8 cursor-pointer rounded-lg border px-2.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      meta.bg,
                      meta.color,
                    )}
                  >
                    {STAGES.map((s) => (
                      <option key={s} value={s} className="bg-card text-foreground">
                        {INTERNSHIP_STAGE_META[s].label}
                      </option>
                    ))}
                  </select>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

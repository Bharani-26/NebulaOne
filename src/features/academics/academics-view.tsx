"use client";

import { GraduationCap, BookOpen, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { useAcademics } from "@/hooks/use-nebula-data";
import { formatShortDate } from "@/utils/date";

export function AcademicsView() {
  const { data: courses = [] } = useAcademics();

  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  const weightedGpa =
    totalCredits > 0
      ? (courses.reduce((sum, c) => sum + c.gradePoints * c.credits, 0) / totalCredits).toFixed(2)
      : "—";
  const avgAttendance =
    courses.length > 0
      ? Math.round(courses.reduce((sum, c) => sum + c.attendancePercent, 0) / courses.length)
      : 0;
  const pendingAssignments = courses.reduce(
    (sum, c) => sum + c.assignments.filter((a) => a.status === "pending").length,
    0,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Academics"
        description="Track Semester 6 courses, attendance, syllabus progress, and graded work."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Projected SGPA"
          value={weightedGpa}
          hint={`${totalCredits} total credits`}
          icon={<GraduationCap className="h-4 w-4" />}
        />
        <StatCard
          label="Avg Attendance"
          value={`${avgAttendance}%`}
          hint="Target: 85%+"
          icon={<Calendar className="h-4 w-4" />}
          accentClassName="bg-emerald-500/10 text-emerald-500"
        />
        <StatCard
          label="Pending Assignments"
          value={pendingAssignments}
          hint="Across active courses"
          icon={<BookOpen className="h-4 w-4" />}
          accentClassName="bg-amber-500/10 text-amber-500"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {courses.map((course) => (
          <Card key={course.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: course.accentColor }}
                    />
                    <span className="font-mono text-xs text-muted-foreground">
                      {course.courseCode}
                    </span>
                    <Badge variant="outline">{course.credits} credits</Badge>
                  </div>
                  <CardTitle>{course.courseName}</CardTitle>
                  <CardDescription>
                    {course.instructor} • {course.schedule} ({course.room})
                  </CardDescription>
                </div>
                <Badge variant="success">{course.currentGrade}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Syllabus</span>
                    <span className="font-mono">{course.syllabusProgress}%</span>
                  </div>
                  <Progress value={course.syllabusProgress} />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Attendance</span>
                    <span className="font-mono">{course.attendancePercent}%</span>
                  </div>
                  <Progress value={course.attendancePercent} />
                </div>
              </div>

              <div className="space-y-2 border-t border-border pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Assignments
                </p>
                {course.assignments.map((asg) => (
                  <div key={asg.id} className="flex items-center justify-between text-xs">
                    <span className="truncate">{asg.title}</span>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-muted-foreground">{formatShortDate(asg.dueDate)}</span>
                      <Badge
                        variant={asg.status === "graded" ? "success" : "warning"}
                        className="capitalize"
                      >
                        {asg.status === "graded" && asg.score !== undefined
                          ? `${asg.score}%`
                          : asg.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

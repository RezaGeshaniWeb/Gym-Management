"use client";

import { Card, CardContent, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  accent?: string;
  icon?: ReactNode;
}

export function StatCard({ title, value, accent = "bg-brand-500", icon }: StatCardProps) {
  return (
    <Card
      elevation={0}
      className="border border-[var(--app-border)] bg-[var(--app-surface)] transition-theme hover:-translate-y-0.5 hover:shadow-md"
    >
      <CardContent className="flex items-start gap-4 !pb-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${accent}`}
        >
          {icon ?? <span className="text-lg font-bold">•</span>}
        </div>
        <div className="min-w-0">
          <Typography variant="body2" color="text.secondary" className="truncate">
            {title}
          </Typography>
          <Typography variant="h5" className="!mt-1 !font-bold tracking-tight">
            {value}
          </Typography>
        </div>
      </CardContent>
    </Card>
  );
}

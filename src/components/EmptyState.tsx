"use client";

import { Box, Typography } from "@mui/material";

interface EmptyStateProps {
  message: string;
}

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <Box
      className="rounded-2xl border border-dashed border-[var(--app-border)] bg-[var(--app-surface-2)]/50 px-6 py-12 text-center"
    >
      <Typography color="text.secondary">{message}</Typography>
    </Box>
  );
}

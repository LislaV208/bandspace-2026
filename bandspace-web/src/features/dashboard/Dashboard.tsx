"use client";

import { AppPage } from "@/components/layout/AppPage";
import { LayoutDashboard } from "lucide-react";
import React from "react";

export const Dashboard: React.FC = () => {
  return (
    <AppPage title="Pulpit" icon={<LayoutDashboard />}>
      {""}
    </AppPage>
  );
};

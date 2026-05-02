"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, RefreshCw } from "lucide-react";

type KPI = {
  label: string;
  value: string | number;
  status: 'achieved' | 'near' | 'below';
};

export default function AdminDashboard() {
  const [lastRefreshed, setLastRefreshed] = useState(new Date());
  const [kpis, setKpis] = useState<KPI[]>([
    { label: "Signups", value: "1,248", status: 'achieved' },
    { label: "L4 Completion", value: "85%", status: 'near' },
    { label: "OX Accuracy", value: "72%", status: 'below' },
    { label: "Media Preference", value: "Video (62%)", status: 'achieved' },
    { label: "DAU", value: "452", status: 'achieved' },
    { label: "PDF Downloads", value: "156", status: 'near' },
    { label: "Teacher Reuse", value: "24%", status: 'below' },
    { label: "Cache Hit", value: "98.2%", status: 'achieved' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate data update
      setLastRefreshed(new Date());
    }, 300000); // 5 minutes

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: KPI['status']) => {
    switch (status) {
      case 'achieved': return 'bg-primary border-primary h-2 w-full absolute top-0 left-0 rounded-t-lg';
      case 'near': return 'bg-yellow-400 border-yellow-400 h-2 w-full absolute top-0 left-0 rounded-t-lg';
      case 'below': return 'bg-orange-500 border-orange-500 h-2 w-full absolute top-0 left-0 rounded-t-lg';
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-3xl font-headline font-bold">대시보드</h1>
          <p className="text-muted-foreground">실시간 플랫폼 주요 지표 현황</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted px-4 py-2 rounded-full">
          <RefreshCw className="h-4 w-4" />
          마지막 업데이트: {lastRefreshed.toLocaleTimeString('ko-KR')} (5분마다 자동 갱신)
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <Card key={idx} className="relative pt-2 overflow-hidden border shadow-sm">
            <div className={getStatusColor(kpi.status)} aria-hidden="true" />
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex justify-between items-center">
                {kpi.label}
                <Badge variant="outline" className="font-normal text-[10px] uppercase">
                  {kpi.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-headline font-bold">{kpi.value}</span>
                <ArrowUpRight className="h-4 w-4 text-primary" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 space-y-4">
        <h2 className="text-xl font-headline font-bold">상태 안내</h2>
        <div className="flex flex-wrap gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary rounded-full" />
            <span>목표 달성 (Achieved)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-400 rounded-full" />
            <span>목표 근접 (Near)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full" />
            <span>개선 필요 (Below)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
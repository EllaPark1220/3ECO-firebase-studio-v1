"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

type LessonNode = {
  id: string;
  title: string;
  x: number;
  y: number;
  status: 'completed' | 'not-started';
};

const lessons: LessonNode[] = [
  { id: '1', title: '경제란 무엇인가', x: 200, y: 100, status: 'completed' },
  { id: '2', title: '희소성과 선택', x: 450, y: 150, status: 'completed' },
  { id: '3', title: '기회비용의 이해', x: 300, y: 350, status: 'completed' },
  { id: '4', title: '시장의 원리', x: 600, y: 400, status: 'not-started' },
  { id: '5', title: '수요와 공급', x: 800, y: 300, status: 'not-started' },
  { id: '6', title: '가격의 결정', x: 750, y: 550, status: 'not-started' },
  { id: '7', title: '무역과 세계 경제', x: 400, y: 600, status: 'not-started' },
];

export default function StampMapPage() {
  const completedCount = lessons.filter(l => l.status === 'completed').length;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background flex flex-col items-center py-12 px-4 animate-fade-in">
      <div className="max-w-4xl w-full mb-12 space-y-4">
        <h1 className="text-3xl font-headline font-bold text-center">스탬프 맵</h1>
        <p className="text-lg text-muted-foreground text-center">
          {lessons.length}편 중 {completedCount}편 학습 완료
        </p>
      </div>

      <div className="relative w-full max-w-5xl aspect-[4/3] bg-card/20 rounded-3xl overflow-hidden border shadow-inner">
        {/* SVG Bezier Curves */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 750">
          <defs>
            <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          {lessons.map((lesson, idx) => {
            if (idx === lessons.length - 1) return null;
            const next = lessons[idx + 1];
            // Simple cubic bezier curve calculation for a "path" effect
            const cp1x = lesson.x + (next.x - lesson.x) / 2;
            const cp1y = lesson.y;
            const cp2x = lesson.x + (next.x - lesson.x) / 2;
            const cp2y = next.y;
            
            return (
              <path
                key={`curve-${lesson.id}`}
                d={`M ${lesson.x} ${lesson.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`}
                stroke="url(#curveGradient)"
                strokeWidth="4"
                fill="none"
                strokeDasharray="8 8"
              />
            );
          })}
        </svg>

        {/* Lesson Pearls */}
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-110 duration-200"
            style={{ left: `${lesson.x / 10}%`, top: `${lesson.y / 7.5}%` }}
          >
            <Link 
              href={`/lesson/${lesson.id}`}
              className="group flex flex-col items-center gap-3 no-underline focus:outline-none"
              aria-label={`레슨 ${lesson.id}: ${lesson.title} - ${lesson.status === 'completed' ? '완료' : '학습 가능'}`}
            >
              <div 
                className={`w-14 h-14 rounded-full flex items-center justify-center border-4 shadow-md transition-colors ${
                  lesson.status === 'completed' 
                    ? 'bg-primary border-primary/20 text-primary-foreground' 
                    : 'bg-secondary border-background text-muted-foreground'
                }`}
              >
                <span className="text-lg font-headline font-bold" aria-hidden="true">{lesson.id}</span>
              </div>
              <span className={`text-sm font-headline font-bold px-3 py-1 rounded-full whitespace-nowrap bg-background/80 backdrop-blur-sm border shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-colors`}>
                {lesson.title}
              </span>
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center text-muted-foreground space-y-2">
        <p>자물쇠는 없습니다. 원하는 순서대로 자유롭게 탐색하세요.</p>
        <p className="text-sm">완료된 레슨은 에메랄드빛 진주로 표시됩니다.</p>
      </div>
    </div>
  );
}
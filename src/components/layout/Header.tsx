"use client";

import Link from "next/link";
import { useA11y } from "@/components/a11y/A11yProvider";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Moon, Sun, Laptop } from "lucide-react";
import { useState, useEffect } from "react";

export function Header() {
  const { incrementFontSize, decrementFontSize, fontSize } = useA11y();
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-headline font-bold text-xl text-primary tracking-tight">
            경제 판단력 교과서
          </Link>
          <nav className="hidden md:flex items-center gap-6" aria-label="메인 내비게이션">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">홈</Link>
            <Link href="/stamp-map" className="text-sm font-medium hover:text-primary transition-colors">스탬프 맵</Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center border rounded-md p-1 mr-2" aria-label="글자 크기 조절">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={decrementFontSize} 
              disabled={fontSize <= 14}
              title="글자 크기 축소"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="px-2 text-xs font-medium min-w-[3ch] text-center" aria-hidden="true">{fontSize}</span>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={incrementFontSize} 
              disabled={fontSize >= 28}
              title="글자 크기 확대"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center border rounded-md p-1" aria-label="테마 전환">
            <Button 
              variant={theme === "light" ? "secondary" : "ghost"} 
              size="icon" 
              onClick={() => setTheme("light")}
              title="라이트 모드"
            >
              <Sun className="h-4 w-4" />
            </Button>
            <Button 
              variant={theme === "dark" ? "secondary" : "ghost"} 
              size="icon" 
              onClick={() => setTheme("dark")}
              title="다크 모드"
            >
              <Moon className="h-4 w-4" />
            </Button>
            <Button 
              variant={theme === "system" ? "secondary" : "ghost"} 
              size="icon" 
              onClick={() => setTheme("system")}
              title="시스템 설정"
            >
              <Laptop className="h-4 w-4" />
            </Button>
          </div>

          <div className="ml-4 flex items-center gap-2">
            <Link href="/auth/login">
              <Button variant="outline" size="sm">로그인</Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
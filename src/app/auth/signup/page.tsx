"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { Mail, Lock, User, AlertCircle } from "lucide-react";

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    // Simulating signup attempt
    setTimeout(() => {
      // Logic for failed signup validation could go here
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] p-4 animate-fade-in">
      <Card className="w-full max-w-md border-none shadow-lg bg-card/50 backdrop-blur">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="text-3xl font-headline font-bold">회원가입</CardTitle>
          <CardDescription className="text-base">
            최소한의 정보로 학습을 시작하세요.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div 
                className="bg-destructive/10 text-destructive p-4 rounded-md text-sm flex items-center gap-3 border border-destructive/20"
                role="alert"
                aria-live="polite"
              >
                <AlertCircle className="h-5 w-5 shrink-0" />
                <p className="font-medium">{error}</p>
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="email">이메일 주소</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="name@example.com" 
                  className="pl-10" 
                  required 
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="nickname">닉네임</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="nickname" 
                  placeholder="닉네임을 입력해 주세요" 
                  className="pl-10" 
                  required 
                  autoComplete="nickname"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">비밀번호</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="8자 이상 입력"
                  className="pl-10" 
                  required 
                  autoComplete="new-password"
                  minLength={8}
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-12 text-lg mt-2" disabled={isLoading}>
              {isLoading ? "가입 중..." : "회원가입 완료"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-8">
            이미 계정이 있으신가요?{" "}
            <Link href="/auth/login" className="text-primary hover:underline font-bold">
              로그인
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
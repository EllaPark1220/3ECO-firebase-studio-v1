import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Shield, Heart, Eye } from "lucide-react";

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground leading-tight tracking-tight">
            경제를 이해하는 <br />
            <span className="text-primary">가장 차분한 방법</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-body max-w-2xl mx-auto leading-relaxed">
            자극적인 영상과 서두르는 정보에 지친 당신을 위해, <br />
            경제 판단력 교과서가 차분한 배움의 공간을 마련했습니다.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/stamp-map">
              <Button size="lg" className="px-10 h-14 text-lg rounded-full">시작하기</Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="outline" size="lg" className="px-10 h-14 text-lg rounded-full">로그인</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-none shadow-sm bg-card">
            <CardContent className="pt-8 space-y-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-headline font-bold">광고 및 결제 없음</h3>
              <p className="text-muted-foreground leading-relaxed">
                일체의 광고나 결제 유도 없이, 학습에만 집중할 수 있는 순수한 교육 환경을 제공합니다.
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-card">
            <CardContent className="pt-8 space-y-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-headline font-bold">접근성 중심 설계</h3>
              <p className="text-muted-foreground leading-relaxed">
                저시력자나 고령자도 편안하게 읽을 수 있도록 조절 가능한 글자 크기와 고대비 테마를 지원합니다.
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-card">
            <CardContent className="pt-8 space-y-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-headline font-bold">자율적인 학습</h3>
              <p className="text-muted-foreground leading-relaxed">
                순위를 매기거나 재촉하지 않습니다. 본인만의 속도로 원하는 내용을 골라 학습하세요.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-2xl mx-auto mt-24 space-y-6">
          <h4 className="text-2xl font-headline font-bold text-center mb-8">이런 분들에게 맞춤입니다</h4>
          <ul className="space-y-4">
            {[
              "자극적인 경제 유튜브 영상에 피로감을 느끼시는 분",
              "어려운 용어 없이 기초부터 차근차근 배우고 싶으신 분",
              "모바일 화면의 작은 글씨가 읽기 힘드신 분",
              "광고나 유료 결제 유도가 없는 청정 교육 앱을 찾으시는 분",
              "자신만의 속도로 경제적 사고력을 기르고 싶으신 분"
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-3 text-lg leading-relaxed">
                <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
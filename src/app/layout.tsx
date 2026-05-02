import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { A11yProvider } from '@/components/a11y/A11yProvider';

export const metadata: Metadata = {
  title: '경제 판단력 교과서 | ClearMind Economics',
  description: '경제를 이해하는 가장 차분한 방법. 접근성을 최우선으로 하는 무료 경제 교육 플랫폼입니다.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Nanum+Barun+Gothic:wght@400;700&family=Nanum+Myeongjo:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <A11yProvider>
          <a href="#main-content" className="skip-link">
            본문으로 건너뛰기
          </a>
          <Header />
          <main id="main-content" className="flex-grow focus:outline-none" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </A11yProvider>
      </body>
    </html>
  );
}
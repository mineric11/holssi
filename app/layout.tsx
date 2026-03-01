import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';

export const metadata: Metadata = {
  title: 'holssi · 20대 여성 감성 쇼핑몰',
  description: '당신의 실루엣을 가장 예쁘게 보여주는 페미닌 · 섹시글램 스타일 쇼핑몰 holssi'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-holssi-soft text-holssi-text">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1 pb-20 pt-20 md:pb-6 md:pt-24">
            <div className="mx-auto w-full max-w-6xl px-4">{children}</div>
          </main>
          <Footer />
          <MobileNav />
        </div>
      </body>
    </html>
  );
}


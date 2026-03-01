export function Footer() {
  return (
    <footer className="border-t border-rose-100/70 bg-white/80">
      <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-holssi-text/55 md:py-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-holssi-text">
              holssi · 20대 여성 감성 쇼핑몰
            </p>
            <p>
              부드러운 페미닌부터 섹시 글램까지, 오늘 기분을 가장 잘 보여주는
              실루엣을 만나요.
            </p>
          </div>
          <div className="space-y-1 text-[11px] md:text-xs">
            <p>운영시간 11:00 - 18:00 (주말·공휴일 휴무)</p>
            <p className="text-holssi-text/45">
              본 사이트는 데모용으로 제작된 목업 쇼핑몰입니다.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


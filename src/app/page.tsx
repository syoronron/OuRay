import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ClipboardCheck,
  PackageCheck,
  Route,
  Search,
  Truck,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Logo } from "@/components/logo";
import { BarChart, CountUp, KineticText, Reveal, WordCycle } from "@/components/motion";
import { SystemStatus } from "./system-status";

/**
 * トップページ（トヨタモビリティへの提案用）。
 * 企業のプレゼン資料のように「スライド」を縦に並べる：各スライドは見出し1つ＋本文（箇条書き3〜4項目）。
 * 白い背景＋紺・グレー＋差し色1色（青）。角は直角。数字は棒グラフで見せる。
 * 数字は事実だけ：33支社と地区別の数＝トヨタモビリティパーツの支社一覧（https://toyota-mp.co.jp/company/）。
 */

const SLIDES = 5;

/** 支社一覧の地区分けをそのまま数えたもの（合計33） */
const REGIONS = [
  { label: "北海道", value: 1 },
  { label: "東北", value: 3 },
  { label: "関東", value: 8, accent: true },
  { label: "中部", value: 8, accent: true },
  { label: "近畿", value: 5 },
  { label: "中国", value: 3 },
  { label: "四国", value: 1 },
  { label: "九州", value: 4 },
];

const STEPS: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Search, title: "便をさがす", body: "出発地・日付から空いている便をえらぶ" },
  { icon: ClipboardCheck, title: "申し込む", body: "荷物と枠数を入れると料金がわかる" },
  { icon: BadgeCheck, title: "運送会社が承認", body: "内容を確認して、予約が確定する" },
  { icon: PackageCheck, title: "受け渡し", body: "積込から受け渡しまで写真で記録" },
];

/** スライド：上に細い横線、番号、見出し（下に紺の線）、本文 */
function Slide({ no, title, children }: { no: number; title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-12">
        <Reveal>
          <p className="num text-xs text-gray">
            {String(no).padStart(2, "0")} / {String(SLIDES).padStart(2, "0")}
          </p>
          <h2 className="mt-1 border-b-2 border-navy pb-2 text-[clamp(1.4rem,5.6vw,2rem)] leading-tight font-bold text-navy">{title}</h2>
        </Reveal>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

/** 箇条書き（3〜4項目）。強調は太字・下線 */
function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="grid gap-3 text-base leading-relaxed">
      {items.map((item, i) => (
        <li key={i} className="grid grid-cols-[0.75rem_1fr] gap-2">
          <span className="mt-[0.6em] block size-1.5 bg-navy" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** 行きは満載、帰りは空き。トラックが道の端から端まで行って帰ってくる（往来） */
function RoundTripRoad() {
  return (
    <div className="mt-8 border border-line bg-white/85 px-4 pt-3 pb-4" aria-hidden>
      <div className="flex justify-between text-[11px] font-bold">
        <span className="flex items-center gap-1 text-navy">
          <Building2 size={12} /> 行き：満載
        </span>
        <span className="text-primary">帰り：空きを予約</span>
      </div>
      <div className="relative mt-3 h-8">
        <svg className="absolute inset-x-0 top-1/2 h-2 w-full -translate-y-1/2" preserveAspectRatio="none" viewBox="0 0 100 2">
          <line x1="0" y1="1" x2="100" y2="1" stroke="#d9dce1" strokeWidth="2" />
          <line className="road-flow" x1="0" y1="1" x2="100" y2="1" stroke="#0058aa" strokeWidth="2" strokeDasharray="6 4" />
        </svg>
        <span className="truck-round-trip absolute top-0 left-0 flex size-8 items-center justify-center bg-navy text-white">
          <Truck size={17} strokeWidth={2.2} />
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-svh bg-white text-ink">
      {/* 01 表紙：背景はトラックの写真（トヨタモビリティへの提案用）。下端で白になじませる */}
      <div className="relative isolate">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
          <Image src="/images/top-trucks.jpg" alt="" fill preload sizes="100vw" className="slow-zoom object-cover object-[34%_center] md:object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/60 to-white" />
        </div>

        <header className="mx-auto flex max-w-5xl items-center justify-between border-b border-line px-5 py-3">
          <Logo size={22} />
          <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-gray">
            <Route size={14} className="text-primary" />
            RETURN-TRIP SHARING
          </span>
        </header>

        <section className="mx-auto max-w-5xl px-5 pt-[9svh] pb-16 md:pt-[13svh]">
          <p className="num text-xs text-gray">01 / {String(SLIDES).padStart(2, "0")}　物流シェアリングのご提案</p>
          <h1 className="mt-2 border-b-2 border-navy pb-3 text-[clamp(2.1rem,10.2vw,5.5rem)] leading-[1.1] font-bold tracking-tight text-navy">
            <span className="block whitespace-nowrap">
              <KineticText text="トヨタ初の" />
            </span>
            <span className="block whitespace-nowrap text-primary">
              <KineticText text="物流シェアリング" start={250} />
            </span>
          </h1>
          <p className="mt-5 text-[clamp(1.15rem,4.6vw,1.6rem)] leading-snug font-bold">
            トヨタの交通網で
            <br className="md:hidden" />
            輸送を<span className="sweep-underline px-0.5">安価に</span>
          </p>
          <p className="mt-3 text-base text-gray">
            帰り便の空きを、
            <WordCycle words={["1枠から", "定期便で", "安く"]} />
            使う。
          </p>

          <RoundTripRoad />

          <div className="mt-6 grid gap-3 md:max-w-xl md:grid-cols-2">
            <Link
              href="/trips"
              className="state-layer flex min-h-14 items-center justify-between gap-3 bg-primary px-5 font-bold text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="flex items-center gap-2">
                <Search size={20} />
                お見積りはこちらから
              </span>
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/carrier"
              className="state-layer flex min-h-14 items-center justify-between gap-3 border border-navy bg-white px-5 font-bold text-navy transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="flex items-center gap-2">
                <Truck size={20} />
                空きを出す
                <span className="text-xs font-normal">運送会社の方</span>
              </span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </div>

      {/* 02 課題と解決：左に箇条書き、右に棒グラフ */}
      <Slide no={2} title="帰り便の空きを、輸送力に">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <Bullets
              items={[
                <>
                  行きは同業とのシェアで<strong>満載</strong>
                </>,
                <>
                  帰りの荷台は<strong className="underline decoration-primary decoration-2 underline-offset-4">空いたまま</strong>走っている
                </>,
                <>その空きを、パレット1枠から予約できる</>,
              ]}
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="bg-paper p-5">
              <p className="text-sm font-bold text-navy">積載率（例）</p>
              <div className="mt-3">
                <BarChart
                  unit="%"
                  max={100}
                  rows={[
                    { label: "行き", value: 100 },
                    { label: "帰り", value: 38, accent: true },
                  ]}
                />
              </div>
              <p className="mt-3 text-xs text-gray">例：8枠の車両で、帰りの荷物が3枠だけの場合</p>
            </div>
          </Reveal>
        </div>
      </Slide>

      {/* 03 ネットワーク：左に箇条書き、右に地区別の棒グラフ。下に地図 */}
      <Slide no={3} title="全国33支社のネットワーク">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <p className="text-navy">
              <span className="text-[56px] leading-none font-bold">
                <CountUp to={33} />
              </span>
              <span className="ml-1 text-lg font-bold">支社</span>
            </p>
            <div className="mt-4">
              <Bullets
                items={[
                  <>トヨタモビリティパーツの支社は全国に33か所</>,
                  <>
                    <strong className="underline decoration-primary decoration-2 underline-offset-4">関東・中部</strong>の2地区で16支社
                  </>,
                  <>支社間を走る帰り便を、そのまま活用できる</>,
                ]}
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="bg-paper p-5">
              <p className="text-sm font-bold text-navy">地区別の支社数</p>
              <div className="mt-3">
                <BarChart unit="" max={8} rows={REGIONS} />
              </div>
              <p className="mt-3 text-xs text-gray">出典：トヨタモビリティパーツ 支社一覧</p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={100} className="mt-6">
          <figure className="border border-line">
            <Image src="/images/top-network-map.jpg" alt="全国に広がるトヨタ輸送の事業所の地図" width={1200} height={679} sizes="(max-width: 1024px) 100vw, 1024px" className="w-full" />
          </figure>
        </Reveal>
      </Slide>

      {/* 04 使い方：4ステップを表のように並べる */}
      <Slide no={4} title="4ステップで、すぐ使える">
        <ol className="grid border-t border-line md:grid-cols-4 md:border-t-0 md:border-l">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-b border-line md:border-r md:border-b-0 md:border-t">
              <Reveal delay={i * 120} className="h-full">
                <div className="flex h-full gap-4 p-4 md:block">
                  <span className="flex size-11 shrink-0 items-center justify-center border border-navy text-navy">
                    <step.icon size={22} />
                  </span>
                  <div className="md:mt-4">
                    <p className="font-bold text-navy">
                      <span className="num mr-2 text-primary">{i + 1}</span>
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm text-gray">{step.body}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Slide>

      {/* 05 見積りへ */}
      <Slide no={5} title="お見積りはこちらから">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <Reveal>
            <Bullets
              items={[
                <>
                  料金は申込画面で<strong>その場に表示</strong>
                </>,
                <>支払いは運送会社からの請求書で</>,
                <>契約は荷主様と運送会社の間で締結</>,
              ]}
            />
          </Reveal>
          <Reveal delay={120}>
            <Link href="/trips" className="state-layer flex min-h-16 items-center justify-between gap-4 bg-primary px-6 text-white">
              <span className="text-[clamp(1.15rem,5vw,1.5rem)] font-bold whitespace-nowrap">便をさがして見積る</span>
              <ArrowRight size={24} />
            </Link>
          </Reveal>
        </div>
        <footer className="mt-10 border-t border-line pt-4">
          <Suspense fallback={<p className="text-[11px] text-gray">…</p>}>
            <SystemStatus compact />
          </Suspense>
        </footer>
      </Slide>
    </div>
  );
}

import {
  ArrowRight,
  BadgeCheck,
  Boxes,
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
import { Suspense } from "react";
import { Logo } from "@/components/logo";
import {
  CountUp,
  KineticText,
  Reveal,
  SlotRow,
  WordCycle,
} from "@/components/motion";
import { SystemStatus } from "./system-status";

/**
 * トップページ（トヨタモビリティへの提案用）。
 * Material Design 3 の色・形・動きに合わせ、文字が動くキネティック・タイポグラフィと、
 * 数字を大きく見せるインフォグラフィックで「帰り便の空きを安く使える」ことを伝える。
 * 数字は事実だけ（33支社＝トヨタモビリティパーツの支社一覧、1枠から、4ステップ）。
 */

const STEPS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Search,
    title: "便をさがす",
    body: "出発地・日付から、空いている便をえらぶ",
  },
  {
    icon: ClipboardCheck,
    title: "申し込む",
    body: "荷物と枠数を入れると、料金がその場でわかる",
  },
  {
    icon: BadgeCheck,
    title: "運送会社が承認",
    body: "内容を確認して、予約が確定する",
  },
  {
    icon: PackageCheck,
    title: "受け渡し",
    body: "積込から受け渡しまで、写真で記録が残る",
  },
];

/** 行きは満載、帰りは空き。トラックが道の端から端まで行って帰ってくる（往来） */
function RoundTripRoad() {
  return (
    <div
      className="mt-8 rounded-[16px] bg-white/75 px-4 pt-3 pb-4 backdrop-blur"
      aria-hidden
    >
      <div className="flex justify-between text-[11px] font-bold">
        <span className="flex items-center gap-1 rounded-full bg-md-primary-container px-2 py-0.5 text-md-on-primary-container">
          <Building2 size={12} /> 行き：満載
        </span>
        <span className="flex items-center gap-1 rounded-full bg-md-tertiary-container px-2 py-0.5 text-md-tertiary">
          帰り：空きを予約
        </span>
      </div>
      <div className="relative mt-3 h-8">
        <svg
          className="absolute inset-x-0 top-1/2 h-2 w-full -translate-y-1/2"
          preserveAspectRatio="none"
          viewBox="0 0 100 2"
        >
          <line
            x1="0"
            y1="1"
            x2="100"
            y2="1"
            stroke="#c3c6cf"
            strokeWidth="2"
          />
          <line
            className="road-flow"
            x1="0"
            y1="1"
            x2="100"
            y2="1"
            stroke="#0058aa"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
        </svg>
        <span className="truck-round-trip absolute top-0 left-0 flex size-8 items-center justify-center rounded-full bg-md-primary text-white shadow-md">
          <Truck size={17} strokeWidth={2.2} />
        </span>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  value,
  unit,
  label,
  delay,
  tone = "primary",
}: {
  icon: LucideIcon;
  value: React.ReactNode;
  unit: string;
  label: string;
  delay: number;
  tone?: "primary" | "tertiary";
}) {
  return (
    <Reveal delay={delay}>
      <div
        className={`h-full rounded-[28px] p-5 ${tone === "primary" ? "bg-md-primary-container" : "bg-md-tertiary-container"}`}
      >
        <Icon
          size={22}
          className={
            tone === "primary" ? "text-md-primary" : "text-md-tertiary"
          }
        />
        <p
          className={`mt-3 leading-none font-bold tracking-tight ${tone === "primary" ? "text-md-on-primary-container" : "text-md-tertiary"}`}
        >
          <span className="text-[56px]">{value}</span>
          <span className="ml-1 text-lg">{unit}</span>
        </p>
        <p className="mt-2 text-sm text-md-on-surface-variant">{label}</p>
      </div>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <div className="min-h-svh bg-md-surface text-md-on-surface">
        {/* 上のバーとヒーロー。背景の写真はこの範囲いっぱいに敷き、下端で M3 の面の色になじませる */}
        <div className="relative isolate">
          <div
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            aria-hidden
          >
            <Image
              src="/images/top-trucks.jpg"
              alt=""
              fill
              preload
              sizes="100vw"
              className="slow-zoom object-cover object-[34%_center] md:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-md-surface/90 via-md-surface/55 to-md-surface" />
          </div>
          {/* 上のバー */}
          <header className="mx-auto flex max-w-5xl items-center justify-between px-5 pt-4">
            <Logo size={22} />
            <span className="flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold tracking-wide text-md-on-surface-variant backdrop-blur">
              <Route size={14} className="text-md-primary" />
              RETURN-TRIP SHARING
            </span>
          </header>

          {/* ヒーロー：キネティック・タイポグラフィ */}
          <section className="mx-auto max-w-5xl px-5 pt-[10svh] pb-16 md:pt-[14svh]">
            <h1 className="text-[clamp(2.1rem,10.2vw,5.5rem)] leading-[1.1] font-bold tracking-tight">
              <span className="block whitespace-nowrap">
                <KineticText text="トヨタ初の" />
              </span>
              <span className="block whitespace-nowrap text-md-primary">
                <KineticText text="物流シェアリング" start={250} />
              </span>
            </h1>
            <p className="mt-5 text-[clamp(1.15rem,4.6vw,1.6rem)] leading-snug font-bold">
              トヨタの交通網で
              <br className="md:hidden" />
              輸送を<span className="sweep-underline px-0.5">安価に</span>
            </p>
            <p className="mt-3 text-base text-md-on-surface-variant">
              帰り便の空きを、
              <WordCycle words={["1枠から", "定期便で", "安く"]} />
              使う。
            </p>

            <RoundTripRoad />

            <div className="mt-6 grid gap-3 md:max-w-xl md:grid-cols-2">
              <Link
                href="/trips"
                className="state-layer flex min-h-14 items-center justify-between gap-3 rounded-full bg-md-primary px-6 font-bold text-md-on-primary shadow-[0_2px_6px_rgba(0,88,170,0.35)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-2">
                  <Search size={20} />
                  お見積りはこちらから
                </span>
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/carrier"
                className="state-layer flex min-h-14 items-center justify-between gap-3 rounded-full bg-md-secondary-container px-6 font-bold text-md-on-secondary-container transition-transform duration-200 hover:-translate-y-0.5"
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

        {/* 数字で見る（インフォグラフィック・タイポグラフィ） */}
        <section>
          <div className="mx-auto max-w-5xl px-5 py-12">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.2em] text-md-primary">
                IN NUMBERS
              </p>
              <h2 className="mt-1 text-[clamp(1.6rem,6vw,2.4rem)] leading-tight font-bold">
                数字で見る OuRay
              </h2>
            </Reveal>

            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
              <div className="col-span-2 md:col-span-1">
                <StatCard
                  icon={Building2}
                  value={<CountUp to={33} />}
                  unit="支社"
                  label="トヨタモビリティパーツの全国の支社"
                  delay={0}
                />
              </div>
              <StatCard
                icon={Boxes}
                value="1"
                unit="枠から"
                label="パレット1枠（1.1m角）から予約"
                delay={120}
                tone="tertiary"
              />
              <StatCard
                icon={Route}
                value="4"
                unit="STEP"
                label="さがす → 申込 → 承認 → 受け渡し"
                delay={240}
              />
            </div>

            {/* 行き・帰りの荷台（パレット枠のマスが順に埋まる） */}
            <Reveal delay={150} className="mt-3">
              <div className="rounded-[28px] bg-md-surface-container p-5">
                <div className="flex items-baseline justify-between">
                  <p className="text-sm font-bold">行き</p>
                  <p className="num text-sm text-md-on-surface-variant">
                    8 / 8 枠 満載
                  </p>
                </div>
                <div className="mt-2">
                  <div className="md:max-w-md">
                    <SlotRow total={8} filled={8} tone="full" />
                  </div>
                </div>
                <div className="mt-5 flex items-baseline justify-between">
                  <p className="text-sm font-bold">帰り</p>
                  <p className="text-sm text-md-on-surface-variant">
                    空き{" "}
                    <span className="num text-2xl font-bold text-md-primary">
                      5
                    </span>{" "}
                    枠 → 予約できる
                  </p>
                </div>
                <div className="mt-2">
                  <div className="md:max-w-md">
                    <SlotRow total={8} filled={3} tone="return" />
                  </div>
                </div>
                <p className="mt-4 text-xs text-md-on-surface-variant">
                  例：帰り便の空いた荷台を、パレット1枠単位で予約できます。
                </p>
              </div>
            </Reveal>

            {/* 全国の事業所の地図 */}
            <Reveal delay={100} className="mt-3">
              <figure className="overflow-hidden rounded-[28px] bg-md-surface-container">
                <Image
                  src="/images/top-network-map.jpg"
                  alt="全国に広がるトヨタ輸送の事業所の地図"
                  width={1200}
                  height={679}
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="w-full"
                />
              </figure>
            </Reveal>
          </div>
        </section>

        {/* 使い方 4 STEP（Lucide のアイコン、M3 の角丸カード） */}
        <section>
          <div className="mx-auto max-w-5xl px-5 pb-12">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.2em] text-md-primary">
                HOW IT WORKS
              </p>
              <h2 className="mt-1 text-[clamp(1.6rem,6vw,2.4rem)] leading-tight font-bold">
                4ステップで、すぐ使える
              </h2>
            </Reveal>
            <ol className="mt-6 grid gap-3 md:grid-cols-4">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <Reveal delay={i * 120} className="h-full">
                    <div className="h-full rounded-[16px] bg-md-surface-container-high p-5 transition-transform duration-300 hover:-translate-y-1">
                      <div className="flex items-center justify-between">
                        <span className="flex size-11 items-center justify-center rounded-full bg-md-primary-container text-md-primary">
                          <step.icon size={22} />
                        </span>
                        <span className="num text-4xl leading-none font-bold text-md-outline-variant">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-4 text-lg font-bold">{step.title}</p>
                      <p className="mt-1 text-sm text-md-on-surface-variant">
                        {step.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>

            {/* もう一度、見積りへ */}
            <Reveal delay={100} className="mt-8">
              <Link
                href="/trips"
                className="state-layer flex items-center justify-between gap-4 rounded-[28px] bg-md-primary p-6 text-md-on-primary"
              >
                <span>
                  <span className="block text-sm opacity-80">
                    帰り便の空き、いまの便を見る
                  </span>
                  <span className="mt-1 block text-[clamp(1.25rem,5.6vw,1.75rem)] font-bold whitespace-nowrap">
                    お見積りはこちらから
                  </span>
                </span>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/15">
                  <ArrowRight size={24} />
                </span>
              </Link>
            </Reveal>

            <footer className="pt-8">
              <Suspense fallback={<p className="text-[11px] text-gray">…</p>}>
                <SystemStatus compact />
              </Suspense>
            </footer>
          </div>
        </section>
      </div>
    </>
  );
}

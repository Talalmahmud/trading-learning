"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Calculator, Target, DollarSign, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

function fmt(n: number, decimals = 2) {
  if (!isFinite(n)) return "—";
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
function fmtUSD(n: number) {
  if (!isFinite(n)) return "—";
  return "$" + fmt(Math.abs(n));
}

const LOT_SIZES: Record<string, number> = { Standard: 100_000, Mini: 10_000, Micro: 1_000, Nano: 100 };
const MAJOR_PAIRS = ["EUR/USD","GBP/USD","AUD/USD","NZD/USD","USD/JPY","USD/CHF","USD/CAD","EUR/JPY","GBP/JPY","EUR/GBP"];
const TABS = [
  { id: "pip",      labelKey: "calc_tab_pip",      icon: DollarSign },
  { id: "position", labelKey: "calc_tab_position", icon: Target },
  { id: "pnl",      labelKey: "calc_tab_pnl",      icon: TrendingUp },
  { id: "rr",       labelKey: "calc_tab_rr",       icon: Calculator },
] as const;
type TabId = (typeof TABS)[number]["id"];

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</label>
      {children}
      {hint && <p className="text-xs text-muted-foreground/60">{hint}</p>}
    </div>
  );
}
function ResultRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between py-2.5 px-3 rounded-lg", highlight ? "bg-primary/10" : "bg-muted/20")}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={cn("text-sm font-semibold tabular-nums", highlight && "text-primary")}>{value}</span>
    </div>
  );
}
function NumInput({ value, onChange, min, step, placeholder }: { value: string; onChange: (v: string) => void; min?: string; step?: string; placeholder?: string }) {
  return <Input type="number" value={value} min={min} step={step ?? "any"} placeholder={placeholder} onChange={e => onChange(e.target.value)} className="bg-muted/20" />;
}
function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}
      className="w-full rounded-lg border border-input bg-muted/20 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50">
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function PipValueCalc() {
  const { t } = useLanguage();
  const [pair, setPair]     = useState("EUR/USD");
  const [lot, setLot]       = useState("Standard");
  const [rate, setRate]     = useState("1.1050");
  const [numLots, setNumLots] = useState("1");
  const isJpy = pair.includes("JPY"); const pipSize = isJpy ? 0.01 : 0.0001;
  const units = LOT_SIZES[lot] ?? 100_000; const n = parseFloat(numLots) || 0; const r = parseFloat(rate) || 1;
  const quoteIsUSD = pair.endsWith("/USD"); const baseIsUSD = pair.startsWith("USD/");
  let pipValuePerLot = quoteIsUSD ? pipSize * units : baseIsUSD ? (pipSize / r) * units : pipSize * units;
  const totalPipValue = pipValuePerLot * n;
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="space-y-4">
        <Field label={t("calc_pair")}><Select value={pair} onChange={setPair} options={MAJOR_PAIRS} /></Field>
        <Field label={t("calc_lot_type")}><Select value={lot} onChange={setLot} options={Object.keys(LOT_SIZES)} /></Field>
        <Field label={t("calc_num_lots")}><NumInput value={numLots} onChange={setNumLots} min="0" step="0.01" placeholder="1" /></Field>
        <Field label={`${t("calc_rate")} (${pair.split("/")[1]})`} hint={t("calc_rate_hint")}><NumInput value={rate} onChange={setRate} min="0" step="0.0001" placeholder="1.1050" /></Field>
      </div>
      <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-4">{t("calc_results")}</p>
        <ResultRow label={t("calc_pip_size")} value={isJpy ? "0.01" : "0.0001"} />
        <ResultRow label={t("calc_lot_units")} value={units.toLocaleString()} />
        <ResultRow label={t("calc_pip_val_one")} value={fmtUSD(pipValuePerLot)} />
        <ResultRow label={t("calc_pip_val_your")} value={fmtUSD(totalPipValue)} highlight />
        <ResultRow label={t("calc_10pip")} value={fmtUSD(totalPipValue * 10)} />
        <ResultRow label={t("calc_50pip")} value={fmtUSD(totalPipValue * 50)} />
        <ResultRow label={t("calc_100pip")} value={fmtUSD(totalPipValue * 100)} />
      </div>
    </div>
  );
}

function PositionSizeCalc() {
  const { t } = useLanguage();
  const [balance, setBalance] = useState("10000"); const [risk, setRisk] = useState("1");
  const [sl, setSl] = useState("20"); const [pair, setPair] = useState("EUR/USD"); const [rate, setRate] = useState("1.1050");
  const isJpy = pair.includes("JPY"); const pipSize = isJpy ? 0.01 : 0.0001;
  const quoteIsUSD = pair.endsWith("/USD"); const baseIsUSD = pair.startsWith("USD/"); const r = parseFloat(rate) || 1;
  let pipValuePerStdLot = quoteIsUSD ? pipSize * 100_000 : baseIsUSD ? (pipSize / r) * 100_000 : pipSize * 100_000;
  const riskUSD = (parseFloat(balance) || 0) * ((parseFloat(risk) || 0) / 100);
  const slPips = parseFloat(sl) || 1;
  const stdLots = riskUSD / (slPips * pipValuePerStdLot);
  const miniLots = stdLots * 10; const microLots = stdLots * 100;
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="space-y-4">
        <Field label={t("calc_balance")}><NumInput value={balance} onChange={setBalance} min="0" step="100" placeholder="10000" /></Field>
        <Field label={t("calc_risk_pct")} hint={t("calc_risk_hint")}><NumInput value={risk} onChange={setRisk} min="0" step="0.1" placeholder="1" /></Field>
        <Field label={t("calc_sl")}><NumInput value={sl} onChange={setSl} min="1" step="1" placeholder="20" /></Field>
        <Field label={t("calc_pair")}><Select value={pair} onChange={setPair} options={MAJOR_PAIRS} /></Field>
        <Field label={`${t("calc_rate")} (${pair.split("/")[1]})`}><NumInput value={rate} onChange={setRate} min="0" step="0.0001" placeholder="1.1050" /></Field>
      </div>
      <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-4">{t("calc_results")}</p>
        <ResultRow label={t("calc_risk_usd")} value={fmtUSD(riskUSD)} />
        <ResultRow label={t("calc_pip_val_std")} value={fmtUSD(pipValuePerStdLot)} />
        <Separator />
        <ResultRow label={t("calc_std_lots")} value={fmt(stdLots, 3)} highlight />
        <ResultRow label={t("calc_mini_lots")} value={fmt(miniLots, 2)} />
        <ResultRow label={t("calc_micro_lots")} value={fmt(microLots, 1)} />
        <div className="rounded-lg bg-muted/30 p-3 text-xs text-muted-foreground leading-relaxed mt-2">
          <strong className="text-foreground">{t("calc_pos_how_to")}</strong>{" "}
          {t("calc_pos_round")} {fmt(stdLots, 3)} {t("calc_pos_round2")} {fmt(miniLots, 1)} {t("calc_pos_round3")} {Math.floor(miniLots)} {t("calc_pos_round4")}
        </div>
      </div>
    </div>
  );
}

function PnLCalc() {
  const { t } = useLanguage();
  const [direction, setDirection] = useState<"long"|"short">("long");
  const [pair, setPair]   = useState("EUR/USD"); const [openPrice, setOpen] = useState("1.1000");
  const [closePrice, setClose] = useState("1.1050"); const [lot, setLot] = useState("Standard");
  const [numLots, setNumLots] = useState("1"); const [rate, setRate] = useState("1.1050");
  const isJpy = pair.includes("JPY"); const pipSize = isJpy ? 0.01 : 0.0001;
  const units = LOT_SIZES[lot] ?? 100_000; const n = parseFloat(numLots) || 0; const r = parseFloat(rate) || 1;
  const quoteIsUSD = pair.endsWith("/USD"); const baseIsUSD = pair.startsWith("USD/");
  let pipValuePerLot = quoteIsUSD ? pipSize * units : baseIsUSD ? (pipSize / r) * units : pipSize * units;
  const rawPriceDiff = (parseFloat(closePrice) || 0) - (parseFloat(openPrice) || 0);
  const pips = rawPriceDiff / pipSize * (direction === "long" ? 1 : -1);
  const pnl  = pips * pipValuePerLot * n;
  const isProfit = pnl >= 0;
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="space-y-4">
        <Field label={t("calc_direction")}>
          <div className="flex gap-2">
            {(["long","short"] as const).map(d => (
              <button key={d} onClick={() => setDirection(d)}
                className={cn("flex-1 rounded-lg border py-2 text-sm font-medium capitalize transition-colors",
                  direction === d ? d === "long" ? "border-green-500/60 bg-green-500/15 text-green-400" : "border-red-500/60 bg-red-500/15 text-red-400"
                                  : "border-border/50 bg-muted/10 text-muted-foreground hover:bg-muted/30")}>
                {d === "long" ? t("calc_long") : t("calc_short")}
              </button>
            ))}
          </div>
        </Field>
        <Field label={t("calc_pair")}><Select value={pair} onChange={setPair} options={MAJOR_PAIRS} /></Field>
        <Field label={t("calc_open")}><NumInput value={openPrice} onChange={setOpen} min="0" step="0.0001" placeholder="1.1000" /></Field>
        <Field label={t("calc_close")}><NumInput value={closePrice} onChange={setClose} min="0" step="0.0001" placeholder="1.1050" /></Field>
        <Field label={t("calc_lot_type")}><Select value={lot} onChange={setLot} options={Object.keys(LOT_SIZES)} /></Field>
        <Field label={t("calc_num_lots")}><NumInput value={numLots} onChange={setNumLots} min="0" step="0.01" placeholder="1" /></Field>
        <Field label={t("calc_cross_rate")}><NumInput value={rate} onChange={setRate} min="0" step="0.0001" placeholder="1.1050" /></Field>
      </div>
      <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-4">{t("calc_results")}</p>
        <ResultRow label={t("calc_price_diff")} value={fmt(Math.abs(rawPriceDiff), 5) + " pts"} />
        <ResultRow label={t("calc_pips")} value={fmt(pips, 1) + " pips"} />
        <ResultRow label={t("calc_pip_val_lot")} value={fmtUSD(pipValuePerLot)} />
        <Separator />
        <div className={cn("flex items-center justify-between py-3 px-3 rounded-lg font-bold", isProfit ? "bg-green-500/15 text-green-400" : "bg-red-500/15 text-red-400")}>
          <span className="text-sm">{isProfit ? t("calc_profit") : t("calc_loss")}</span>
          <span className="text-xl tabular-nums">{isProfit ? "+" : "-"}{fmtUSD(Math.abs(pnl))}</span>
        </div>
      </div>
    </div>
  );
}

function RRCalc() {
  const { t } = useLanguage();
  const [balance, setBalance] = useState("10000"); const [risk, setRisk] = useState("1");
  const [sl, setSl] = useState("20"); const [tp, setTp] = useState("40"); const [winRate, setWinRate] = useState("50");
  const riskUSD = (parseFloat(balance) || 0) * ((parseFloat(risk) || 0) / 100);
  const slPips = parseFloat(sl) || 1; const tpPips = parseFloat(tp) || 1;
  const rrRatio = tpPips / slPips; const wr = parseFloat(winRate) / 100;
  const expectancyPips = wr * tpPips - (1 - wr) * slPips;
  const rewardUSD = riskUSD * rrRatio;
  const beWinRate = (1 / (1 + rrRatio)) * 100;
  const expectancyUSD = wr * rewardUSD - (1 - wr) * riskUSD;
  const isProfitable = expectancyPips > 0;
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="space-y-4">
        <Field label={t("calc_balance")}><NumInput value={balance} onChange={setBalance} min="0" step="100" placeholder="10000" /></Field>
        <Field label={t("calc_risk_pct")}><NumInput value={risk} onChange={setRisk} min="0" step="0.1" placeholder="1" /></Field>
        <Field label={t("calc_sl")}><NumInput value={sl} onChange={setSl} min="1" step="1" placeholder="20" /></Field>
        <Field label={t("calc_tp")}><NumInput value={tp} onChange={setTp} min="1" step="1" placeholder="40" /></Field>
        <Field label={t("calc_win_rate")} hint={t("calc_win_rate_hint")}><NumInput value={winRate} onChange={setWinRate} min="0" step="1" placeholder="50" /></Field>
      </div>
      <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-4">{t("calc_results")}</p>
        <ResultRow label={t("calc_risk_usd")} value={fmtUSD(riskUSD)} />
        <ResultRow label={t("calc_reward_usd")} value={fmtUSD(rewardUSD)} />
        <ResultRow label={t("calc_rr_ratio")} value={`1 : ${fmt(rrRatio, 2)}`} highlight />
        <Separator />
        <ResultRow label={t("calc_be_win")} value={fmt(beWinRate, 1) + "%"} />
        <ResultRow label={t("calc_exp_pips")} value={fmt(expectancyPips, 2) + " pips"} />
        <ResultRow label={t("calc_exp_usd")} value={(expectancyUSD >= 0 ? "+" : "") + fmtUSD(expectancyUSD)} />
        <div className={cn("rounded-lg p-3 text-xs leading-relaxed mt-1", isProfitable ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400")}>
          {isProfitable
            ? `${winRate}% ${t("calc_win_rate").toLowerCase()} & 1:${fmt(rrRatio,2)} R:R — expectancy: +${fmt(expectancyUSD,2)} USD/trade`
            : `${t("calc_be_win")}: ${fmt(beWinRate,1)}%`}
        </div>
      </div>
    </div>
  );
}

export default function CalculatorPage() {
  const { t } = useLanguage();
  const [active, setActive] = useState<TabId>("pip");
  const titleMap: Record<TabId, string> = { pip: "calc_pip_title", position: "calc_pos_title", pnl: "calc_pnl_title", rr: "calc_rr_title" };
  const descMap:  Record<TabId, string> = { pip: "calc_pip_desc",  position: "calc_pos_desc",  pnl: "calc_pnl_desc",  rr: "calc_rr_desc"  };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">{t("calc_title")}</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">{t("calc_sub")}</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {TABS.map(({ id, labelKey, icon: Icon }) => (
          <button key={id} onClick={() => setActive(id)}
            className={cn("flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-all",
              active === id ? "border-primary bg-primary text-primary-foreground" : "border-border/50 bg-muted/10 text-muted-foreground hover:bg-muted/30 hover:text-foreground")}>
            <Icon className="h-4 w-4" />{t(labelKey)}
          </button>
        ))}
      </div>

      <Card className="border-border/50">
        <CardHeader className="pb-4">
          <CardTitle>{t(titleMap[active])}</CardTitle>
          <CardDescription>{t(descMap[active])}</CardDescription>
        </CardHeader>
        <CardContent>
          {active === "pip"      && <PipValueCalc />}
          {active === "position" && <PositionSizeCalc />}
          {active === "pnl"      && <PnLCalc />}
          {active === "rr"       && <RRCalc />}
        </CardContent>
      </Card>

      <p className="mt-4 text-xs text-muted-foreground text-center">{t("calc_disclaimer")}</p>
    </div>
  );
}

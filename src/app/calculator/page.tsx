"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Calculator, Target, DollarSign, TrendingUp } from "lucide-react";

// ─── helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number, decimals = 2) {
  if (!isFinite(n)) return "—";
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function fmtUSD(n: number) {
  if (!isFinite(n)) return "—";
  return "$" + fmt(Math.abs(n));
}

const LOT_SIZES: Record<string, number> = {
  Standard: 100_000,
  Mini: 10_000,
  Micro: 1_000,
  Nano: 100,
};

const MAJOR_PAIRS = [
  "EUR/USD", "GBP/USD", "AUD/USD", "NZD/USD",
  "USD/JPY", "USD/CHF", "USD/CAD",
  "EUR/JPY", "GBP/JPY", "EUR/GBP",
];

// ─── Tab config ──────────────────────────────────────────────────────────────

const TABS = [
  { id: "pip",      label: "Pip Value",      icon: DollarSign  },
  { id: "position", label: "Position Size",  icon: Target      },
  { id: "pnl",      label: "Profit / Loss",  icon: TrendingUp  },
  { id: "rr",       label: "Risk / Reward",  icon: Calculator  },
] as const;

type TabId = (typeof TABS)[number]["id"];

// ─── shared sub-components ───────────────────────────────────────────────────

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

function NumInput({ value, onChange, min, step, placeholder }: {
  value: string; onChange: (v: string) => void; min?: string; step?: string; placeholder?: string;
}) {
  return (
    <Input
      type="number"
      value={value}
      min={min}
      step={step ?? "any"}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="bg-muted/20"
    />
  );
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-input bg-muted/20 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50"
    >
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

// ─── Calculator panels ───────────────────────────────────────────────────────

function PipValueCalc() {
  const [pair, setPair]     = useState("EUR/USD");
  const [lot, setLot]       = useState("Standard");
  const [rate, setRate]     = useState("1.1050");
  const [numLots, setNumLots] = useState("1");

  const isJpy   = pair.includes("JPY");
  const pipSize = isJpy ? 0.01 : 0.0001;
  const units   = LOT_SIZES[lot] ?? 100_000;
  const n       = parseFloat(numLots) || 0;
  const r       = parseFloat(rate)    || 1;

  // For pairs where USD is quote (EUR/USD, GBP/USD …): pip value in USD = pipSize × units
  // For pairs where USD is base (USD/JPY, USD/CHF …): pip value in USD = pipSize / rate × units
  // For cross pairs (EUR/JPY, EUR/GBP …): approximate via quoted rate
  const quoteIsUSD = pair.endsWith("/USD");
  const baseIsUSD  = pair.startsWith("USD/");

  let pipValuePerLot: number;
  if (quoteIsUSD)     pipValuePerLot = pipSize * units;
  else if (baseIsUSD) pipValuePerLot = (pipSize / r) * units;
  else                pipValuePerLot = pipSize * units; // simplified for cross pairs

  const totalPipValue = pipValuePerLot * n;

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="space-y-4">
        <Field label="Currency Pair">
          <Select value={pair} onChange={setPair} options={MAJOR_PAIRS} />
        </Field>
        <Field label="Lot Type">
          <Select value={lot} onChange={setLot} options={Object.keys(LOT_SIZES)} />
        </Field>
        <Field label="Number of Lots">
          <NumInput value={numLots} onChange={setNumLots} min="0" step="0.01" placeholder="1" />
        </Field>
        <Field label={`Current ${pair.split("/")[1]} Rate`} hint="Enter the current exchange rate">
          <NumInput value={rate} onChange={setRate} min="0" step="0.0001" placeholder="1.1050" />
        </Field>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-4">Results</p>
        <ResultRow label="Pip size" value={isJpy ? "0.01" : "0.0001"} />
        <ResultRow label="Lot units" value={units.toLocaleString()} />
        <ResultRow label="Pip value (1 lot)" value={fmtUSD(pipValuePerLot)} />
        <ResultRow label="Pip value (your lots)" value={fmtUSD(totalPipValue)} highlight />
        <ResultRow label="10-pip move" value={fmtUSD(totalPipValue * 10)} />
        <ResultRow label="50-pip move" value={fmtUSD(totalPipValue * 50)} />
        <ResultRow label="100-pip move" value={fmtUSD(totalPipValue * 100)} />
      </div>
    </div>
  );
}

function PositionSizeCalc() {
  const [balance, setBalance]   = useState("10000");
  const [risk, setRisk]         = useState("1");
  const [sl, setSl]             = useState("20");
  const [pair, setPair]         = useState("EUR/USD");
  const [rate, setRate]         = useState("1.1050");

  const isJpy     = pair.includes("JPY");
  const pipSize   = isJpy ? 0.01 : 0.0001;
  const quoteIsUSD = pair.endsWith("/USD");
  const baseIsUSD  = pair.startsWith("USD/");
  const r         = parseFloat(rate)    || 1;

  let pipValuePerStdLot: number;
  if (quoteIsUSD)     pipValuePerStdLot = pipSize * 100_000;
  else if (baseIsUSD) pipValuePerStdLot = (pipSize / r) * 100_000;
  else                pipValuePerStdLot = pipSize * 100_000;

  const riskUSD     = (parseFloat(balance) || 0) * ((parseFloat(risk) || 0) / 100);
  const slPips      = parseFloat(sl) || 1;
  const stdLots     = riskUSD / (slPips * pipValuePerStdLot);
  const miniLots    = stdLots * 10;
  const microLots   = stdLots * 100;

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="space-y-4">
        <Field label="Account Balance (USD)">
          <NumInput value={balance} onChange={setBalance} min="0" step="100" placeholder="10000" />
        </Field>
        <Field label="Risk (%)" hint="Recommended: 1–2% per trade">
          <NumInput value={risk} onChange={setRisk} min="0" step="0.1" placeholder="1" />
        </Field>
        <Field label="Stop Loss (pips)">
          <NumInput value={sl} onChange={setSl} min="1" step="1" placeholder="20" />
        </Field>
        <Field label="Currency Pair">
          <Select value={pair} onChange={setPair} options={MAJOR_PAIRS} />
        </Field>
        <Field label={`Current ${pair.split("/")[1]} Rate`}>
          <NumInput value={rate} onChange={setRate} min="0" step="0.0001" placeholder="1.1050" />
        </Field>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-4">Results</p>
        <ResultRow label="Risk amount (USD)" value={fmtUSD(riskUSD)} />
        <ResultRow label="Pip value (1 std lot)" value={fmtUSD(pipValuePerStdLot)} />
        <Separator />
        <ResultRow label="Standard lots" value={fmt(stdLots, 3)} highlight />
        <ResultRow label="Mini lots" value={fmt(miniLots, 2)} />
        <ResultRow label="Micro lots" value={fmt(microLots, 1)} />
        <div className="rounded-lg bg-muted/30 p-3 text-xs text-muted-foreground leading-relaxed mt-2">
          <strong className="text-foreground">How to use:</strong> Round down to the nearest available lot size on your broker.
          E.g., {fmt(stdLots, 3)} std = {fmt(miniLots, 1)} mini lots (round down to {Math.floor(miniLots)} mini lots).
        </div>
      </div>
    </div>
  );
}

function PnLCalc() {
  const [direction, setDirection] = useState<"long" | "short">("long");
  const [pair, setPair]       = useState("EUR/USD");
  const [openPrice, setOpen]  = useState("1.1000");
  const [closePrice, setClose] = useState("1.1050");
  const [lot, setLot]         = useState("Standard");
  const [numLots, setNumLots] = useState("1");
  const [rate, setRate]       = useState("1.1050");

  const isJpy     = pair.includes("JPY");
  const pipSize   = isJpy ? 0.01 : 0.0001;
  const units     = LOT_SIZES[lot] ?? 100_000;
  const n         = parseFloat(numLots) || 0;
  const r         = parseFloat(rate)    || 1;
  const open      = parseFloat(openPrice)  || 0;
  const close     = parseFloat(closePrice) || 0;

  const quoteIsUSD = pair.endsWith("/USD");
  const baseIsUSD  = pair.startsWith("USD/");

  let pipValuePerLot: number;
  if (quoteIsUSD)     pipValuePerLot = pipSize * units;
  else if (baseIsUSD) pipValuePerLot = (pipSize / r) * units;
  else                pipValuePerLot = pipSize * units;

  const rawPriceDiff = close - open;
  const pips = rawPriceDiff / pipSize * (direction === "long" ? 1 : -1);
  const pnl  = pips * pipValuePerLot * n;

  const isProfit = pnl >= 0;

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="space-y-4">
        <Field label="Direction">
          <div className="flex gap-2">
            {(["long", "short"] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDirection(d)}
                className={cn(
                  "flex-1 rounded-lg border py-2 text-sm font-medium capitalize transition-colors",
                  direction === d
                    ? d === "long"
                      ? "border-green-500/60 bg-green-500/15 text-green-400"
                      : "border-red-500/60 bg-red-500/15 text-red-400"
                    : "border-border/50 bg-muted/10 text-muted-foreground hover:bg-muted/30"
                )}
              >
                {d === "long" ? "▲ Long (Buy)" : "▼ Short (Sell)"}
              </button>
            ))}
          </div>
        </Field>
        <Field label="Currency Pair">
          <Select value={pair} onChange={setPair} options={MAJOR_PAIRS} />
        </Field>
        <Field label="Open Price">
          <NumInput value={openPrice} onChange={setOpen} min="0" step="0.0001" placeholder="1.1000" />
        </Field>
        <Field label="Close Price">
          <NumInput value={closePrice} onChange={setClose} min="0" step="0.0001" placeholder="1.1050" />
        </Field>
        <Field label="Lot Type">
          <Select value={lot} onChange={setLot} options={Object.keys(LOT_SIZES)} />
        </Field>
        <Field label="Number of Lots">
          <NumInput value={numLots} onChange={setNumLots} min="0" step="0.01" placeholder="1" />
        </Field>
        <Field label={`Current Rate (for non-USD pairs)`}>
          <NumInput value={rate} onChange={setRate} min="0" step="0.0001" placeholder="1.1050" />
        </Field>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-4">Results</p>
        <ResultRow label="Price difference" value={fmt(Math.abs(rawPriceDiff), 5) + " pts"} />
        <ResultRow label="Pips" value={fmt(pips, 1) + " pips"} />
        <ResultRow label="Pip value per lot" value={fmtUSD(pipValuePerLot)} />
        <Separator />
        <div className={cn(
          "flex items-center justify-between py-3 px-3 rounded-lg font-bold",
          isProfit ? "bg-green-500/15 text-green-400" : "bg-red-500/15 text-red-400"
        )}>
          <span className="text-sm">{isProfit ? "Profit" : "Loss"}</span>
          <span className="text-xl tabular-nums">{isProfit ? "+" : "-"}{fmtUSD(Math.abs(pnl))}</span>
        </div>
        {!isProfit && (
          <p className="text-xs text-muted-foreground px-1">
            A {Math.abs(pips).toFixed(1)}-pip adverse move on a {direction} trade.
          </p>
        )}
      </div>
    </div>
  );
}

function RRCalc() {
  const [balance, setBalance] = useState("10000");
  const [risk, setRisk]       = useState("1");
  const [sl, setSl]           = useState("20");
  const [tp, setTp]           = useState("40");
  const [winRate, setWinRate] = useState("50");

  const riskUSD  = (parseFloat(balance) || 0) * ((parseFloat(risk) || 0) / 100);
  const slPips   = parseFloat(sl) || 1;
  const tpPips   = parseFloat(tp) || 1;
  const rrRatio  = tpPips / slPips;
  const wr       = parseFloat(winRate) / 100;

  // Expectancy per trade = (winRate × rewardPips) – (lossRate × riskPips)
  const expectancyPips = wr * tpPips - (1 - wr) * slPips;
  const rewardUSD      = riskUSD * rrRatio;

  // break-even win rate = 1 / (1 + RR)
  const beWinRate = (1 / (1 + rrRatio)) * 100;

  // Expectancy in USD per trade
  const expectancyUSD = wr * rewardUSD - (1 - wr) * riskUSD;

  const isProfitable = expectancyPips > 0;

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="space-y-4">
        <Field label="Account Balance (USD)">
          <NumInput value={balance} onChange={setBalance} min="0" step="100" placeholder="10000" />
        </Field>
        <Field label="Risk per Trade (%)">
          <NumInput value={risk} onChange={setRisk} min="0" step="0.1" placeholder="1" />
        </Field>
        <Field label="Stop Loss (pips)">
          <NumInput value={sl} onChange={setSl} min="1" step="1" placeholder="20" />
        </Field>
        <Field label="Take Profit (pips)">
          <NumInput value={tp} onChange={setTp} min="1" step="1" placeholder="40" />
        </Field>
        <Field label="Expected Win Rate (%)" hint="Your strategy's estimated win rate">
          <NumInput value={winRate} onChange={setWinRate} min="0" step="1" placeholder="50" />
        </Field>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-4">Results</p>
        <ResultRow label="Risk amount (USD)" value={fmtUSD(riskUSD)} />
        <ResultRow label="Potential reward (USD)" value={fmtUSD(rewardUSD)} />
        <ResultRow label="Risk / Reward ratio" value={`1 : ${fmt(rrRatio, 2)}`} highlight />
        <Separator />
        <ResultRow label="Break-even win rate" value={fmt(beWinRate, 1) + "%"} />
        <ResultRow label="Expectancy (pips/trade)" value={fmt(expectancyPips, 2) + " pips"} />
        <ResultRow label="Expectancy (USD/trade)" value={(expectancyUSD >= 0 ? "+" : "") + fmtUSD(expectancyUSD)} />
        <div className={cn(
          "rounded-lg p-3 text-xs leading-relaxed mt-1",
          isProfitable ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
        )}>
          {isProfitable
            ? `With a ${winRate}% win rate and 1:${fmt(rrRatio, 2)} R:R, this setup has a positive expectancy of ${fmt(expectancyPips, 1)} pips per trade. Over 100 trades: ~${fmt(expectancyUSD * 100, 0)} USD expected.`
            : `With a ${winRate}% win rate and 1:${fmt(rrRatio, 2)} R:R, this setup has a negative expectancy. You need a win rate above ${fmt(beWinRate, 1)}% or better R:R to be profitable.`}
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function CalculatorPage() {
  const [active, setActive] = useState<TabId>("pip");

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">Forex Calculators</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Essential tools to size your trades, calculate pip values, project profit/loss, and evaluate risk/reward before entering any position.
        </p>
      </div>

      {/* Tab bar */}
      <div className="flex flex-wrap gap-2 mb-8">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            className={cn(
              "flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-all",
              active === id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border/50 bg-muted/10 text-muted-foreground hover:bg-muted/30 hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      <Card className="border-border/50">
        <CardHeader className="pb-4">
          {active === "pip" && (
            <>
              <CardTitle>Pip Value Calculator</CardTitle>
              <CardDescription>Find out the monetary value of each pip for any pair and lot size.</CardDescription>
            </>
          )}
          {active === "position" && (
            <>
              <CardTitle>Position Size Calculator</CardTitle>
              <CardDescription>Calculate the exact lot size to risk a fixed percentage of your account.</CardDescription>
            </>
          )}
          {active === "pnl" && (
            <>
              <CardTitle>Profit / Loss Calculator</CardTitle>
              <CardDescription>Estimate profit or loss for a trade given open/close prices and lot size.</CardDescription>
            </>
          )}
          {active === "rr" && (
            <>
              <CardTitle>Risk / Reward Calculator</CardTitle>
              <CardDescription>Evaluate whether a trade setup has positive expectancy over time.</CardDescription>
            </>
          )}
        </CardHeader>
        <CardContent>
          {active === "pip"      && <PipValueCalc />}
          {active === "position" && <PositionSizeCalc />}
          {active === "pnl"      && <PnLCalc />}
          {active === "rr"       && <RRCalc />}
        </CardContent>
      </Card>

      <p className="mt-4 text-xs text-muted-foreground text-center">
        Calculations are approximate and for educational purposes only. Always verify with your broker before trading.
      </p>
    </div>
  );
}

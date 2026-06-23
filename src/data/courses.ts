export type Lesson = {
  id: string;
  title: string;
  titleBn?: string;
  duration: string;
  content: string;
  contentBn?: string;
  keyPoints: string[];
  keyPointsBn?: string[];
};

export type Course = {
  id: string;
  title: string;
  titleBn?: string;
  description: string;
  descriptionBn?: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  lessons: Lesson[];
  icon: string;
  color: string;
};

export const courses: Course[] = [
  {
    id: "forex-fundamentals",
    title: "Forex Fundamentals",
    description: "Learn the core concepts of the foreign exchange market, how it works, and who participates.",
    level: "Beginner",
    duration: "2h 30m",
    icon: "BookOpen",
    color: "from-blue-500 to-cyan-500",
    lessons: [
      {
        id: "what-is-forex",
        title: "What is Forex Trading?",
        duration: "15 min",
        keyPoints: [
          "Forex (Foreign Exchange) is the global marketplace for trading national currencies",
          "It is the largest and most liquid financial market in the world with ~$7.5 trillion daily volume",
          "Unlike stock markets, forex operates 24 hours a day, 5 days a week",
          "Major trading centers: London, New York, Tokyo, Sydney",
        ],
        content: `## What is Forex Trading?

Forex, short for **Foreign Exchange**, is the global marketplace where currencies are traded against one another. It is the largest and most liquid financial market in the world, with an average daily trading volume exceeding **$7.5 trillion**.

### How Does It Work?

When you travel abroad and exchange your home currency for another, you are participating in the forex market. In trading, this is done at scale — speculating on whether one currency will rise or fall against another.

Currency pairs are quoted like this: **EUR/USD = 1.1050**

This means 1 Euro buys 1.1050 US Dollars.

### Who Participates?

- **Central Banks** — Control monetary policy and can move markets significantly
- **Commercial Banks** — Facilitate transactions for clients and trade on their own behalf
- **Hedge Funds** — Speculate for profit
- **Corporations** — Hedge against currency risk in international business
- **Retail Traders** — Individual traders like you, accessing the market through brokers

### Market Sessions

The forex market operates across four major sessions:

| Session | Time (UTC) | Major Pairs |
|---------|-----------|-------------|
| Sydney  | 10pm–7am  | AUD, NZD    |
| Tokyo   | 12am–9am  | JPY, AUD    |
| London  | 8am–5pm   | EUR, GBP    |
| New York | 1pm–10pm | USD, CAD    |

The **London-New York overlap** (1pm–5pm UTC) is the most active period.`,
      },
      {
        id: "currency-pairs",
        title: "Understanding Currency Pairs",
        duration: "20 min",
        keyPoints: [
          "Currency pairs show the exchange rate between two currencies",
          "The first currency is the base currency; the second is the quote currency",
          "Majors include EUR/USD, GBP/USD, USD/JPY, and USD/CHF",
          "Minors and exotics offer more volatility but less liquidity",
        ],
        content: `## Understanding Currency Pairs

Every forex trade involves buying one currency and simultaneously selling another. These are called **currency pairs**.

### Anatomy of a Currency Pair

\`EUR/USD = 1.1050\`

- **EUR** — Base currency (what you're buying)
- **USD** — Quote currency (what you're selling/paying with)
- **1.1050** — Exchange rate (1 EUR costs 1.1050 USD)

### Types of Currency Pairs

#### Major Pairs
The most traded pairs, all involving USD:
- **EUR/USD** — Euro / US Dollar (most traded)
- **GBP/USD** — British Pound / US Dollar ("Cable")
- **USD/JPY** — US Dollar / Japanese Yen
- **USD/CHF** — US Dollar / Swiss Franc
- **AUD/USD** — Australian Dollar / US Dollar ("Aussie")
- **USD/CAD** — US Dollar / Canadian Dollar ("Loonie")
- **NZD/USD** — New Zealand Dollar / US Dollar ("Kiwi")

#### Minor Pairs (Cross Pairs)
Pairs without USD:
- EUR/GBP, EUR/JPY, GBP/JPY

#### Exotic Pairs
One major currency + an emerging market currency:
- USD/TRY, EUR/SEK, USD/ZAR

### Bid and Ask Price

Every pair has two prices:
- **Bid** — The price the broker will buy from you
- **Ask** — The price the broker will sell to you
- **Spread** — The difference between bid and ask (broker's profit)`,
      },
      {
        id: "pips-and-lots",
        title: "Pips, Lots, and Position Sizing",
        duration: "20 min",
        keyPoints: [
          "A pip is the smallest price move in a currency pair (usually 0.0001)",
          "Lot size determines the size of your trade",
          "Standard lot = 100,000 units; Mini lot = 10,000 units; Micro lot = 1,000 units",
          "Proper position sizing is critical to risk management",
        ],
        content: `## Pips, Lots, and Position Sizing

Understanding how price movements are measured and how to size your trades is essential before placing any trade.

### What is a Pip?

A **pip** (Percentage In Point) is the smallest standard price move in forex, typically the **4th decimal place**.

- EUR/USD moves from 1.1050 to 1.1051 = **1 pip move**
- For JPY pairs (only 2 decimal places): USD/JPY moves from 110.50 to 110.51 = **1 pip**

Modern brokers often quote to 5 decimal places (pipettes), e.g., 1.10505.

### What is a Lot?

A lot is the standard unit of measurement for a trade size:

| Lot Type    | Units      | Pip Value (EUR/USD) |
|-------------|------------|---------------------|
| Standard    | 100,000    | ~$10 per pip        |
| Mini        | 10,000     | ~$1 per pip         |
| Micro       | 1,000      | ~$0.10 per pip      |
| Nano        | 100        | ~$0.01 per pip      |

### Position Sizing Formula

**Never risk more than 1-2% of your account on a single trade.**

\`\`\`
Position Size = (Account Balance × Risk %) / (Stop Loss in Pips × Pip Value)
\`\`\`

**Example:**
- Account: $10,000
- Risk: 1% = $100
- Stop Loss: 20 pips
- Pip Value: $10 (standard lot)

Position Size = $100 / (20 × $10) = 0.5 lots (mini lots = 5)`,
      },
      {
        id: "leverage-and-margin",
        title: "Leverage and Margin",
        duration: "25 min",
        keyPoints: [
          "Leverage allows you to control a larger position with a smaller deposit",
          "Common forex leverage: 50:1, 100:1, even 500:1",
          "Margin is the deposit required to open a leveraged position",
          "High leverage amplifies both gains AND losses",
        ],
        content: `## Leverage and Margin

Leverage is one of the most powerful — and dangerous — features of forex trading.

### What is Leverage?

Leverage lets you control a position much larger than your actual deposit.

With **100:1 leverage**, a $1,000 deposit controls a $100,000 position.

| Leverage | Deposit Required for $100k | Move to Wipe Account |
|----------|---------------------------|----------------------|
| 10:1     | $10,000                   | 10%                  |
| 50:1     | $2,000                    | 2%                   |
| 100:1    | $1,000                    | 1%                   |
| 500:1    | $200                      | 0.2%                 |

### What is Margin?

**Margin** is the collateral required to open a trade. It is NOT a fee — it is a security deposit held by your broker.

- **Required Margin** — The amount locked as collateral for your open position
- **Free Margin** — Remaining equity available to open new trades
- **Margin Call** — When your losses approach your margin, the broker will warn you or close trades

### Margin Call Example

- Account balance: $1,000
- Open 1 standard lot EUR/USD (requires $1,000 at 100:1)
- If EUR/USD drops 100 pips = $1,000 loss
- You receive a **margin call** and position is closed

### Key Takeaway

Leverage is a double-edged sword. Most retail traders who blow their accounts do so because of over-leverage. **Start small, use low leverage.**`,
      },
    ],
  },
  {
    id: "technical-analysis",
    title: "Technical Analysis",
    description: "Master chart reading, candlestick patterns, indicators, and price action strategies.",
    level: "Intermediate",
    duration: "4h 15m",
    icon: "TrendingUp",
    color: "from-purple-500 to-pink-500",
    lessons: [
      {
        id: "candlestick-basics",
        title: "Candlestick Charts Explained",
        duration: "25 min",
        keyPoints: [
          "Candlesticks show open, high, low, and close price for a time period",
          "A green/white candle means close > open (bullish)",
          "A red/black candle means close < open (bearish)",
          "The wick shows the highest and lowest prices reached",
        ],
        content: `## Candlestick Charts Explained

Candlestick charts originated in Japan in the 1700s and are the most popular chart type used by forex traders today.

### Anatomy of a Candlestick

Each candlestick represents one time period (1m, 5m, 1h, 1D, etc.):

\`\`\`
    │  ← Upper Wick (shadow)
   ┌─┐
   │ │ ← Body (Open to Close)
   └─┘
    │  ← Lower Wick (shadow)
\`\`\`

- **Open** — Price at start of period
- **Close** — Price at end of period
- **High** — Highest price reached
- **Low** — Lowest price reached

### Bullish vs Bearish Candles

- **Green (Bullish)** — Close is ABOVE open (buyers won)
- **Red (Bearish)** — Close is BELOW open (sellers won)

### Key Single Candle Patterns

| Pattern | Shape | Meaning |
|---------|-------|---------|
| Doji | Open ≈ Close | Indecision |
| Hammer | Small body, long lower wick | Bullish reversal |
| Shooting Star | Small body, long upper wick | Bearish reversal |
| Marubozu | No wicks | Strong momentum |

### Multi-Candle Patterns

- **Bullish Engulfing** — Large green candle engulfs previous red = buy signal
- **Bearish Engulfing** — Large red candle engulfs previous green = sell signal
- **Morning Star** — 3-candle bullish reversal pattern
- **Evening Star** — 3-candle bearish reversal pattern`,
      },
      {
        id: "support-resistance",
        title: "Support & Resistance Levels",
        duration: "30 min",
        keyPoints: [
          "Support is a price level where buying pressure stops a downtrend",
          "Resistance is a price level where selling pressure stops an uptrend",
          "Broken support becomes resistance (and vice versa)",
          "The more times a level is tested, the stronger it becomes",
        ],
        content: `## Support & Resistance Levels

Support and resistance are the foundation of technical analysis. They represent price levels where the market has historically reversed or paused.

### Support

A **support level** is a price floor where demand is strong enough to prevent further decline.

- Buyers step in at support
- Price bounces upward
- The more times it holds, the stronger the level

### Resistance

A **resistance level** is a price ceiling where supply is strong enough to prevent further advance.

- Sellers step in at resistance
- Price reverses downward
- Strong resistance often marks highs

### Role Reversal

When a support level is **broken**, it often becomes resistance — and vice versa. This is one of the most powerful concepts in technical analysis.

### How to Identify Levels

1. Look for **swing highs and lows** on higher timeframes (Daily, 4H)
2. Find areas where price **repeatedly reversed**
3. Mark **round numbers** (1.2000, 1.2500) — these act as psychological levels
4. Look for **gaps** in the chart — they often become support/resistance

### Trading at Key Levels

**At support:** Look for bullish candlestick patterns to go long
**At resistance:** Look for bearish candlestick patterns to go short

Always confirm with volume or other indicators — never trade a level in isolation.`,
      },
      {
        id: "moving-averages",
        title: "Moving Averages",
        duration: "25 min",
        keyPoints: [
          "Moving averages smooth out price data to identify trends",
          "SMA (Simple) gives equal weight to all periods",
          "EMA (Exponential) gives more weight to recent prices",
          "Common settings: 20, 50, 100, 200 period MAs",
        ],
        content: `## Moving Averages

Moving averages are among the most widely used indicators in forex trading. They help identify trend direction and potential entry/exit points.

### Simple Moving Average (SMA)

The SMA calculates the average closing price over N periods:

\`SMA(20) = (Sum of last 20 closes) / 20\`

All periods are weighted equally.

### Exponential Moving Average (EMA)

The EMA gives **more weight to recent prices**, making it more responsive to current price action.

**Most traders prefer EMAs** because they react faster to price changes.

### Common Moving Average Settings

| Period | Type | Use |
|--------|------|-----|
| 20 EMA | Short | Short-term trend |
| 50 EMA | Medium | Medium-term trend |
| 100 SMA | Long | Major trend |
| 200 SMA | Very Long | Bull/Bear market line |

### Trading Signals

**Golden Cross** — 50 MA crosses ABOVE 200 MA = Bullish long-term signal
**Death Cross** — 50 MA crosses BELOW 200 MA = Bearish long-term signal

**Price above MA** = Uptrend — look for buy opportunities on pullbacks
**Price below MA** = Downtrend — look for sell opportunities on bounces

### MA as Dynamic Support/Resistance

The 20 and 50 EMA often act as dynamic support/resistance in trending markets. Price pulls back to the EMA and bounces — this is a classic trend-following entry.`,
      },
      {
        id: "rsi-macd",
        title: "RSI & MACD Indicators",
        duration: "35 min",
        keyPoints: [
          "RSI measures momentum and identifies overbought/oversold conditions",
          "RSI above 70 = overbought; below 30 = oversold",
          "MACD shows trend direction and momentum",
          "MACD crossovers and divergence are powerful signals",
        ],
        content: `## RSI & MACD Indicators

### RSI — Relative Strength Index

The RSI is a momentum oscillator that measures the speed and magnitude of price changes. It ranges from 0 to 100.

**Standard Settings:** 14 periods

#### RSI Levels
- **Above 70** — Overbought (price may be due for a pullback)
- **Below 30** — Oversold (price may be due for a bounce)
- **50 Level** — Acts as midpoint; above = bullish bias, below = bearish

#### RSI Divergence (Powerful Signal)
- **Bullish Divergence** — Price makes lower lows, RSI makes higher lows → potential reversal up
- **Bearish Divergence** — Price makes higher highs, RSI makes lower highs → potential reversal down

### MACD — Moving Average Convergence Divergence

MACD consists of:
1. **MACD Line** — 12 EMA minus 26 EMA
2. **Signal Line** — 9 EMA of MACD Line
3. **Histogram** — Difference between MACD and Signal Line

**Standard Settings:** 12, 26, 9

#### MACD Signals

| Signal | What Happens | Meaning |
|--------|-------------|---------|
| Bullish Crossover | MACD crosses above Signal | Buy signal |
| Bearish Crossover | MACD crosses below Signal | Sell signal |
| Zero Line Cross | MACD crosses above 0 | Bullish momentum |
| Divergence | Price ≠ MACD direction | Potential reversal |

### Combining RSI + MACD

For higher-probability setups, use both:
- RSI oversold + MACD bullish crossover = Strong buy signal
- RSI overbought + MACD bearish crossover = Strong sell signal`,
      },
    ],
  },
  {
    id: "risk-management",
    title: "Risk Management",
    description: "The most important skill in trading — learn to protect your capital and trade for the long run.",
    level: "Beginner",
    duration: "2h 00m",
    icon: "Shield",
    color: "from-green-500 to-emerald-500",
    lessons: [
      {
        id: "why-risk-management",
        title: "Why Risk Management Comes First",
        duration: "20 min",
        keyPoints: [
          "Most traders fail because of poor risk management, not bad strategies",
          "You can be right only 40% of the time and still be profitable",
          "The goal is to survive long enough to let your edge play out",
          "Preservation of capital is the #1 priority",
        ],
        content: `## Why Risk Management Comes First

The difference between a profitable trader and a losing trader is rarely the strategy — it is almost always **risk management**.

### The Brutal Truth About Trading

Studies show that 70-80% of retail forex traders lose money. The primary reason is not a lack of good setups — it's **over-leveraging and poor risk control**.

### The Math of Recovery

Understanding drawdowns is critical:

| Loss | Recovery Needed |
|------|----------------|
| 10%  | 11%            |
| 25%  | 33%            |
| 50%  | 100%           |
| 75%  | 300%           |
| 90%  | 900%           |

A 50% loss requires a **100% gain** just to break even. This is why drawdown prevention is more important than maximizing gains.

### The 1% Rule

**Never risk more than 1-2% of your total account on a single trade.**

With this rule:
- A 10-trade losing streak = 10% drawdown (recoverable)
- Without this rule: A 10-trade losing streak could destroy your account

### Win Rate vs. Risk/Reward

You don't need to win most of the time to be profitable:

| Win Rate | Risk:Reward | Result |
|----------|-------------|--------|
| 50%      | 1:1         | Break even |
| 40%      | 1:2         | Profitable |
| 33%      | 1:3         | Profitable |

A strategy with 40% win rate and 1:2 reward/risk is more profitable than one with 60% win rate and 1:1.`,
      },
      {
        id: "stop-loss-take-profit",
        title: "Stop Loss & Take Profit",
        duration: "25 min",
        keyPoints: [
          "A stop loss automatically closes your trade at a set loss level",
          "A take profit automatically closes your trade at your target",
          "Always set your stop loss BEFORE entering a trade",
          "Never move your stop loss in the wrong direction",
        ],
        content: `## Stop Loss & Take Profit

### The Stop Loss

A **stop loss** is an automatic order that closes your trade when it reaches a predetermined loss level. It is your safety net.

**Why it's non-negotiable:**
- Markets can move against you instantly on news events
- You cannot watch charts 24 hours a day
- Emotions will make you hold losing trades too long without one

#### Where to Place Your Stop Loss

Place your stop loss at a **technically invalidating level** — not an arbitrary dollar amount.

**Long trade:** Stop goes below the nearest support level or swing low
**Short trade:** Stop goes above the nearest resistance level or swing high

Always give it a small **buffer** (5-10 pips) beyond the level to avoid being stopped by normal volatility.

### The Take Profit

A **take profit** closes your trade automatically when it reaches your target profit.

#### Risk/Reward Ratio

**Always aim for at least 1:2 risk/reward minimum:**

\`\`\`
Risk: 20 pips (stop loss distance)
Reward: 40 pips (take profit distance)
Risk/Reward = 1:2
\`\`\`

### Trailing Stop Loss

A **trailing stop** follows price upward (in a long trade), locking in profits:
- Price rises 30 pips → trailing stop moves up 30 pips
- If price reverses, the trailing stop closes the trade with profit locked

### Golden Rules
1. Never enter a trade without a stop loss
2. Never move your stop loss further away from entry (adding risk)
3. You CAN move it toward entry or to break-even to reduce risk`,
      },
      {
        id: "trading-psychology",
        title: "Trading Psychology",
        duration: "30 min",
        keyPoints: [
          "Fear and greed are the two emotions that destroy most traders",
          "FOMO (Fear of Missing Out) leads to chasing trades",
          "Revenge trading after a loss is a guaranteed way to blow an account",
          "A trading plan removes emotion from decision-making",
        ],
        content: `## Trading Psychology

Technical skill accounts for perhaps 20% of long-term trading success. The other **80% is psychology**.

### The Two Emotions That Destroy Traders

#### Fear
- Fear of losing → closes winning trades too early
- Fear of missing out (FOMO) → chases trades past ideal entry
- Fear of being wrong → holds losing trades hoping they'll come back

#### Greed
- Removes take profits hoping for bigger gains
- Over-leverages to make more money faster
- Takes revenge trades after a loss to "make it back"

### The Cognitive Biases That Hurt You

**Loss Aversion** — Losses feel twice as painful as gains feel good. This causes holding losers too long and cutting winners short.

**Confirmation Bias** — Looking for information that confirms what you already believe, ignoring evidence to the contrary.

**Gambler's Fallacy** — "I've had 5 losing trades, so the next one must win." Each trade is independent.

### How to Manage Your Psychology

1. **Follow a written trading plan** — Rules, not feelings
2. **Accept losses as a cost of doing business** — They are inevitable
3. **Size positions so losses don't hurt emotionally** — You can't think clearly when you're scared
4. **Keep a trading journal** — Review your decisions, not just outcomes
5. **Take breaks after big losses** — Revenge trading is almost always a disaster
6. **Never trade with money you can't afford to lose**

### The Mindset Shift

Stop thinking: *"I need to make money today"*
Start thinking: *"I need to execute my plan correctly today"*

Profitability follows consistent, disciplined execution over many trades — not from any single trade.`,
      },
    ],
  },
  {
    id: "trading-strategies",
    title: "Trading Strategies",
    description: "Learn popular and proven forex trading strategies used by professional traders.",
    level: "Advanced",
    duration: "3h 45m",
    icon: "Crosshair",
    color: "from-orange-500 to-red-500",
    lessons: [
      {
        id: "trend-following",
        title: "Trend Following Strategies",
        duration: "35 min",
        keyPoints: [
          '"The trend is your friend" — trade in the direction of the dominant trend',
          "Use higher timeframes to identify the trend, lower timeframes to enter",
          "Moving average crossovers and pullbacks are classic trend entries",
          "Trend following excels in momentum markets, struggles in ranging markets",
        ],
        content: `## Trend Following Strategies

"The trend is your friend" is the most famous saying in trading — and for good reason. Trading with the trend puts probability on your side.

### Identifying the Trend

**Use the Daily or 4H chart to identify the primary trend:**

- **Uptrend** — Higher Highs (HH) and Higher Lows (HL)
- **Downtrend** — Lower Highs (LH) and Lower Lows (LL)
- **Ranging** — No clear direction (avoid trend strategies)

### Strategy 1: MA Pullback

**Setup:**
1. Price is above the 50 EMA on the 4H chart (uptrend confirmed)
2. Wait for price to pull back to the 20 EMA or 50 EMA
3. Look for a bullish candlestick pattern at the EMA (hammer, engulfing)
4. Enter long with stop below the swing low
5. Target the previous high or 1:2 R:R

**Reverse for downtrends.**

### Strategy 2: Breakout Trading

**Setup:**
1. Identify a consolidation range or key resistance
2. Wait for a strong candle close ABOVE resistance
3. Enter on the retest of the broken level (if it becomes support)
4. Stop below the new support
5. Target the next resistance level

### Multi-Timeframe Analysis

Always align your trade with higher timeframe trend:
- **Daily chart:** Identify major trend direction
- **4H chart:** Find trade setup
- **1H chart:** Fine-tune entry and manage trade

This "top-down" approach significantly improves win rate.`,
      },
      {
        id: "price-action",
        title: "Price Action Trading",
        duration: "40 min",
        keyPoints: [
          "Price action trading uses raw price data without indicators",
          "Focus on key levels, candlestick patterns, and market structure",
          "Pin bars and engulfing candles at key levels are high-probability signals",
          "Simplicity is the advantage — the chart is uncluttered",
        ],
        content: `## Price Action Trading

Price action trading strips away all indicators and focuses purely on what price is doing. Many professional traders swear by it.

### Core Concepts

**Market Structure** is the most important concept:
- Uptrend: Price creates HH and HL
- Downtrend: Price creates LH and LL
- When structure breaks (e.g., price makes a LL in an uptrend), a reversal may be beginning

### Key Price Action Patterns

#### Pin Bar (Pinocchio Bar)
A candle with a small body and a long wick, showing price rejection:
- **Bullish Pin Bar** — Long lower wick, rejected lower prices → buy signal
- **Bearish Pin Bar** — Long upper wick, rejected higher prices → sell signal

Best when formed **at key support/resistance levels**.

#### Inside Bar
A candle whose high and low are completely within the previous candle (the "mother bar").

It represents consolidation and often precedes a breakout:
- Break above mother bar high = bullish signal
- Break below mother bar low = bearish signal

#### Engulfing Patterns
- **Bullish Engulfing** — Green candle engulfs prior red candle body at support
- **Bearish Engulfing** — Red candle engulfs prior green candle body at resistance

### The Price Action Entry Model

1. Identify the **higher timeframe trend** (Daily/4H)
2. Find a **key level** in the trend direction (support in uptrend)
3. Wait for a **price action signal** at that level
4. Enter with a tight stop and favorable R:R

No indicators needed — just structure, levels, and candles.`,
      },
      {
        id: "scalping-basics",
        title: "Scalping & Day Trading Basics",
        duration: "30 min",
        keyPoints: [
          "Scalping involves making many small trades targeting 5-20 pips",
          "Day trading means all positions are closed before the trading day ends",
          "Both require focus, fast execution, and tight spreads",
          "Best practiced during high-liquidity London and New York sessions",
        ],
        content: `## Scalping & Day Trading Basics

### What is Scalping?

Scalping is a high-frequency trading style where traders open and close many positions throughout the day, targeting small profits (5-20 pips per trade).

**Pros:**
- Many opportunities daily
- Short exposure time per trade
- Can profit in all market conditions

**Cons:**
- Requires intense focus and discipline
- Spreads eat more into profits
- Stressful and mentally demanding
- Commission costs add up

### What is Day Trading?

Day traders hold positions for minutes to hours, but **always close all trades before the daily market close**. No overnight exposure.

Typical targets: 20-100 pips

### Best Conditions for Short-Term Trading

**Trade during the London/NY overlap (1pm–5pm UTC):**
- Highest liquidity
- Tightest spreads
- Biggest intraday moves

**Avoid:** News releases (unless you specialize in news trading), low-liquidity periods (Asia session for major pairs)

### Simple 5-Minute Scalping Setup

1. EUR/USD or GBP/USD during London session
2. Wait for price to approach a 15-minute support/resistance level
3. Look for a pin bar or engulfing on the 5-minute chart
4. Enter with 10 pip stop, 15-20 pip target (1:1.5+ R:R)
5. Close the trade — don't let it turn into a longer-term position

### The Most Important Scalping Tip

Use a broker with **raw spreads + commission** rather than wide spreads. On EUR/USD, spread of 0.1-0.3 pips is possible with ECN brokers vs 1.5-2 pips on market-maker brokers.`,
      },
    ],
  },
  {
    id: "candlestick-patterns",
    title: "Candlestick Patterns",
    description: "Master the most powerful single and multi-candle patterns: Engulfing, Pin Bar, Doji, Morning Star, and Evening Star.",
    level: "Intermediate",
    duration: "3h 00m",
    icon: "CandlestickChart",
    color: "from-yellow-500 to-orange-500",
    lessons: [
      {
        id: "intro-to-patterns",
        title: "Why Candlestick Patterns Work",
        duration: "20 min",
        keyPoints: [
          "Candlestick patterns are visual representations of buyer vs seller battles",
          "A pattern only has meaning in context — location matters as much as the shape",
          "Single-candle patterns signal in one bar; multi-candle patterns need 2–3 bars to confirm",
          "Always trade patterns at key levels, not in the middle of nowhere",
        ],
        content: `## Why Candlestick Patterns Work

Candlestick patterns are not magic — they are **visual records of the battle between buyers and sellers** during a specific time period. Understanding *why* a pattern forms is more important than memorising its shape.

### The Psychology Behind Patterns

Every candle tells a story:

- A candle with a **long upper wick** means buyers pushed price up, but sellers overwhelmed them and drove it back down — sellers won
- A candle with a **long lower wick** means sellers pushed price down, but buyers stepped in hard and drove it back up — buyers won
- A candle with a **large body and no wicks** means one side completely dominated with no contest

When these battles happen at **significant price levels** (support, resistance, trend lines), they carry far more weight than if they occur in the middle of a trend.

### Single vs Multi-Candle Patterns

| Type | Bars Needed | Examples |
|------|-------------|---------|
| Single | 1 | Pin Bar, Doji, Marubozu |
| Double | 2 | Engulfing, Tweezer Top/Bottom |
| Triple | 3 | Morning Star, Evening Star, Three White Soldiers |

### The Three Rules of Pattern Trading

**Rule 1 — Location:** Only trade patterns at key support, resistance, trend lines, or moving averages. A pin bar in empty space means nothing.

**Rule 2 — Direction:** Trade patterns in the direction of the higher timeframe trend unless you are specifically looking for reversals at major levels.

**Rule 3 — Confirmation:** For higher probability, wait for the next candle to confirm before entering. A bullish pin bar is stronger if the next candle opens above the pin bar's high.

### Timeframe Recommendations

Patterns on higher timeframes carry more weight:
- **Daily chart patterns** = most reliable, used by institutional traders
- **4H chart patterns** = strong, suitable for swing traders
- **1H chart patterns** = moderate, good for intraday traders
- **15min and below** = more noise, use only with confirmation`,
      },
      {
        id: "doji-patterns",
        title: "Doji Patterns — Reading Market Indecision",
        duration: "25 min",
        keyPoints: [
          "A Doji forms when open and close prices are nearly equal — neither buyers nor sellers won",
          "The Gravestone Doji has a long upper wick — bearish signal at resistance",
          "The Dragonfly Doji has a long lower wick — bullish signal at support",
          "Dojis are most powerful after a strong trend move, signalling potential exhaustion",
        ],
        content: `## Doji Patterns — Reading Market Indecision

A **Doji** is formed when the opening and closing prices of a candle are virtually the same, resulting in a very small or non-existent body. It is a signal of **market indecision** — neither buyers nor sellers could gain the upper hand.

### Standard Doji

\`\`\`
    │
   ─┼─   ← Very small or no body
    │
\`\`\`

- Open ≈ Close
- Has both upper and lower wicks
- Signals **indecision** — a potential turning point, especially after a trend

A single standard Doji in the middle of ranging price action means little. But a Doji **after a strong 5-candle uptrend** at resistance is a powerful warning sign.

### Gravestone Doji (Bearish)

\`\`\`
    │
    │   ← Long upper wick (sellers rejected highs)
   ─┘   ← Open and Close at or near the low
\`\`\`

- Open, Close, and Low are all at or near the same level
- Long upper wick shows buyers tried to push up but were completely rejected
- **Bearish signal** — most powerful at **resistance levels** or after an uptrend

**Trading setup:**
- Enter short on break below the Gravestone Doji's low
- Stop above the wick high
- Target next support level

### Dragonfly Doji (Bullish)

\`\`\`
   ┌─   ← Open and Close at or near the high
    │
    │   ← Long lower wick (buyers rejected lows)
\`\`\`

- Open, Close, and High are all at or near the same level
- Long lower wick shows sellers pushed price down but buyers reclaimed all the ground
- **Bullish signal** — most powerful at **support levels** or after a downtrend

### Long-Legged Doji

- Very long upper AND lower wicks with open ≈ close
- Extreme indecision — the market moved dramatically in both directions and returned to start
- Often precedes a significant move in either direction

### Spinning Top

- Small body (not as tiny as a Doji) with upper and lower wicks
- Similar meaning to Doji but slightly less indecisive
- Treat the same as a Doji in context

### Key Doji Rules

1. Dojis are **warning signals**, not automatic entry signals
2. Wait for the **next candle** to confirm direction
3. The **longer the wick**, the stronger the rejection
4. Always consider the **higher timeframe trend** before trading`,
      },
      {
        id: "pin-bar",
        title: "Pin Bar — The Rejection Candle",
        duration: "25 min",
        keyPoints: [
          "A Pin Bar has a small body and a long wick — showing sharp price rejection",
          "Bullish Pin Bar: long lower wick, close near the top — buyers strongly rejected lows",
          "Bearish Pin Bar: long upper wick, close near the bottom — sellers strongly rejected highs",
          "The wick should be at least 2/3 of the total candle length for a valid pin bar",
        ],
        content: `## Pin Bar — The Rejection Candle

The **Pin Bar** (short for Pinocchio Bar) is one of the most reliable and widely-traded candlestick patterns. It represents a sharp and decisive **rejection of a price level**.

### What Makes a Valid Pin Bar?

\`\`\`
Bullish Pin Bar:          Bearish Pin Bar:
                              │  ← Long upper wick (rejection of highs)
   ┌─┐  ← Small body         ┌─┐  ← Small body
   └─┘                        └─┘
    │   ← Long lower wick
\`\`\`

**Three criteria for a valid pin bar:**
1. **Long wick** — the wick must be at least **2×–3× the length of the body**
2. **Small body** — close to one end of the candle
3. **Context** — at a key level (support, resistance, moving average, trend line)

### Bullish Pin Bar

- Long **lower** wick
- Small body near the **top** of the candle
- Close is in the **upper half** of the candle range
- **Meaning:** Sellers pushed price down hard, but buyers completely overwhelmed them and drove price back up
- **Signal:** Potential move **upward** — buyers are in control

**Best locations to trade:**
- At support levels
- At the 50 EMA or 200 SMA in an uptrend
- At Fibonacci retracement levels (38.2%, 61.8%)
- After a pullback in an existing uptrend

### Bearish Pin Bar

- Long **upper** wick
- Small body near the **bottom** of the candle
- Close is in the **lower half** of the candle range
- **Meaning:** Buyers pushed price up hard, but sellers overwhelmed them and drove price back down
- **Signal:** Potential move **downward** — sellers are in control

### Entry Methods

**Conservative (higher probability):**
Wait for the next candle to close above the pin bar's high (bullish) or below the pin bar's low (bearish), then enter.

**Aggressive (faster entry):**
Enter at the open of the next candle after the pin bar closes. Less confirmation but better risk/reward.

### Stop Placement

- **Bullish pin bar:** Stop goes below the wick low (plus a 5–10 pip buffer)
- **Bearish pin bar:** Stop goes above the wick high (plus a 5–10 pip buffer)

### Minimum Reward

Always target at least **1.5× your risk** (1.5:1 R:R). Pin bars with longer wicks allow for tighter stops = better R:R.`,
      },
      {
        id: "engulfing-patterns",
        title: "Engulfing Patterns",
        duration: "30 min",
        keyPoints: [
          "A Bullish Engulfing candle's body completely covers the previous bearish candle's body",
          "A Bearish Engulfing candle's body completely covers the previous bullish candle's body",
          "The engulfing candle should be significantly larger — a bare-minimum engulf is weak",
          "Most powerful at key support/resistance after a swing move in the opposite direction",
        ],
        content: `## Engulfing Patterns

The Engulfing pattern is a **two-candle reversal signal** that shows a decisive shift in momentum. One side completely overwhelms the other in a single candle.

### Bullish Engulfing

**Structure:**

\`\`\`
Day 1 (Bearish):    Day 2 (Bullish):
  ┌─┐                  ┌───┐
  │ │   →              │   │  ← Larger body
  └─┘                  └───┘
\`\`\`

- Day 1: A **bearish (red)** candle
- Day 2: A **bullish (green)** candle whose body completely engulfs Day 1's body
- The green candle closes **above** the high of the red candle's body
- **Signal:** Buyers have taken over — potential reversal upward

**Ideal conditions:**
- Appears at a **support level** or at the end of a downtrend
- Day 2 candle is **significantly larger** than Day 1 (at least 1.5× the body size)
- Higher volume on Day 2 adds confirmation

### Bearish Engulfing

**Structure:**

\`\`\`
Day 1 (Bullish):    Day 2 (Bearish):
  ┌─┐                  ┌───┐
  │ │   →              │   │  ← Larger body
  └─┘                  └───┘
\`\`\`

- Day 1: A **bullish (green)** candle
- Day 2: A **bearish (red)** candle whose body completely engulfs Day 1's body
- The red candle closes **below** the low of the green candle's body
- **Signal:** Sellers have taken over — potential reversal downward

**Ideal conditions:**
- Appears at a **resistance level** or at the end of an uptrend
- Day 2 candle is significantly larger than Day 1
- Appears after multiple consecutive bullish candles (trend exhaustion)

### What Makes a Strong Engulfing Pattern?

| Factor | Weak | Strong |
|--------|------|--------|
| Size difference | Barely engulfs | 2× or larger |
| Location | Middle of range | At key S/R level |
| Trend context | Random | After a clear swing move |
| Wicks on Day 2 | Long opposing wick | Small wick or none |

### Trading the Engulfing Pattern

**Entry:** Enter at the **open of the next candle** after the engulfing candle closes (or on a retest of the engulfing candle's midpoint)

**Stop:** Below the low of the engulfing pattern (bullish) or above the high (bearish)

**Target:** Previous swing high/low or next key level, minimum **1:2 R:R**

### Common Mistakes

- Trading engulfing patterns in the **middle of a range** with no clear level
- Entering too early — wait for the **engulfing candle to fully close**
- Ignoring the **size ratio** — a barely-engulfing candle is not reliable`,
      },
      {
        id: "morning-star",
        title: "Morning Star & Evening Star",
        duration: "30 min",
        keyPoints: [
          "Morning Star is a 3-candle bullish reversal: big bearish candle → small indecision candle → big bullish candle",
          "Evening Star is a 3-candle bearish reversal: big bullish candle → small indecision candle → big bearish candle",
          "The middle candle (star) gaps or has a small body — showing indecision at the turning point",
          "The third candle must close at least 50% into the first candle's body for confirmation",
        ],
        content: `## Morning Star & Evening Star

These are the most powerful **three-candle reversal patterns** in forex trading, showing a complete shift in market sentiment over three sessions.

### Morning Star (Bullish Reversal)

**Structure:**

\`\`\`
Candle 1         Candle 2       Candle 3
(Bearish)        (Star)         (Bullish)
  ┌─┐
  │ │            ┌─┐               ┌───┐
  │ │            └─┘               │   │
  └─┘                              └───┘
  Big red      Small body        Big green
              (gap ideally)
\`\`\`

**Three-candle structure:**
1. **Candle 1** — A large **bearish** candle continuing the downtrend
2. **Candle 2 (Star)** — A small-bodied candle (Doji or spinning top) showing indecision. Ideally gaps below Candle 1's close
3. **Candle 3** — A large **bullish** candle that closes at least **50% into Candle 1's body**

**Meaning:** Sellers pushed price down hard (C1), but momentum stopped — neither side won (C2). Then buyers overwhelmed sellers and drove price back up strongly (C3). Dawn is breaking — the "morning star."

**Confirmation rule:** The third candle must recover **at least half** of the first candle's body. The deeper into Candle 1 it closes, the stronger the signal.

**Ideal context:**
- Appears after a downtrend or at a major support level
- Candle 3 closes above a key moving average

### Evening Star (Bearish Reversal)

**Structure:**

\`\`\`
Candle 1         Candle 2       Candle 3
(Bullish)        (Star)         (Bearish)

  ┌───┐          ┌─┐              ┌─┐
  │   │          └─┘              │ │
  └───┘                           │ │
  Big green    Small body        Big red
              (gap ideally)
\`\`\`

**Three-candle structure:**
1. **Candle 1** — A large **bullish** candle continuing the uptrend
2. **Candle 2 (Star)** — A small-bodied candle showing indecision. Ideally gaps above Candle 1's close
3. **Candle 3** — A large **bearish** candle that closes at least **50% into Candle 1's body**

**Meaning:** Buyers pushed price up strongly (C1), but momentum faltered (C2). Sellers took control and drove price back down sharply (C3). Night falls — the "evening star."

**Ideal context:**
- Appears after an uptrend or at a major resistance level
- RSI is overbought when the star forms

### Trading Morning/Evening Stars

| | Morning Star | Evening Star |
|--|--|--|
| Entry | Break above Candle 3 high | Break below Candle 3 low |
| Stop | Below the Star (C2) low | Above the Star (C2) high |
| Target | Previous swing high | Previous swing low |
| Minimum R:R | 1:2 | 1:2 |

### Key Validation Checklist

- [ ] Candle 1 is a full-bodied candle (not a doji)
- [ ] Candle 2 has a noticeably smaller body than Candle 1
- [ ] Candle 3 closes at least halfway into Candle 1's body
- [ ] Pattern appears at a **key technical level**
- [ ] RSI confirms (overbought for Evening Star, oversold for Morning Star)`,
      },
      {
        id: "patterns-in-context",
        title: "Combining Patterns with Market Context",
        duration: "30 min",
        keyPoints: [
          "A pattern alone is not a trade — the location and trend context make the difference",
          "Patterns at key S/R on the Daily or 4H chart have 3–5× higher reliability",
          "Confluence: pattern + key level + indicator signal = highest probability setup",
          "Always define your stop and minimum 1:2 R:R before entering any pattern trade",
        ],
        content: `## Combining Patterns with Market Context

The single biggest mistake new traders make is trading **patterns in isolation**. A Morning Star pattern in the middle of a ranging market is meaningless. That same pattern at a major daily support level after a 200-pip decline is a high-probability setup.

### The Confluence Framework

**Confluence** means multiple technical factors aligning at the same price level. The more confluence, the higher the probability.

**High-confluence setup example:**
- Daily chart: Price pulls back to major support (previous resistance)
- 4H chart: Bullish Engulfing forms at that level
- RSI: Oversold (below 30) and turning up
- 50 EMA: Nearby and acting as additional support

This is a **4-factor confluence** trade — far more reliable than a lone pattern.

### Pattern Strength by Context

| Context | Pattern Reliability |
|---------|-------------------|
| At major Daily S/R | Very High |
| At 4H S/R | High |
| At moving average in trend | Moderate-High |
| At Fibonacci level (61.8%) | Moderate |
| In middle of price range | Low |
| Against the trend | Very Low |

### The Multi-Timeframe Approach

**Step 1 — Daily chart:** Identify the major trend and key S/R levels
**Step 2 — 4H chart:** Find a pattern forming near those levels
**Step 3 — 1H chart:** Fine-tune entry (optional for tighter stop)

Never trade a 15-minute pattern without first checking the Daily trend. Patterns against the Daily trend have a very low success rate.

### Which Pattern for Which Situation?

| Situation | Best Pattern |
|-----------|-------------|
| End of downtrend, support level | Morning Star or Bullish Engulfing |
| End of uptrend, resistance level | Evening Star or Bearish Engulfing |
| Indecision after a move | Doji (wait for next candle) |
| Sharp rejection of a level | Pin Bar |

### Building a Complete Trade Plan

Before entering any pattern trade, have answers to:

1. **What is the Daily chart trend?** (Is this trade with or against it?)
2. **Is the pattern at a key level?** (Support, resistance, MA, Fibonacci?)
3. **What is my entry?** (Candle close? Break of high/low? Next open?)
4. **Where is my stop?** (Beyond the pattern's wick or body?)
5. **What is my target?** (At least 1:2 R:R — where is the next S/R?)
6. **How much am I risking?** (1% of account maximum)

A trade that doesn't pass all six questions should not be taken.`,
      },
    ],
  },
  {
    id: "advanced-strategies",
    title: "Advanced Trading Strategies",
    description: "Master institutional-level strategies: Smart Money Concepts, ICT Silver Bullet, Supply & Demand, FVG, VWAP, Asian Range Breakout, and more.",
    level: "Advanced",
    duration: "4h 30m",
    icon: "Zap",
    color: "from-violet-500 to-purple-600",
    lessons: [
      {
        id: "smc-intro",
        title: "Smart Money Concepts (SMC) — Introduction",
        duration: "35 min",
        keyPoints: [
          "SMC studies institutional traders (banks, hedge funds) — they move the market, not retail",
          "Market Structure: Uptrend = HH + HL; Downtrend = LH + LL",
          "Break of Structure (BOS) confirms trend continuation in the same direction",
          "Change of Character (CHoCH) signals a possible trend reversal — the first warning sign",
          "XAUUSD (Gold) shows the clearest SMC setups due to institutional participation",
        ],
        content: `## Smart Money Concepts (SMC) — Introduction

Smart Money Concepts is an institutional trading methodology that tracks how **banks, hedge funds, and central banks** — the entities with enough volume to actually move markets — place and execute their orders.

Retail traders lose money largely because they trade *against* institutional order flow without realising it. SMC teaches you to read the footprints these institutions leave and trade **alongside them**, not against them.

### Why Institutions Are Different

| Factor | Retail Trader | Institution |
|--------|--------------|-------------|
| Capital | $1,000–$100,000 | $100M–$100B |
| Order size | 0.01–5 lots | 500–50,000 lots |
| Can fill instantly? | Yes | No — must accumulate over time |
| Moves the market? | No | Yes |

Because institutions cannot fill billion-dollar orders at a single price, they must **engineer liquidity** — create conditions where enough retail traders take the opposite side so the institution can fill their position.

### Market Structure

The foundation of SMC is reading market structure — the pattern of swing highs and lows:

**Uptrend (Bullish Structure):**
Higher High (HH) → Higher Low (HL) → Higher High (HH) → Higher Low (HL)

**Downtrend (Bearish Structure):**
Lower High (LH) → Lower Low (LL) → Lower High (LH) → Lower Low (LL)

### Break of Structure (BOS)

A **BOS** occurs when price breaks and closes beyond the most recent swing high (in an uptrend) or swing low (in a downtrend).

- **Bullish BOS:** Price breaks above the last HH → uptrend continues
- **Bearish BOS:** Price breaks below the last LL → downtrend continues

A BOS confirms the current trend is still intact and gives you a bias for the direction to trade.

### Change of Character (CHoCH)

A **CHoCH** (pronounced "choch") is the first sign that a trend is potentially reversing:

- **In an uptrend:** Price breaks below the most recent HL (higher low) — this is the first lower low
- **In a downtrend:** Price breaks above the most recent LH (lower high) — this is the first higher high

CHoCH does NOT confirm reversal — it simply warns you. Look for additional confirmation (Order Block, FVG) before entering against the prior trend.

### Buy Example on XAUUSD

1. Gold is in an uptrend: HH → HL → HH forming
2. Price pulls back — creating a potential HL
3. Price enters a **bullish Order Block** (the last bearish candle before a significant bullish move)
4. A bullish confirmation candle forms inside the OB
5. Enter long — target the next HH area
6. Stop below the OB low

The Daily and 4H charts on XAUUSD show the cleanest SMC setups because Gold is heavily traded by central banks and large funds.`,
      },
      {
        id: "order-blocks",
        title: "Order Blocks & Fair Value Gaps (OB + FVG)",
        duration: "35 min",
        keyPoints: [
          "An Order Block is the last opposing candle before a strong impulsive move — where institutions entered",
          "Bullish OB: last bearish candle before a strong bullish move upward",
          "Bearish OB: last bullish candle before a strong bearish move downward",
          "A Fair Value Gap (FVG) is a 3-candle price imbalance — the middle candle's range is not overlapped",
          "Price frequently retraces into FVGs to 'fill' them before continuing in trend direction",
        ],
        content: `## Order Blocks & Fair Value Gaps (OB + FVG)

These are the two most important entry tools in the SMC framework. Together they give you precise, high-probability entry points aligned with institutional activity.

### Order Blocks (OB)

An **Order Block** is the last opposing candle (or cluster of candles) before a significant impulsive move. It represents the price level where institutions placed their bulk orders.

**Why does price return to Order Blocks?**
Because institutions filled only *part* of their order at that level. When price returns, they continue filling the rest — creating a self-fulfilling support or resistance.

#### Identifying a Bullish Order Block

1. Find a significant **bullish impulsive move** (3+ strong green candles)
2. Look at the candle immediately **before** that move
3. If it is bearish (red), that entire candle is the **Bullish OB**
4. The OB zone is defined by the **open and close** of that bearish candle (or the high/low for a wider version)

**Valid Bullish OB requires:**
- The move away from the OB must break structure (BOS or CHoCH)
- The OB should be at a key area (near a swing low, discount zone)
- Price should NOT have returned to the OB yet (fresh OB = stronger)

#### Identifying a Bearish Order Block

1. Find a significant **bearish impulsive move** (3+ strong red candles)
2. The last **bullish candle** before that move is the **Bearish OB**
3. When price returns to the OB, look for bearish rejection

### Fair Value Gaps (FVG)

An **FVG** is a price imbalance created when institutions move price so aggressively that there are no overlapping wicks between three consecutive candles.

\`\`\`
Bullish FVG structure:
Candle 1:  ───┐
               │ ← Candle 1 high
               │
        ╔══════╗  ← FVG ZONE (gap between C1 high and C3 low)
        ║ GAP  ║
        ╚══════╝
               │ ← Candle 3 low
Candle 3:  ───┘
\`\`\`

- **Bullish FVG:** Candle 3's low is higher than Candle 1's high — gap between them
- **Bearish FVG:** Candle 3's high is lower than Candle 1's low — gap between them

#### Why FVGs Fill

Price left a zone without trading at those levels — no orders were executed there. When price returns, resting orders at those levels attract execution. Markets seek **efficiency** — FVGs represent inefficiency that often gets corrected.

### Combining OB + FVG

The highest-probability setup in SMC:

1. Identify the trend direction (BOS confirms)
2. Find a **bullish OB** in a pullback area
3. Look for an **FVG** either inside or just above the OB
4. When price retraces into the OB/FVG zone, watch for a bullish entry signal
5. Enter with stop below the OB low, target the next swing high

**Rule of thumb:** OB gives the zone, FVG gives the precision entry within the zone.`,
      },
      {
        id: "ict-silver-bullet",
        title: "ICT Silver Bullet Strategy",
        duration: "30 min",
        keyPoints: [
          "Developed by Michael Huddleston (ICT) — one of the most respected trading educators",
          "Trades two specific windows: London 03:00–04:00 AM EST, New York 10:00–11:00 AM EST",
          "Step 1: Mark the session high and low before the Silver Bullet window opens",
          "Step 2: Wait for a liquidity sweep of the session high or low",
          "Step 3: Wait for a Market Structure Shift (MSS) on a lower timeframe",
          "Step 4: Enter on a Fair Value Gap retracement — target 1:2 or 1:3 R:R",
        ],
        content: `## ICT Silver Bullet Strategy

The **ICT Silver Bullet** was developed by Michael Huddleston, known online as "Inner Circle Trader" (ICT). It is one of the most specific and reproducible institutional strategies, targeting two precise 1-hour windows each trading day.

### Why These Time Windows?

Institutional algorithms execute orders at specific times. The Silver Bullet windows align with:
- **London Silver Bullet (03:00–04:00 AM EST / 08:00–09:00 UTC):** The opening of the London killzone — high institutional activity
- **New York Silver Bullet (10:00–11:00 AM EST / 15:00–16:00 UTC):** The New York open killzone — highest volatility of the US session

### Step-by-Step Rules

**Step 1 — Mark the session high and low**
Before the Silver Bullet window opens, mark the high and low of the current session (Asian session highs/lows for London Silver Bullet; pre-market highs/lows for NY Silver Bullet).

**Step 2 — Wait for a Liquidity Sweep**
Inside the 1-hour window, watch for price to **sweep** above the session high (taking buy-stops) or below the session low (taking sell-stops). This is institutions triggering retail stop orders to fill their own orders in the opposite direction.

**Step 3 — Wait for Market Structure Shift (MSS)**
After the sweep, drop to a lower timeframe (1-min or 5-min). Look for a **Market Structure Shift** — the first sign that price is reversing direction. This confirms the sweep was institutional and not a genuine breakout.

**Step 4 — Enter on Fair Value Gap**
After the MSS, price will often create an FVG as it aggressively moves in the new direction. Wait for price to **retrace into the FVG** and enter there.

### Entry Details

| | Bullish Silver Bullet | Bearish Silver Bullet |
|--|--|--|
| Sweep | Below session low | Above session high |
| MSS | Price breaks a recent lower high | Price breaks a recent higher low |
| Entry | Into bullish FVG on retracement | Into bearish FVG on retracement |
| Stop | Below the swing low (liquidity sweep low) | Above the swing high (liquidity sweep high) |
| Target 1 | 1:2 R:R | 1:2 R:R |
| Target 2 | 1:3 R:R | 1:3 R:R |

### Why It's Popular with Prop Firm Traders

Prop firms (FTMO, MyForexFunds, etc.) require disciplined, rules-based trading with strict drawdown limits. The Silver Bullet is:
- **Time-limited** — you only trade in specific 1-hour windows, preventing overtrading
- **Clear rules** — sweep → MSS → FVG retracement, no ambiguity
- **Defined risk** — stop is always the sweep low/high
- **High R:R** — targeting 1:2 minimum means you can win with 35-40% accuracy

### Best Instruments
XAUUSD (Gold), EUR/USD, GBP/USD, NAS100, US30 — all show clean Silver Bullet setups during these windows.`,
      },
      {
        id: "liquidity-grab",
        title: "Liquidity Grab + Market Structure Shift",
        duration: "30 min",
        keyPoints: [
          "Liquidity pools form at obvious swing highs and lows where retail stop orders cluster",
          "Banks 'grab' this liquidity by temporarily spiking price above/below these levels",
          "After the grab, price aggressively reverses — this reversal is the opportunity",
          "A Market Structure Shift (MSS) on a lower timeframe confirms the reversal is real",
          "The retracement entry offers the best R:R — stop just beyond the grab, target the structural high/low",
        ],
        content: `## Liquidity Grab + Market Structure Shift

This is one of the **highest-probability setups** in institutional trading. It exploits a fundamental truth: banks and hedge funds need large amounts of liquidity to fill their enormous orders — and retail traders provide it by placing stop losses at obvious levels.

### Understanding Liquidity

**Liquidity** in trading means available orders on the other side of your trade. To buy a billion dollars worth of XAUUSD, an institution needs a billion dollars worth of sell orders to match against.

Where do retail traders place their sell orders (stop losses)? **Below obvious swing lows.**
Where do retail traders place their buy orders (stop losses)? **Above obvious swing highs.**

These clusters of stop orders are called **liquidity pools** and they are targets for institutions.

### Types of Liquidity

- **Sell-side liquidity (SSL):** Below swing lows, below equal lows, below support. Institutions buy here (triggering retail sell stops provides the liquidity for their buy orders)
- **Buy-side liquidity (BSL):** Above swing highs, above equal highs, above resistance. Institutions sell here (triggering retail buy stops provides liquidity for their sell orders)

### The Liquidity Grab (Stop Hunt)

\`\`\`
Buy Setup (Grab of sell-side liquidity):

Previous swing low:  ─────────────────────
                     ↓ Price sweeps below
Stop hunt low:       ─── ✗ (retail stops triggered)
                     ↑ Price reverses AGGRESSIVELY upward
Market Structure Shift on lower TF
Enter long on retracement
\`\`\`

**The anatomy:**
1. Price approaches a **significant swing low** (visible on the chart — "obvious" is key)
2. Price briefly spikes **below** the low, triggering all stop orders clustered there
3. The spike provides institutional buy orders their fill
4. Price **aggressively reverses upward** — a bullish displacement
5. On a lower timeframe (5-min or 1-min), a **Market Structure Shift** forms

### Market Structure Shift (MSS) Confirmation

After the liquidity grab, drop to a 5-min or 1-min chart:
1. After the aggressive move up, price will pull back
2. Watch for a **swing high** to form on the lower timeframe
3. When price breaks **above** that swing high → **bullish MSS confirmed**
4. Now enter long on the first FVG or the 50% retracement of the displacement

### Entry, Stop, Target

**Buy (after grab of sell-side liquidity):**
- Entry: FVG or 50% of the bullish displacement candle
- Stop: Below the liquidity grab low (2–5 pips buffer)
- Target 1: Previous swing high (BSL)
- Target 2: Next significant BSL above

**Sell (after grab of buy-side liquidity):** Reverse the above.

### Key Insight

Banks often move price into a liquidity pool, grab the stops, reverse, and then run to the liquidity pool on the opposite side. Understanding this allows you to:
1. Not get stopped out on the sweep
2. Enter after the sweep for the real move`,
      },
      {
        id: "supply-demand",
        title: "Supply and Demand Zones",
        duration: "30 min",
        keyPoints: [
          "Supply and Demand zones are superior to traditional S/R — they show WHERE the big orders were placed",
          "Demand Zone: the area where a strong bullish move originated — institutions bought here",
          "Supply Zone: the area where a strong bearish move originated — institutions sold here",
          "Fresh (untested) zones are far stronger than zones that have already been revisited",
          "Use higher timeframe zones (Daily, 4H) as the primary filter for entries on 1H or 15-min",
        ],
        content: `## Supply and Demand Zones

Supply and Demand analysis is the institutional alternative to traditional support and resistance. While S/R marks where price *bounced* in the past, S&D marks where institutions *placed their large orders* — and those orders don't disappear after the first test.

### Why S&D is Better Than Traditional S/R

| Traditional S/R | Supply & Demand |
|----------------|-----------------|
| Marks where price bounced | Marks where institutions placed orders |
| Lines on a chart | Zones (boxes) with a body |
| Any timeframe bounce | Requires impulsive departure |
| Gets weaker over time | Stays strong until tested |

### How a Demand Zone Forms

1. Price is moving sideways or mildly up
2. Suddenly, a **strong impulsive bullish move** begins (3+ strong green candles with little pullback)
3. The **consolidation area just before** that impulsive move is the **Demand Zone**
4. Institutions left unfilled buy orders there — when price returns, they fill more

**Identifying the zone:**
- Mark from the **last bearish candle** before the impulsive move (OB)
- To the **first bullish candle** of the impulsive move
- This forms a rectangular box on your chart

### How a Supply Zone Forms

1. Price is moving sideways or mildly down
2. A **strong impulsive bearish move** begins
3. The consolidation area just before that drop is the **Supply Zone**
4. Mark from the last bullish candle before the drop to the first bearish candle

### Zone Strength Criteria

| Factor | Weak Zone | Strong Zone |
|--------|-----------|-------------|
| Departure | Gradual | Explosive (gap-like) |
| Time at zone | Long consolidation | Quick departure |
| Tests | Already tested twice | Fresh (never returned) |
| Timeframe | 15-min or lower | Daily or 4H |
| Distance traveled | 20 pips | 200+ pips |

### Trading the Demand Zone (Buy)

1. Identify a **fresh Daily or 4H demand zone**
2. Mark the zone boundaries on your chart
3. Wait for price to **retrace into** the zone
4. Look for **bullish confirmation** on a lower timeframe (1H or 15-min):
   - Pin Bar with long lower wick
   - Bullish Engulfing
   - Doji followed by bullish candle
5. Enter long — stop below the zone low (plus buffer)
6. Target the next supply zone or previous high

### Trading the Supply Zone (Sell)

Reverse the above — enter short when price returns to a fresh supply zone with bearish confirmation.

### Golden Rules

1. **Only trade fresh (untested) zones** — once a zone has been visited twice, it's exhausted
2. **Higher timeframe zones > lower timeframe zones** — a Daily zone beats a 15-min zone every time
3. **The sharper the departure, the stronger the zone** — a 100-pip move away creates a stronger zone than a 20-pip move
4. **Enter inside the zone, not at its edge** — this improves R:R significantly`,
      },
      {
        id: "vwap-strategy",
        title: "VWAP Strategy",
        duration: "25 min",
        keyPoints: [
          "VWAP = Volume Weighted Average Price — the average price weighted by volume, reset daily",
          "Price above VWAP = bullish bias; Price below VWAP = bearish bias",
          "VWAP acts as a dynamic intraday support/resistance level",
          "Best entry: wait for price to pull back TO VWAP, then trade in the trend direction",
          "Most effective on indices (NAS100, US30), Gold (XAUUSD), and high-volume currency pairs",
        ],
        content: `## VWAP Strategy

**VWAP (Volume Weighted Average Price)** is the average price at which all trades for a given instrument have been executed during the day, weighted by volume. It is one of the most important intraday benchmarks used by institutional traders and algorithmic systems.

### What VWAP Tells You

\`\`\`
Formula:
VWAP = Σ(Price × Volume) / Σ(Volume)
\`\`\`

In plain English: if the current price is **above VWAP**, buyers have been in control and the day is bullish. If price is **below VWAP**, sellers have dominated.

Your broker's platform or TradingView will calculate VWAP automatically. It resets at the start of each trading day.

### VWAP as Dynamic Support/Resistance

Institutional algorithms are programmed to:
- **Buy near VWAP** when the overall direction is bullish
- **Sell near VWAP** when the overall direction is bearish

This creates a self-fulfilling dynamic — VWAP acts as a **magnetic support/resistance** line throughout the trading day.

### The Four Scenarios

**Scenario 1 — Bullish pullback to VWAP (Buy):**
- The session opened bullish (price moved up in the first 30 min)
- Price has pulled back to VWAP
- Watch for a bullish rejection candle at VWAP (Pin Bar, Engulfing)
- Enter long — target the session high or +1σ VWAP band
- Stop below VWAP (or below the rejection candle low)

**Scenario 2 — Bearish pullback to VWAP (Sell):**
- The session opened bearish
- Price pulls back up to VWAP
- Watch for bearish rejection at VWAP
- Enter short — target the session low or -1σ VWAP band
- Stop above VWAP

**Scenario 3 — Price crosses above VWAP (Momentum Buy):**
- Price has been below VWAP, crosses above with a large candle
- After a minor pullback, price holds above VWAP
- Enter long — indicates intraday shift of control to buyers

**Scenario 4 — VWAP Reclaim Failure (Short):**
- Price attempts to cross above VWAP but fails and closes back below
- Strong bearish signal — institutions rejected the attempt to flip bullish
- Enter short

### VWAP Bands (1σ and 2σ)

Many platforms plot standard deviation bands around VWAP:
- **+1σ / -1σ:** 68% of price action falls within these bands. Extended moves to these bands often see mean-reversion back to VWAP
- **+2σ / -2σ:** Extreme levels — price rarely stays beyond 2σ for long

### Best Instruments and Times

| Instrument | Why VWAP Works Well |
|------------|---------------------|
| NAS100, US30 | Heavy algorithmic trading respects VWAP |
| XAUUSD | Institutional daily volumes anchor to VWAP |
| EUR/USD, GBP/USD | High liquidity, volume-driven intraday movement |
| Low-liquidity pairs | VWAP unreliable — avoid |

**Best time:** 30 minutes after the London or New York open, once the initial volatility settles and VWAP becomes a meaningful reference.`,
      },
      {
        id: "asian-range-breakout",
        title: "Asian Range Breakout",
        duration: "25 min",
        keyPoints: [
          "The Asian session (00:00–06:00 GMT) is low-volatility — price consolidates in a tight range",
          "Mark the Asian session high and low before the London open",
          "London open (07:00 GMT) often breaks out of the Asian range with momentum",
          "Trade the breakout + retest for the safest entry",
          "Works best on XAUUSD, GBP/USD, EUR/USD — pairs with strong London participation",
        ],
        content: `## Asian Range Breakout

The Asian Range Breakout strategy exploits a structural daily pattern in the forex market: the Asian session (Tokyo) is **low volatility**, price consolidates in a tight range, and then the **London session breaks out** of that range with institutional volume.

### Why the Asian Session Ranges

The Tokyo/Sydney session (00:00–06:00 GMT) is characterised by:
- Lower trading volume compared to London and New York
- Limited participation from major banks (European and US desks are closed)
- Price moves sideways, creating **equal highs and equal lows** — which are liquidity pools
- The range is typically 20–50 pips for major pairs, 100–300 pips for XAUUSD

### Step-by-Step Setup

**Step 1 — Mark the Asian Range**
At 06:00–06:30 GMT, draw a **rectangle** on your chart from the Asian session's lowest low to its highest high.

**Step 2 — Wait for London Open (07:00 GMT)**
London open brings a surge of institutional volume. The algorithms will target the liquidity resting just above the Asian high (buy-stops) or below the Asian low (sell-stops).

**Step 3 — Watch the Breakout**
- **Bullish breakout:** A strong candle closes above the Asian high
- **Bearish breakout:** A strong candle closes below the Asian low

**Step 4 — Entry Methods**

*Aggressive (breakout entry):*
- Enter immediately when a candle closes beyond the Asian range boundary
- Stop inside the Asian range (at the midpoint or opposite boundary)
- Target: 1.5× to 2× the Asian range width projected from the breakout

*Conservative (retest entry):*
- Wait for price to break out AND return to retest the broken Asian boundary
- Retest acts as new support (bullish breakout) or new resistance (bearish breakout)
- Enter at the retest with a tight stop just inside the range
- This entry has a better R:R but some breakouts don't retest

### Target Calculation

\`\`\`
Asian Range = High − Low = 200 pips (XAUUSD example)
Breakout above Asian High
Target 1 = Asian High + (200 × 1.5) = Asian High + 300 pips
Target 2 = Asian High + (200 × 2.0) = Asian High + 400 pips
\`\`\`

### Filters to Increase Probability

1. **News filter:** Avoid days with major USD news (NFP, FOMC, CPI) — unpredictable volatility distorts the pattern
2. **Range size:** Only trade when the Asian range is at least 80 pips for XAUUSD, 20 pips for EUR/USD (too tight = unreliable breakout)
3. **No range chop:** If the Asian session itself was volatile with multiple false breaks, the setup is less clean
4. **Tuesday–Thursday only:** Monday gaps and Friday thin liquidity can distort the pattern

### Best Pairs

| Pair | Why It Works |
|------|-------------|
| XAUUSD | Wide Asian range, explosive London moves |
| GBP/USD | High London participation, strong breakouts |
| EUR/USD | Tight spreads, reliable range structure |
| GBP/JPY | Volatile — large ranges, but wider stops needed |`,
      },
      {
        id: "triple-confluence",
        title: "Triple Confluence Strategy",
        duration: "25 min",
        keyPoints: [
          "Confluence means multiple technical factors agree at the same level — greatly increasing probability",
          "Three pillars: (1) Market Structure, (2) EMA 20/50, (3) RSI 50 level",
          "Buy: Uptrend + EMA20 above EMA50 + RSI above 50 + pullback to support + bullish confirmation",
          "Sell: Downtrend + EMA20 below EMA50 + RSI below 50 + pullback to resistance + bearish confirmation",
          "Add a candlestick pattern (Pin Bar or Engulfing) for maximum confidence — 4-factor confluence",
        ],
        content: `## Triple Confluence Strategy

The Triple Confluence Strategy is a systematic, rule-based approach that requires three independent technical factors to align before a trade is taken. By demanding multiple confirmations, it filters out the majority of false signals and keeps you on the right side of the market.

### The Three Pillars

**Pillar 1 — Market Structure**
Establishes the trend direction:
- Uptrend: price making Higher Highs and Higher Lows
- Downtrend: price making Lower Highs and Lower Lows
- Sideways: no clear structure → **no trade**

**Pillar 2 — EMA 20 / EMA 50 Alignment**
Confirms the trend with moving averages:
- Bullish: EMA 20 is **above** EMA 50 (faster MA above slower MA)
- Bearish: EMA 20 is **below** EMA 50
- Crossing: EMAs recently crossed → **wait for confirmation, don't enter yet**

**Pillar 3 — RSI 50 Level**
Filters momentum direction:
- RSI above 50 → bullish momentum
- RSI below 50 → bearish momentum
- RSI near 50 → neutral → **avoid entering**

### Full Buy Setup (All Three Required)

✅ **Market Structure:** Uptrend confirmed (HH + HL pattern visible)
✅ **EMA:** EMA 20 above EMA 50 (both ideally pointing up)
✅ **RSI:** Above 50 (momentum is bullish)
✅ **Trigger:** Price pulls back to a support level (previous HL, EMA 20, or key S/R)
✅ **Confirmation:** A bullish candlestick pattern forms at the support (Pin Bar, Engulfing, Morning Star)

**Enter:** On the close of the confirmation candle (or break of its high)
**Stop:** Below the swing low of the pullback (the HL)
**Target:** At least 1:2 R:R — next swing high or resistance level

### Full Sell Setup (All Three Required)

✅ **Market Structure:** Downtrend confirmed (LH + LL pattern visible)
✅ **EMA:** EMA 20 below EMA 50 (both ideally pointing down)
✅ **RSI:** Below 50 (momentum is bearish)
✅ **Trigger:** Price pulls back to resistance (previous LH, EMA 20, or key S/R)
✅ **Confirmation:** Bearish candlestick pattern at resistance (Bearish Engulfing, Pin Bar, Evening Star)

**Enter:** On close of confirmation candle
**Stop:** Above the swing high of the pullback (the LH)
**Target:** 1:2 or 1:3 R:R — next swing low or support level

### Adding a Fourth Factor — Maximum Confluence

For the absolute highest-probability setups, add a **4th factor**:

✅ Price is at a Supply/Demand zone OR Order Block at the pullback level

A trade with all four: Market Structure + EMA alignment + RSI + OB/S&D zone = the type of setup that experienced traders wait for rather than force.

### Quick Reference Table

| Factor | Bullish | Bearish |
|--------|---------|---------|
| Market Structure | HH + HL | LH + LL |
| EMA 20 vs EMA 50 | 20 above 50 | 20 below 50 |
| RSI | Above 50 | Below 50 |
| Entry trigger | Bullish pattern at support | Bearish pattern at resistance |
| Stop | Below swing low | Above swing high |
| Target | 1:2 to 1:3 R:R | 1:2 to 1:3 R:R |`,
      },
    ],
  },
];

export const glossaryTerms = [
  { term: "Ask Price", definition: "The price at which a broker will sell a currency pair to you. Also called the offer price." },
  { term: "Base Currency", definition: "The first currency in a currency pair. In EUR/USD, EUR is the base currency." },
  { term: "Bid Price", definition: "The price at which a broker will buy a currency pair from you." },
  { term: "Bull Market", definition: "A market in which prices are rising or expected to rise." },
  { term: "Bear Market", definition: "A market in which prices are falling or expected to fall." },
  { term: "Candlestick", definition: "A chart element showing open, high, low, and close prices for a specific time period." },
  { term: "Central Bank", definition: "A national bank that manages a country's currency, money supply, and interest rates (e.g., the Federal Reserve, ECB)." },
  { term: "Currency Pair", definition: "Two currencies traded against each other in the forex market (e.g., EUR/USD)." },
  { term: "Day Trading", definition: "Buying and selling financial instruments within the same trading day." },
  { term: "Drawdown", definition: "The peak-to-trough decline in account equity before a new peak is attained." },
  { term: "ECN Broker", definition: "Electronic Communications Network broker — connects traders directly to interbank liquidity providers with raw spreads." },
  { term: "Equity", definition: "The current value of a trading account, including open trade profit/loss." },
  { term: "Fibonacci Retracement", definition: "A technical analysis tool using horizontal lines to indicate areas of support or resistance at key Fibonacci levels (23.6%, 38.2%, 61.8%)." },
  { term: "Floating Profit/Loss", definition: "The unrealized gain or loss on an open position, which changes as price moves." },
  { term: "Fundamental Analysis", definition: "Analysis based on economic news, interest rates, GDP, and geopolitical events that affect currency values." },
  { term: "Gap", definition: "When the opening price of a candle is significantly different from the previous close, leaving an empty space on the chart." },
  { term: "Going Long", definition: "Buying a currency pair, expecting the price to rise." },
  { term: "Going Short", definition: "Selling a currency pair, expecting the price to fall." },
  { term: "Hedge", definition: "A trade placed to offset potential losses from an existing position." },
  { term: "Inflation", definition: "The rate at which the general level of prices for goods and services rises, eroding purchasing power." },
  { term: "Interest Rate", definition: "The rate at which central banks lend money. Higher rates attract foreign capital and strengthen a currency." },
  { term: "Interbank Market", definition: "The top-tier forex market where large banks trade currencies directly with each other." },
  { term: "Liquidity", definition: "The ease with which an asset can be bought or sold without affecting its price." },
  { term: "Lot", definition: "The standard unit size of a forex transaction. 1 standard lot = 100,000 units of base currency." },
  { term: "MACD", definition: "Moving Average Convergence Divergence — a trend-following momentum indicator." },
  { term: "Margin", definition: "The deposit required to open a leveraged trade position." },
  { term: "Margin Call", definition: "A notification from a broker that your margin has fallen below the required level. Positions may be closed." },
  { term: "Market Order", definition: "An order to buy or sell immediately at the current market price." },
  { term: "Moving Average", definition: "An indicator that smooths price data over a specified period to identify trend direction." },
  { term: "Overnight Fee (Swap)", definition: "A charge or credit applied when a position is held open past the daily rollover time (typically 5pm EST)." },
  { term: "Overbought", definition: "A condition where an asset has risen too quickly and may be due for a correction. Often identified by RSI above 70." },
  { term: "Oversold", definition: "A condition where an asset has fallen too quickly and may be due for a bounce. Often identified by RSI below 30." },
  { term: "Pending Order", definition: "An order to buy or sell at a specified price in the future (Limit or Stop order)." },
  { term: "Pip", definition: "Percentage In Point — the smallest standard price movement in forex, typically the 4th decimal place." },
  { term: "Pivot Point", definition: "A technical indicator calculated from the previous day's high, low, and close, used to identify support and resistance." },
  { term: "Price Action", definition: "Trading using only raw price data without indicators — focusing on candlestick patterns and market structure." },
  { term: "Quote Currency", definition: "The second currency in a pair. In EUR/USD, USD is the quote currency. Shows how much quote currency you get per 1 base currency." },
  { term: "Resistance", definition: "A price level where selling pressure historically prevents further price increases." },
  { term: "Risk/Reward Ratio", definition: "The ratio of potential loss to potential gain in a trade. A 1:2 ratio means risking 1 to gain 2." },
  { term: "RSI", definition: "Relative Strength Index — a momentum oscillator measuring overbought/oversold conditions on a scale of 0-100." },
  { term: "Scalping", definition: "A trading style targeting small, quick profits (5-20 pips) over many trades." },
  { term: "Slippage", definition: "The difference between the expected price of a trade and the price at which it is actually executed." },
  { term: "Spread", definition: "The difference between the bid and ask price — the broker's profit on each trade." },
  { term: "Stop Loss", definition: "An order to automatically close a trade at a predetermined loss level." },
  { term: "Support", definition: "A price level where buying pressure historically prevents further price declines." },
  { term: "Swing Trading", definition: "A trading style that holds positions for days to weeks to capture medium-term price swings." },
  { term: "Take Profit", definition: "An order to automatically close a trade when it reaches a predetermined profit level." },
  { term: "Technical Analysis", definition: "Analysis based on historical price and volume data to forecast future price movements." },
  { term: "Trend", definition: "The general direction in which a market is moving: uptrend (higher highs and lows), downtrend (lower highs and lows)." },
  { term: "Volatility", definition: "The degree of variation in a trading price over time. High volatility means bigger, faster price swings." },
];

export const quizzes = [
  {
    id: "forex-basics-quiz",
    title: "Forex Basics Quiz",
    courseId: "forex-fundamentals",
    questions: [
      {
        id: "q1",
        question: "What does 'Forex' stand for?",
        options: ["Foreign Export", "Foreign Exchange", "Forward Exchange", "Futures Exchange"],
        correct: 1,
        explanation: "Forex stands for Foreign Exchange — the global marketplace for trading currencies against one another.",
      },
      {
        id: "q2",
        question: "In the currency pair EUR/USD = 1.1050, what is the base currency?",
        options: ["USD", "EUR", "Both equally", "Neither"],
        correct: 1,
        explanation: "The first currency in a pair is always the base currency. EUR is the base currency in EUR/USD.",
      },
      {
        id: "q3",
        question: "What is a standard lot in forex?",
        options: ["1,000 units", "10,000 units", "100,000 units", "1,000,000 units"],
        correct: 2,
        explanation: "A standard lot equals 100,000 units of the base currency. Mini lot = 10,000, Micro lot = 1,000.",
      },
      {
        id: "q4",
        question: "Which session has the highest forex trading volume?",
        options: ["Sydney", "Tokyo", "London", "New York"],
        correct: 2,
        explanation: "The London session has the highest trading volume, followed by New York. The London-NY overlap is the busiest period.",
      },
      {
        id: "q5",
        question: "With 100:1 leverage, how much margin is needed to control $100,000?",
        options: ["$500", "$1,000", "$5,000", "$10,000"],
        correct: 1,
        explanation: "At 100:1 leverage, you need 1% of the position size as margin. 1% of $100,000 = $1,000.",
      },
    ],
  },
  {
    id: "technical-analysis-quiz",
    title: "Technical Analysis Quiz",
    courseId: "technical-analysis",
    questions: [
      {
        id: "q1",
        question: "What does a green (bullish) candlestick indicate?",
        options: ["Close < Open", "Close > Open", "Close = Open", "High > Low"],
        correct: 1,
        explanation: "A green/bullish candle means the closing price was higher than the opening price — buyers dominated that period.",
      },
      {
        id: "q2",
        question: "What is the RSI range?",
        options: ["0 to 50", "-100 to +100", "0 to 100", "1 to 1000"],
        correct: 2,
        explanation: "The RSI oscillates between 0 and 100. Above 70 is overbought, below 30 is oversold.",
      },
      {
        id: "q3",
        question: "What does 'RSI Bearish Divergence' mean?",
        options: [
          "Price makes lower lows while RSI makes higher lows",
          "Price makes higher highs while RSI makes lower highs",
          "Both price and RSI make higher highs",
          "RSI is above 70",
        ],
        correct: 1,
        explanation: "Bearish divergence: price makes higher highs but RSI makes lower highs — indicating weakening momentum and potential reversal down.",
      },
      {
        id: "q4",
        question: "What is a 'Golden Cross' in moving averages?",
        options: [
          "50 MA crosses below the 200 MA",
          "Price crosses above the 50 MA",
          "50 MA crosses above the 200 MA",
          "200 MA crosses above price",
        ],
        correct: 2,
        explanation: "A Golden Cross is when the 50-period MA crosses above the 200-period MA — a bullish long-term signal.",
      },
      {
        id: "q5",
        question: "When broken support becomes resistance, this is called?",
        options: ["Trend reversal", "Role reversal", "Breakout failure", "Resistance swap"],
        correct: 1,
        explanation: "Role reversal describes when a support level, once broken, becomes resistance — and vice versa.",
      },
    ],
  },
  {
    id: "risk-management-quiz",
    title: "Risk Management Quiz",
    courseId: "risk-management",
    questions: [
      {
        id: "q1",
        question: "What is the recommended maximum risk per trade?",
        options: ["5-10%", "10-15%", "1-2%", "20-25%"],
        correct: 2,
        explanation: "The standard recommendation is to risk no more than 1-2% of your account on any single trade to ensure long-term survival.",
      },
      {
        id: "q2",
        question: "If you lose 50% of your account, what gain is needed to recover?",
        options: ["50%", "75%", "100%", "150%"],
        correct: 2,
        explanation: "A 50% loss requires a 100% gain to recover. If you start with $10,000 and drop to $5,000, you need 100% gain on $5,000 to return to $10,000.",
      },
      {
        id: "q3",
        question: "What is FOMO in trading?",
        options: [
          "Fear Of Moving Out",
          "Fear Of Missing Out",
          "Forex Order Management Operation",
          "Fixed Order Method Operation",
        ],
        correct: 1,
        explanation: "FOMO (Fear Of Missing Out) causes traders to chase trades past their ideal entry point, leading to poor risk/reward ratios.",
      },
      {
        id: "q4",
        question: "Where should a stop loss be placed for a long trade?",
        options: [
          "At a random dollar amount",
          "At a key resistance level above entry",
          "Below a key support level or swing low",
          "At the take profit level",
        ],
        correct: 2,
        explanation: "For a long trade, place the stop loss below the nearest support level or swing low — where the trade setup is technically invalidated.",
      },
      {
        id: "q5",
        question: "A strategy with 40% win rate needs what minimum R:R to be profitable?",
        options: ["1:0.5", "1:1", "1:1.5 or better", "1:5"],
        correct: 2,
        explanation: "At 40% win rate with 1:1.5 R:R: (40 × 1.5) - (60 × 1) = 60 - 60 = 0 (break even). You need better than 1:1.5 to profit. At 1:2: (40×2)-(60×1) = 80-60 = +20.",
      },
    ],
  },
  {
    id: "candlestick-patterns-quiz",
    title: "Candlestick Patterns Quiz",
    courseId: "candlestick-patterns",
    questions: [
      {
        id: "q1",
        question: "What does a Doji candlestick signal?",
        options: ["Strong bullish momentum", "Market indecision — open and close are nearly equal", "A confirmed downtrend reversal", "High trading volume"],
        correct: 1,
        explanation: "A Doji forms when the opening and closing prices are virtually the same. It signals market indecision and is most significant after a strong trend move.",
      },
      {
        id: "q2",
        question: "What makes a Bullish Engulfing pattern valid?",
        options: [
          "A small green candle follows a red candle",
          "The green candle's body completely covers the previous red candle's body",
          "Three consecutive green candles appear",
          "A Doji appears between two large candles",
        ],
        correct: 1,
        explanation: "In a Bullish Engulfing pattern, the second (green/bullish) candle's body must completely engulf the body of the first (red/bearish) candle — showing buyers overwhelmed sellers.",
      },
      {
        id: "q3",
        question: "In a bearish Pin Bar, where is the long wick located?",
        options: ["Below the body (lower wick)", "Above the body (upper wick)", "On both sides equally", "There is no wick"],
        correct: 1,
        explanation: "A bearish Pin Bar has a long upper wick. It shows buyers pushed price up, but sellers overwhelmed them and drove price back down — a rejection of higher prices.",
      },
      {
        id: "q4",
        question: "What is the correct structure of a Morning Star pattern?",
        options: [
          "Small bearish candle → Large bullish candle → Doji",
          "Large bearish candle → Small indecision candle → Large bullish candle",
          "Large bullish candle → Doji → Large bearish candle",
          "Three consecutive bullish candles",
        ],
        correct: 1,
        explanation: "A Morning Star is a 3-candle bullish reversal: (1) Large bearish candle, (2) Small-bodied star/Doji showing indecision, (3) Large bullish candle closing at least 50% into candle 1.",
      },
      {
        id: "q5",
        question: "A Gravestone Doji appearing at a resistance level signals what?",
        options: ["A strong bullish continuation", "A potential bearish reversal — sellers rejected higher prices", "Market is ranging sideways", "A bullish breakout is imminent"],
        correct: 1,
        explanation: "The Gravestone Doji has its open, close, and low all near the same level with a long upper wick. At resistance, it means buyers tried to push up but sellers completely rejected the move — a bearish signal.",
      },
    ],
  },
  {
    id: "advanced-strategies-quiz",
    title: "Advanced Trading Strategies Quiz",
    courseId: "advanced-strategies",
    questions: [
      {
        id: "q1",
        question: "What does CHoCH (Change of Character) signal in SMC?",
        options: [
          "The trend is strongly continuing in the same direction",
          "A potential trend reversal — the first structural break against the prior trend",
          "A Break of Structure confirming the trend",
          "An Order Block has been formed",
        ],
        correct: 1,
        explanation: "CHoCH is the first sign a trend may be reversing. In an uptrend, a CHoCH occurs when price breaks below the most recent Higher Low — creating the first Lower Low. It's a warning, not a confirmed reversal.",
      },
      {
        id: "q2",
        question: "In the ICT Silver Bullet strategy, what happens AFTER the liquidity sweep?",
        options: [
          "Immediately enter in the direction of the sweep",
          "Wait for a Market Structure Shift, then enter on a Fair Value Gap retracement",
          "Mark a new session high and low and wait",
          "Enter at the midpoint of the session range",
        ],
        correct: 1,
        explanation: "After the liquidity sweep, you wait for a Market Structure Shift (MSS) on a lower timeframe to confirm the reversal. Then enter on a retracement into the Fair Value Gap created by the aggressive reversal move.",
      },
      {
        id: "q3",
        question: "What is a Fair Value Gap (FVG)?",
        options: [
          "The difference between bid and ask price",
          "A price imbalance where 3 consecutive candles leave a gap that is not overlapped",
          "A gap between the Daily open and previous close",
          "The gap between EMA 20 and EMA 50",
        ],
        correct: 1,
        explanation: "An FVG is a 3-candle formation where Candle 3's low is higher than Candle 1's high (bullish FVG) or Candle 3's high is lower than Candle 1's low (bearish FVG). It represents a price imbalance that markets often return to fill.",
      },
      {
        id: "q4",
        question: "In the Asian Range Breakout, which session typically breaks out of the Asian range?",
        options: ["New York session", "Tokyo continuation", "London open", "Sydney close"],
        correct: 2,
        explanation: "The London open (07:00 GMT) is when institutional volume from European banks enters the market. This surge of volume typically breaks the tight Asian session range in a directional move.",
      },
      {
        id: "q5",
        question: "In the Triple Confluence strategy, what does RSI above 50 indicate?",
        options: [
          "The market is overbought and will reverse soon",
          "Bullish momentum is dominant — confirms the buy bias",
          "A bearish divergence is forming",
          "The trade should be avoided",
        ],
        correct: 1,
        explanation: "In the Triple Confluence strategy, RSI above 50 confirms bullish momentum. Combined with an uptrend in market structure and EMA 20 above EMA 50, it provides three independent confirmations that bias is to the upside.",
      },
    ],
  },
];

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
];

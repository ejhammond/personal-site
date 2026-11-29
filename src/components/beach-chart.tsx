/**
 * Themeable line charts for the "great beach shift" article, drawn as inline
 * SVG instead of PNG images so they follow the reader's color mode: the
 * background is transparent, and all text, axes and gridlines use
 * currentColor (the article's themed text color). Only the data lines carry
 * fixed accent colors, chosen to read on both light and dark backgrounds.
 *
 * Data: BTS T-100 segment passengers, nonstop to/from Boston Logan, both
 * directions, calendar years 2000-2025 (see the article for the story).
 * One correction: Aruba 2000 is 142,411 here, not the 275,998 in the
 * published T-100 — the dominant charter carrier's 2000 filing duplicates
 * one month four times (identical passengers/seats/departures for
 * May-August; the de-duplicated total also reconciles with Aruba
 * airport's recorded 2000 traffic). The Caribbean aggregate's 2000 value
 * is reduced by the same 133,587.
 *
 * The 'share' chart derives the Caribbean's percentage of all Boston
 * beach traffic (23 warm-weather destinations) from the same T-100
 * series. The 'destinations' chart plots the five big Caribbean
 * markets in absolute passengers over 2018–2025, with the three
 * next-largest markets (Bermuda, Nassau, Montego Bay) shown
 * individually, from the same series. The
 * 'fares' chart is a different source: BTS DB1B (10% ticket sample),
 * average Q1 nonstop one-way fare, both directions pooled, converted to
 * 2025 dollars with CPI-U. San Juan is the only Caribbean destination in
 * DB1B — Aruba, Cancún and Punta Cana are international and have no
 * public fare history.
 */

const FLORIDA = [
  2858849, 2528806, 2188594, 2308349, 3442445, 3798460, 3408467, 3201251,
  3234016, 2880500, 2968257, 3300962, 3230165, 3283775, 3122443, 3237628,
  3461795, 3896060, 4390889, 4690981, 2237199, 4367682, 5006969, 5297146,
  5442282, 5390523,
];

const CARIBBEAN = [
  762022, 575511, 541322, 563966, 677460, 654023, 581859, 646593, 608248,
  556177, 644951, 558507, 546729, 588962, 591695, 610697, 659248, 698986,
  710523, 866330, 459522, 844007, 1144153, 1432029, 1597606, 1660371,
];

const ARUBA = [
  142411, 85389, 99738, 78511, 110026, 123079, 103306, 94922, 98895, 113910,
  105182, 102495, 101839, 106972, 104725, 107224, 121261, 151514, 174655,
  220886, 73840, 168129, 232173, 293552, 325026, 343062,
];

const SAN_JUAN = [
  447653, 400461, 330755, 343777, 391620, 394744, 363165, 405533, 382092,
  282299, 339432, 278695, 257894, 290706, 277449, 289781, 301323, 275642,
  229836, 298178, 221563, 380369, 460064, 555702, 635125, 577845,
];

/** Caribbean share (%) of all Boston beach traffic (23 destinations). */
const CB_SHARE = [
  19.5, 16.7, 18.0, 17.8, 15.2, 13.7, 13.1, 14.9, 14.1, 14.3, 16.0, 12.9,
  12.7, 12.8, 13.0, 13.0, 13.1, 12.5, 11.2, 12.5, 14.5, 13.7, 15.3, 17.4,
  18.4, 18.6,
];

/** The five big Caribbean markets, passengers 2018–2025, plus the three
 *  next-largest (Bermuda, Nassau, Montego Bay) plotted individually. */
const DEST_SJU = [229836, 298178, 221563, 380369, 460064, 555702, 635125, 577845];
const DEST_AUA = [174655, 220886, 73840, 168129, 232173, 293552, 325026, 343062];
const DEST_CUN = [114284, 110660, 63217, 105100, 207979, 247193, 263712, 283104];
const DEST_PUJ = [76449, 80835, 15461, 20636, 95490, 145011, 176040, 232093];
const DEST_SDQ = [115299, 155771, 85441, 169773, 148447, 190571, 197703, 224267];
const DEST_BDA = [146599, 143565, 22441, 33473, 45855, 48174, 60950, 68863];
const DEST_NAS = [34919, 55190, 35149, 7228, 33247, 67952, 70208, 68449];
const DEST_MBJ = [35981, 37954, 13695, 21885, 34632, 58476, 57568, 64997];

/** Average Q1 nonstop one-way fares in 2025 dollars (BTS DB1B). */const FARE_FL = [
  284, 259, 256, 263, 234, 202, 216, 239, 254, 241, 247, 244, 269, 254, 273,
  280, 267, 239, 207, 209, 186, 108, 201, 227, 221, 185,
];

const FARE_SJU = [
  417, 400, 410, 387, 343, 327, 306, 298, 308, 299, 280, 340, 349, 327, 360,
  384, 337, 290, 279, 340, 206, 171, 234, 264, 257, 214,
];

const W = 760;
const H = 440;
const M = { top: 46, right: 20, bottom: 34, left: 64 };
const PLOT_H = H - M.top - M.bottom;

const BLUE = '#5b84b8';
const ORANGE = '#e07b24';
const TEAL = '#2e9e86';
const PURPLE = '#a37cc4';
const GOLD = '#b08d2e';
const GRAY = '#8f8f8f';
const SAGE = '#7a9e7e';
const BRICK = '#b85c68';

function fmtTick(v: number): string {
  if (v === 0) return '0';
  if (v < 1_000_000) return `${Math.round(v / 1000)}K`;
  return `${(v / 1_000_000).toFixed(2)}M`;
}

function fmtPct(v: number): string {
  return `${v}%`;
}

function fmtUsd(v: number): string {
  return `$${v}`;
}

function fmtPlain(v: number): string {
  return `${v}`;
}

type TickFormat = 'pax' | 'pct' | 'usd' | 'plain';

const TICK_FORMATTERS: Record<TickFormat, (v: number) => string> = {
  pax: fmtTick,
  pct: fmtPct,
  usd: fmtUsd,
  plain: fmtPlain,
};

type Annotation = Readonly<{
  year: number;
  lines: readonly string[];
  /** Label anchor point, in SVG units relative to the data point. */
  dx: number;
  dy: number;
  anchor: 'start' | 'middle' | 'end';
  color?: string;
  /** Which series the label attaches to. Defaults to the first series. */
  seriesIdx?: number;
}>;

type Series = Readonly<{
  data: readonly number[];
  color: string;
  endLabel?: string;
  /** Vertical offset of the end label from its endpoint. Default -13 (above). */
  endLabelDy?: number;
  /** Name label placed above the series' first point (year 2000). Use when
   *  the end label has no clear space near the endpoint. */
  startLabel?: string;
}>;

type ChartSpec = Readonly<{
  title: string;
  ariaLabel: string;
  yMax: number;
  yTicks: readonly number[];
  tickFormat: TickFormat;
  series: readonly Series[];
  annotations: readonly Annotation[];
  notes: readonly Annotation[];
  /** First year of the chart's data. Defaults to 2000. */
  startYear?: number;
  /** X-axis tick years. Defaults to every five years, 2000–2025. */
  xTicks?: readonly number[];
  /** Right margin override, for charts whose end labels sit in a column
   *  beside the plot instead of over the lines. */
  rightMargin?: number;
  /** Render end labels in a column right of the plot, anchored start. */
  labelColumn?: boolean;
}>;

type ChartKind = 'florida' | 'aruba' | 'san-juan' | 'share' | 'fares' | 'destinations';

const CHARTS: Record<ChartKind, ChartSpec> = {
  florida: {
    title: 'Passengers from Boston Logan: Florida vs. the Caribbean & Mexico',
    ariaLabel:
      'Line chart of passengers from Boston Logan to six Florida airports versus five Caribbean and Mexico destinations, 2000 to 2025. Florida peaks and flattens while the Caribbean keeps climbing.',
    yMax: 6_400_000,
    yTicks: [0, 1_600_000, 3_200_000, 4_800_000, 6_400_000],
    tickFormat: 'pax',
    series: [
      { data: FLORIDA, color: BLUE, endLabel: 'Florida (6 airports)  5,390,523' },
      {
        data: CARIBBEAN,
        color: ORANGE,
        endLabel: 'Caribbean + Mexico (5)  1,660,371',
      },
    ],
    annotations: [],
    notes: [
      {
        year: 2010,
        lines: ['Florida peaks', 'and flattens'],
        dx: 0,
        dy: 42,
        anchor: 'middle',
        color: BLUE,
      },
      {
        year: 2009,
        lines: ['Caribbean keeps', 'climbing'],
        dx: 0,
        dy: -34,
        anchor: 'middle',
        color: ORANGE,
      },
    ],
  },
  aruba: {
    title: 'Boston–Aruba passengers, 2000–2025: the dip, the scare, the comeback',
    ariaLabel:
      'Line chart of Boston to Aruba passengers from 2000 to 2025, annotated with the 2000 charter-era peak, the 2005 Holloway disappearance, JetBlue starting nonstops in 2007, Delta joining in 2018, the 2020 COVID dip, and the 2025 all-time high.',
    yMax: 400_000,
    yTicks: [0, 100_000, 200_000, 300_000, 400_000],
    tickFormat: 'pax',
    series: [{ data: ARUBA, color: ORANGE }],
    annotations: [
      {
        year: 2000,
        lines: ['2000: charter-era peak'],
        dx: 10,
        dy: -14,
        anchor: 'start',
      },
      {
        year: 2005,
        lines: ['2005: the Holloway', 'disappearance'],
        dx: 0,
        dy: -74,
        anchor: 'middle',
      },
      {
        year: 2007,
        lines: ['2007: JetBlue starts', 'Boston–Aruba nonstops'],
        dx: 0,
        dy: 34,
        anchor: 'middle',
      },
      {
        year: 2018,
        lines: ['2018: Delta joins'],
        dx: -30,
        dy: -54,
        anchor: 'middle',
      },
      {
        year: 2020,
        lines: ['2020: COVID'],
        dx: 0,
        dy: 30,
        anchor: 'middle',
      },
      {
        year: 2025,
        lines: ['2025: all-time high'],
        dx: -4,
        dy: -16,
        anchor: 'end',
      },
    ],
    notes: [],
  },
  'san-juan': {
    title: 'Boston–San Juan passengers, 2000–2025: knocked down by Maria, back bigger',
    ariaLabel:
      'Line chart of Boston to San Juan passengers from 2000 to 2025, annotated with Hurricane Maria in 2017, the 2018 trough, and the 2024 all-time high.',
    yMax: 750_000,
    yTicks: [0, 250_000, 500_000, 750_000],
    tickFormat: 'pax',
    series: [{ data: SAN_JUAN, color: TEAL }],
    annotations: [
      {
        year: 2017,
        lines: ['2017: Hurricane Maria'],
        dx: 0,
        dy: 46,
        anchor: 'middle',
      },
      {
        year: 2018,
        lines: ['2018: the trough'],
        dx: 24,
        dy: -42,
        anchor: 'middle',
      },
      {
        year: 2024,
        lines: ['2024: all-time high'],
        dx: -4,
        dy: -16,
        anchor: 'end',
      },
    ],
    notes: [],
  },
  share: {
    title: "The Caribbean's share of Boston's beach traffic, 2000–2025",
    ariaLabel:
      'Line chart of the Caribbean and Mexico share of all Boston Logan beach traffic, 2000 to 2025. The share falls from 19.5 percent in 2000 to a low of 11.2 percent in 2018, then climbs to 18.6 percent in 2025.',
    yMax: 25,
    yTicks: [0, 5, 10, 15, 20, 25],
    tickFormat: 'pct',
    series: [{ data: CB_SHARE, color: ORANGE }],
    annotations: [
      {
        year: 2000,
        lines: ['2000: 19.5%'],
        dx: 10,
        dy: -14,
        anchor: 'start',
      },
      {
        year: 2018,
        lines: ['2018: the low, 11.2%'],
        dx: 0,
        dy: 36,
        anchor: 'middle',
      },
      {
        year: 2025,
        lines: ['2025: 18.6%'],
        dx: -4,
        dy: -16,
        anchor: 'end',
      },
    ],
    notes: [],
  },
  destinations: {
    title: "Boston's Caribbean traffic since 2018: five markets pulled away",
    ariaLabel:
      'Line chart of passengers from Boston to Caribbean destinations, 2018 to 2025. San Juan is the largest market, reaching 578 thousand in 2025 after a 635 thousand peak in 2024; Aruba reaches 343 thousand, Cancun 283 thousand, Punta Cana 232 thousand and Santo Domingo 224 thousand. The next-largest markets are far behind: Bermuda fell from 147 thousand in 2018 to 69 thousand, while Nassau and Montego Bay sit at about 68 and 65 thousand.',
    yMax: 700_000,
    yTicks: [0, 200_000, 400_000, 600_000],
    tickFormat: 'pax',
    startYear: 2018,
    xTicks: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    rightMargin: 176,
    labelColumn: true,
    series: [
      { data: DEST_SJU, color: TEAL, endLabel: 'San Juan  578K', endLabelDy: -9 },
      { data: DEST_AUA, color: ORANGE, endLabel: 'Aruba  343K', endLabelDy: -25 },
      { data: DEST_CUN, color: BLUE, endLabel: 'Cancún  283K', endLabelDy: -10 },
      { data: DEST_PUJ, color: PURPLE, endLabel: 'Punta Cana  232K', endLabelDy: -2 },
      { data: DEST_SDQ, color: GOLD, endLabel: 'Santo Domingo  224K', endLabelDy: 24 },
      { data: DEST_BDA, color: GRAY, endLabel: 'Bermuda  69K', endLabelDy: -30 },
      { data: DEST_NAS, color: SAGE, endLabel: 'Nassau  68K', endLabelDy: -2 },
      { data: DEST_MBJ, color: BRICK, endLabel: 'Montego Bay  65K', endLabelDy: 24 },
    ],
    annotations: [],
    notes: [],
  },
  fares: {
    title: "Average winter fare from Boston, in today's dollars",
    ariaLabel:
      'Line chart of average first-quarter nonstop one-way fares from Boston to Florida and San Juan in 2025 dollars, 2000 to 2025. Both fall over the period; San Juan jumps when American leaves in 2011 and falls again when competitors arrive after 2019.',
    yMax: 450,
    yTicks: [0, 150, 300, 450],
    tickFormat: 'usd',
    series: [
      {
        data: FARE_FL,
        color: BLUE,
        startLabel: 'Florida',
        endLabel: '$185',
        endLabelDy: 28,
      },
      {
        data: FARE_SJU,
        color: TEAL,
        endLabel: 'San Juan  $214',
        endLabelDy: -46,
      },
    ],
    annotations: [
      {
        year: 2011,
        lines: ['2011: American leaves', 'and San Juan fares jump'],
        dx: 0,
        dy: -48,
        anchor: 'middle',
        seriesIdx: 1,
      },
      {
        year: 2021,
        lines: ['2021: COVID'],
        dx: 0,
        dy: 34,
        anchor: 'middle',
        seriesIdx: 0,
      },
    ],
    notes: [],
  },
};

export function BeachChart({
  kind,
}: Readonly<{ kind: ChartKind }>) {
  const spec = CHARTS[kind];
  const startYear = spec.startYear ?? 2000;
  const endYear = startYear + spec.series[0].data.length - 1;
  const rightEdge = W - (spec.rightMargin ?? M.right);
  const plotW = rightEdge - M.left;
  const x = (year: number) =>
    M.left + ((year - startYear) / (endYear - startYear)) * plotW;
  const y = (v: number) => M.top + PLOT_H * (1 - v / spec.yMax);
  const point = (data: readonly number[], year: number) =>
    ({ px: x(year), py: y(data[year - startYear]) });

  const renderLabel = (
    a: Annotation,
    data: readonly number[],
    key: string,
    bold: boolean,
  ) => {
    const { px, py } = point(data, a.year);
    const lx = px + a.dx;
    const ly = py + a.dy;
    const lineHeight = 19;
    const firstBaseline = ly - ((a.lines.length - 1) * lineHeight) / 2 + 5;
    // Leader line from the data point to the edge of the label block.
    const leaderEndY =
      a.dy < 0 ? firstBaseline + (a.lines.length - 1) * lineHeight + 6 : firstBaseline - 16;
    return (
      <g key={key}>
        <line
          x1={px}
          y1={py}
          x2={lx}
          y2={leaderEndY}
          stroke="currentColor"
          strokeOpacity={0.35}
          strokeWidth={1}
        />
        {a.lines.map((line, i) => (
          <text
            key={i}
            x={lx}
            y={firstBaseline + i * lineHeight}
            textAnchor={a.anchor}
            fontSize={15.5}
            fontWeight={bold ? 600 : 400}
            fill={a.color ?? 'currentColor'}
          >
            {line}
          </text>
        ))}
      </g>
    );
  };

  return (
    <figure style={{ margin: '1.5em 0' }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        role="img"
        aria-label={spec.ariaLabel}
        style={{ display: 'block', fontFamily: 'inherit' }}
      >
        <title>{spec.title}</title>
        <text x={0} y={22} fontSize={18.5} fontWeight={700} fill="currentColor">
          {spec.title}
        </text>
        {spec.yTicks.map((t) => (
          <g key={t}>
            <line
              x1={M.left}
              x2={rightEdge}
              y1={y(t)}
              y2={y(t)}
              stroke="currentColor"
              strokeOpacity={t === 0 ? 0.4 : 0.14}
              strokeWidth={1}
            />
            <text
              x={M.left - 9}
              y={y(t) + 5}
              textAnchor="end"
              fontSize={14.5}
              fill="currentColor"
              fillOpacity={0.7}
            >
              {TICK_FORMATTERS[spec.tickFormat](t)}
            </text>
          </g>
        ))}
        {(spec.xTicks ?? [2000, 2005, 2010, 2015, 2020, 2025]).map((yr) => (
          <text
            key={yr}
            x={x(yr)}
            y={H - 8}
            textAnchor={yr === startYear ? 'start' : yr === endYear ? 'end' : 'middle'}
            fontSize={14.5}
            fill="currentColor"
            fillOpacity={0.7}
          >
            {yr}
          </text>
        ))}
        {spec.series.map((s, si) => (
          <g key={si}>
            <polyline
              points={s.data
                .map((v, i) => `${x(startYear + i).toFixed(1)},${y(v).toFixed(1)}`)
                .join(' ')}
              fill="none"
              stroke={s.color}
              strokeWidth={2.6}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {s.data.map((v, i) => (
              <circle key={i} cx={x(startYear + i)} cy={y(v)} r={3} fill={s.color} />
            ))}
            {s.endLabel != null && (
              <text
                x={spec.labelColumn ? x(endYear) + 12 : x(endYear)}
                y={y(s.data[s.data.length - 1]) + (s.endLabelDy ?? -13)}
                textAnchor={spec.labelColumn ? 'start' : 'end'}
                fontSize={15.5}
                fontWeight={700}
                fill={s.color}
              >
                {s.endLabel}
              </text>
            )}
            {s.startLabel != null && (
              <text
                x={x(startYear) + 8}
                y={y(s.data[0]) - 13}
                textAnchor="start"
                fontSize={15.5}
                fontWeight={700}
                fill={s.color}
              >
                {s.startLabel}
              </text>
            )}
          </g>
        ))}
        {spec.annotations.map((a, i) =>
          renderLabel(a, spec.series[a.seriesIdx ?? 0].data, `a${i}`, false),
        )}
        {spec.notes.map((a, i) => (
          <g key={`n${i}`}>
            {a.lines.map((line, li) => (
              <text
                key={li}
                x={x(a.year) + a.dx}
                y={y(spec.series[a.color === BLUE ? 0 : 1].data[a.year - startYear]) + a.dy + li * 19}
                textAnchor={a.anchor}
                fontSize={15}
                fill={a.color}
              >
                {line}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </figure>
  );
}

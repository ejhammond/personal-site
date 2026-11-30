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
 * series. The 'composition' and 'growth' charts are bar views of the
 * same data: every Caribbean destination's 2025 share of the traffic,
 * and its 2025-vs-2018 growth multiple. The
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

/** Total passengers to all eleven Caribbean destinations (Aruba 2000
 *  corrected, as above). The 'traffic' chart: flat 2005–2018 because
 *  San Juan's decline offsets the other ten markets' growth. */
const TRAFFIC = [
  974740, 836811, 758359, 791648, 919453, 828721, 796340, 850152, 810093,
  778369, 866138, 753865, 749469, 794577, 802376, 823494, 883134, 959484,
  950423, 1153512, 562557, 962416, 1336935, 1672349, 1877999, 1967697,
];

/** The same total excluding San Juan. The 'traffic-ex-sju' chart: a flat
 *  ~430–445K plateau through 2008, then growth almost every year from
 *  2009 — the run San Juan's fall was hiding. */
const TRAFFIC_EX_SJU = [
  527087, 436350, 427604, 447871, 527833, 433977, 433175, 444619, 428001,
  496070, 526706, 475170, 491575, 503871, 524927, 533713, 581811, 683842,
  720587, 855334, 340994, 582047, 876871, 1116647, 1242874, 1389852,
];

/** Caribbean share (%) of all Boston beach traffic (23 destinations). */
const CB_SHARE = [
  19.5, 16.7, 18.0, 17.8, 15.2, 13.7, 13.1, 14.9, 14.1, 14.3, 16.0, 12.9,
  12.7, 12.8, 13.0, 13.0, 13.1, 12.5, 11.2, 12.5, 14.5, 13.7, 15.3, 17.4,
  18.4, 18.6,
];

const BLUE = '#5b84b8';
const ORANGE = '#e07b24';
const TEAL = '#2e9e86';
const PURPLE = '#a37cc4';
const GOLD = '#b08d2e';
const GRAY = '#8f8f8f';
const SAGE = '#7a9e7e';
const BRICK = '#b85c68';

/** Every Caribbean destination from Boston, with 2018 and 2025
 *  passengers. Drives the 'composition' stacked bar (2025 shares) and
 *  the 'growth' bar chart (2025 vs 2018 multiples). Colors match the
 *  destinations' line colors elsewhere in the article. */
const CARIBBEAN_DESTS = [
  { name: 'San Juan', color: TEAL, pax2018: 229836, pax2009: 282299, pax2025: 577845 },
  { name: 'Aruba', color: ORANGE, pax2018: 174655, pax2009: 113910, pax2025: 343062 },
  { name: 'Cancún', color: BLUE, pax2018: 114284, pax2009: 75600, pax2025: 283104 },
  { name: 'Punta Cana', color: PURPLE, pax2018: 76449, pax2009: 43928, pax2025: 232093 },
  { name: 'Santo Domingo', color: GOLD, pax2018: 115299, pax2009: 40440, pax2025: 224267 },
  { name: 'Bermuda', color: GRAY, pax2018: 146599, pax2009: 102387, pax2025: 68863 },
  { name: 'Nassau', color: SAGE, pax2018: 34919, pax2009: 38931, pax2025: 68449 },
  { name: 'Montego Bay', color: BRICK, pax2018: 35981, pax2009: 21845, pax2025: 64997 },
  { name: 'Providenciales', color: '#6390a8', pax2018: 22399, pax2009: 14758, pax2025: 39346 },
  { name: 'St. Thomas', color: '#9c7b54', pax2018: 0, pax2009: 32809, pax2025: 35079 },
  { name: 'St. Maarten', color: '#707a9e', pax2018: 2, pax2009: 11462, pax2025: 30592 },
] as const;

const CARIBBEAN_TOTAL_2025 = CARIBBEAN_DESTS.reduce((a, d) => a + d.pax2025, 0);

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
  /** Dashed horizontal reference line at this y value, with an optional
   *  short label centered on referenceLabelYear. */
  referenceY?: number;
  referenceLabel?: string;
  referenceLabelYear?: number;
}>;

type LineKind = 'florida' | 'aruba' | 'san-juan' | 'share' | 'share-events' | 'fares' | 'traffic' | 'traffic-ex-sju';
type ChartKind = LineKind | 'composition' | 'growth';

const CHARTS: Record<LineKind, ChartSpec> = {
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
    title: 'Boston–San Juan passengers, 2000–2025: the long decline, then the boom',
    ariaLabel:
      'Line chart of Boston to San Juan passengers from 2000 to 2025. Traffic declines from about 395,000 in 2005 to a trough of 229,836 in 2018, the year after Hurricane Maria, then climbs steeply to an all-time high of 635,125 in 2024.',
    yMax: 750_000,
    yTicks: [0, 250_000, 500_000, 750_000],
    tickFormat: 'pax',
    series: [{ data: SAN_JUAN, color: TEAL }],
    annotations: [
      {
        year: 2005,
        lines: ['2005: 395K'],
        dx: 0,
        dy: -42,
        anchor: 'middle',
      },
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
      "Line chart of the Caribbean and Mexico share of all Boston Logan beach traffic, 2000 to 2025, with a dashed line at the 2000 level of 19.5 percent. The share falls away after 2000, sags for a decade, bottoms in 2018, and climbs back to 18.6 percent in 2025 — still just under the 2000 line.",
    yMax: 25,
    yTicks: [0, 5, 10, 15, 20, 25],
    tickFormat: 'pct',
    series: [{ data: CB_SHARE, color: ORANGE }],
    referenceY: 19.5,
    referenceLabel: '2000 level',
    referenceLabelYear: 2019,
    annotations: [
      {
        year: 2000,
        lines: ['2000: 19.5%'],
        dx: 10,
        dy: -14,
        anchor: 'start',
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
  'share-events': {
    title: 'The turning points behind the fall and the return',
    ariaLabel:
      'Line chart of the Caribbean and Mexico share of all Boston Logan beach traffic, 2000 to 2025, annotated with the events behind the inflections. The share falls from 19.5 percent in 2000 after 9/11 collapses the charter model, sags for a decade even as JetBlue starts building scheduled routes in 2006 and American fully abandons San Juan in 2011, bottoms at 11.2 percent in 2018 — the year Delta starts adding routes — bumps up in 2020 during COVID, then climbs to 18.6 percent in 2025.',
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
        year: 2001,
        lines: ['2001: 9/11 — the charter', 'model collapses'],
        dx: 150,
        dy: -64,
        anchor: 'start',
      },
      {
        year: 2006,
        lines: ['2006: JetBlue starts', 'building the routes'],
        dx: 0,
        dy: 56,
        anchor: 'middle',
      },
      {
        year: 2011,
        lines: ['2011: American fully', 'abandons San Juan'],
        dx: -4,
        dy: 100,
        anchor: 'middle',
      },
      {
        year: 2018,
        lines: ['2018: the low, 11.2%', 'Delta starts adding routes'],
        dx: 0,
        dy: 38,
        anchor: 'middle',
      },
      {
        year: 2020,
        lines: ['2020: COVID'],
        dx: 0,
        dy: -16,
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
  traffic: {
    title: 'Boston–Caribbean passengers, all 11 destinations',
    ariaLabel:
      'Line chart of total passengers from Boston to all eleven Caribbean destinations, 2000 to 2025. The total barely moves from 2005 to 2018, staying between about 750,000 and 960,000 a year, then climbs steeply to 1,967,697 in 2025.',
    yMax: 2_000_000,
    yTicks: [0, 500_000, 1_000_000, 1_500_000, 2_000_000],
    tickFormat: 'pax',
    series: [{ data: TRAFFIC, color: ORANGE }],
    annotations: [
      {
        year: 2005,
        lines: ['2005: 829K'],
        dx: 0,
        dy: 38,
        anchor: 'middle',
      },
      {
        year: 2018,
        lines: ['2018: still just 950K'],
        dx: 0,
        dy: -42,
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
  'traffic-ex-sju': {
    title: 'Boston–Caribbean passengers, excluding San Juan',
    ariaLabel:
      'Line chart of passengers from Boston to ten Caribbean destinations excluding San Juan, 2000 to 2025. Traffic is flat at roughly 430,000 to 445,000 a year through 2008, then climbs almost every year from 2009, reaching 720,587 in 2018 and 1,389,852 in 2025.',
    yMax: 1_500_000,
    yTicks: [0, 500_000, 1_000_000, 1_500_000],
    tickFormat: 'pax',
    series: [{ data: TRAFFIC_EX_SJU, color: ORANGE }],
    annotations: [
      {
        year: 2005,
        lines: ['2005: 434K'],
        dx: 0,
        dy: 38,
        anchor: 'middle',
      },
      {
        year: 2009,
        lines: ['2009: the climb starts'],
        dx: 0,
        dy: -40,
        anchor: 'middle',
      },
      {
        year: 2018,
        lines: ['2018: 721K'],
        dx: -8,
        dy: -36,
        anchor: 'end',
      },
      {
        year: 2025,
        lines: ['2025: 1,389,852'],
        dx: -4,
        dy: -16,
        anchor: 'end',
      },
    ],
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

function CompositionChart() {
  const title = "Where Boston's Caribbean traffic goes, 2025";
  const top5 = CARIBBEAN_DESTS.slice(0, 5);
  const othersPax = CARIBBEAN_DESTS.slice(5).reduce((a, d) => a + d.pax2025, 0);
  const entries = [
    ...top5,
    { name: 'Six other destinations', color: GRAY, pax2018: 0, pax2025: othersPax },
  ];
  const x0 = 64;
  const barW = 676;
  let acc = 0;
  const segments = entries.map((d) => {
    const w = (d.pax2025 / CARIBBEAN_TOTAL_2025) * barW;
    const seg = { ...d, x: x0 + acc, w };
    acc += w;
    return seg;
  });
  const legendRow = (d: (typeof entries)[number], x: number, y: number) => (
    <g key={d.name}>
      <rect x={x} y={y - 12} width={15} height={15} fill={d.color} rx={3} />
      <text x={x + 24} y={y} fontSize={15.5} fill="currentColor">
        <tspan fontWeight={600}>{d.name}</tspan>
        <tspan fillOpacity={0.72}>
          {'  '}
          {d.pax2025.toLocaleString('en-US')} ·{' '}
          {((d.pax2025 / CARIBBEAN_TOTAL_2025) * 100).toFixed(1)}%
        </tspan>
      </text>
    </g>
  );
  return (
    <figure style={{ margin: '1.5em 0' }}>
      <svg
        viewBox="0 0 760 265"
        width="100%"
        role="img"
        aria-label="Stacked bar of all 1,967,697 passengers from Boston to Caribbean destinations in 2025. San Juan takes 29 percent, Aruba 17, Cancun 14, Punta Cana 12 and Santo Domingo 11; the other six destinations share the remaining 16 percent."
        style={{ display: 'block', fontFamily: 'inherit' }}
      >
        <title>{title}</title>
        <text x={0} y={22} fontSize={18.5} fontWeight={700} fill="currentColor">
          {title}
        </text>
        {segments.map((s) => (
          <rect
            key={s.name}
            x={s.x}
            y={54}
            width={Math.max(s.w - 1.5, 0.5)}
            height={60}
            fill={s.color}
          />
        ))}
        <text x={x0} y={140} fontSize={14.5} fill="currentColor" fillOpacity={0.7}>
          All Caribbean destinations from Boston —{' '}
          {CARIBBEAN_TOTAL_2025.toLocaleString('en-US')} passengers in 2025
        </text>
        {entries.slice(0, 3).map((d, i) => legendRow(d, 64, 176 + i * 27))}
        {entries.slice(3).map((d, i) => legendRow(d, 404, 176 + i * 27))}
      </svg>
    </figure>
  );
}

function GrowthChart() {
  const title = 'Growth since 2009, by destination';
  const florida = {
    name: 'Florida (6 airports)',
    color: BLUE,
    pax2009: 2880500,
    pax2025: 5390523,
  };
  const caribbean = CARIBBEAN_DESTS.filter(
    (d) => d.name !== 'San Juan' && d.pax2009 > 0,
  )
    .slice()
    .sort((a, b) => b.pax2025 / b.pax2009 - a.pax2025 / a.pax2009);
  const rows = [florida, ...caribbean];
  const x0 = 160;
  const unit = 88;
  const top = 66;
  const pitch = 40;
  const barH = 26;
  const bottom = top + (rows.length - 1) * pitch + barH;
  return (
    <figure style={{ margin: '1.5em 0' }}>
      <svg
        viewBox={`0 0 760 ${bottom + 44}`}
        width="100%"
        role="img"
        aria-label="Bar chart of passenger growth from 2009 to 2025. Florida grew 1.9 times. Santo Domingo grew 5.5 times, Punta Cana 5.3, Cancun 3.7, Aruba and Montego Bay about 3, Providenciales and St. Maarten about 2.7, Nassau 1.8, St. Thomas about flat, and Bermuda shrank by about a third. San Juan is not plotted; its path was different."
        style={{ display: 'block', fontFamily: 'inherit' }}
      >
        <title>{title}</title>
        <text x={0} y={22} fontSize={18.5} fontWeight={700} fill="currentColor">
          {title}
        </text>
        {[2, 3, 4, 5].map((m) => (
          <line
            key={m}
            x1={x0 + m * unit}
            x2={x0 + m * unit}
            y1={56}
            y2={bottom + 6}
            stroke="currentColor"
            strokeOpacity={0.14}
            strokeWidth={1}
          />
        ))}
        <line
          x1={x0 + unit}
          x2={x0 + unit}
          y1={56}
          y2={bottom + 6}
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={1}
          strokeDasharray="4 4"
        />
        <text
          x={x0 + unit}
          y={48}
          textAnchor="middle"
          fontSize={13}
          fill="currentColor"
          fillOpacity={0.7}
        >
          2009 level
        </text>
        {rows.map((d, i) => {
          const mult = d.pax2025 / d.pax2009;
          const y = top + i * pitch;
          return (
            <g key={d.name}>
              {i === 1 && (
                <line
                  x1={0}
                  x2={740}
                  y1={y - 7}
                  y2={y - 7}
                  stroke="currentColor"
                  strokeOpacity={0.18}
                  strokeWidth={1}
                />
              )}
              <text
                x={150}
                y={y + 18}
                textAnchor="end"
                fontSize={15.5}
                fontWeight={600}
                fill="currentColor"
              >
                {d.name}
              </text>
              <rect x={x0} y={y} width={mult * unit} height={barH} fill={d.color} rx={3} />
              <text
                x={x0 + mult * unit + 9}
                y={y + 18}
                fontSize={15.5}
                fontWeight={700}
                fill={d.color}
              >
                {mult.toFixed(1)}×
              </text>
            </g>
          );
        })}
        <text x={0} y={bottom + 30} fontSize={13.5} fill="currentColor" fillOpacity={0.7}>
          San Juan isn't plotted — it took a different path, told below.
        </text>
      </svg>
    </figure>
  );
}

export function BeachChart({
  kind,
}: Readonly<{ kind: ChartKind }>) {
  if (kind === 'composition') return <CompositionChart />;
  if (kind === 'growth') return <GrowthChart />;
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
        {spec.referenceY != null && (
          <line
            x1={M.left}
            x2={W - M.right}
            y1={y(spec.referenceY)}
            y2={y(spec.referenceY)}
            stroke={GRAY}
            strokeWidth={1}
            strokeDasharray="5 4"
          />
        )}
        {spec.referenceY != null && spec.referenceLabel && spec.referenceLabelYear != null && (
          <text
            x={x(spec.referenceLabelYear)}
            y={y(spec.referenceY) - 8}
            fontSize={12.5}
            fill={GRAY}
            textAnchor="middle"
          >
            {spec.referenceLabel}
          </text>
        )}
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

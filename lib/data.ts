export interface CounterData {
  label: string;
  value: number | string;
  sublabel?: string;
}

export interface RegionData {
  name: string;
  status: "active" | "monitoring" | "resolved" | "unknown";
  value?: number;
}

export interface TimelineEvent {
  date: string; // ISO
  title: string;
  description: string;
}

export interface NewsItem {
  source: string;
  headline: string;
  url: string;
  publishedAt: string; // ISO
}

export const title = "Vibe Mill — Reform Wave Tracker";
export const tagline =
  "Tracking the rise of Reform UK from Swansea to Sunderland and the fallout for Labour and the Conservatives.";

export const counters: CounterData[] = [
  {
    label: "Seats targeted by Reform",
    value: 98,
    sublabel: "Across England and Wales",
  },
  {
    label: "Vote share increase (est.)",
    value: "+12.4%",
    sublabel: "Compared to 2019 general election",
  },
  {
    label: "Labour seats lost to Reform",
    value: 6,
    sublabel: "Including former strongholds",
  },
  {
    label: "Conservative seats lost to Reform",
    value: 4,
    sublabel: "Splitting the right-wing vote",
  },
  {
    label: "Swing from Labour to Reform",
    value: "8.7%",
    sublabel: "Average in contested seats",
  },
];

export const regions: RegionData[] = [
  { name: "Swansea", status: "active", value: 23.1 },
  { name: "Sunderland", status: "active", value: 28.4 },
  { name: "Hartlepool", status: "active", value: 31.2 },
  { name: "Ashfield", status: "active", value: 26.8 },
  { name: "Boston & Skegness", status: "active", value: 22.5 },
  { name: "Great Yarmouth", status: "active", value: 24.0 },
  { name: "South Yorkshire", status: "monitoring", value: 17.3 },
  { name: "West Midlands", status: "monitoring", value: 15.9 },
  { name: "Essex", status: "monitoring", value: 14.2 },
  { name: "Cornwall", status: "resolved", value: 9.8 },
  { name: "Scottish Borders", status: "unknown" },
  { name: "Outer London", status: "monitoring", value: 11.5 },
];

export const timelineEvents: TimelineEvent[] = [
  {
    date: "2024-05-02T00:00:00Z",
    title: "Local elections show Reform breakthroughs",
    description:
      "Reform UK wins over 20 council seats, signalling a shift in voter loyalty away from the two main parties.",
  },
  {
    date: "2024-06-12T00:00:00Z",
    title: "By-election shock in Swansea",
    description:
      "Reform finishes second, pushing Labour into third and slashing the Conservative majority.",
  },
  {
    date: "2024-07-04T00:00:00Z",
    title: "General election — Reform surge",
    description:
      "Reform UK secures over 14% of the national vote, winning several seats outright and causing heavy losses for both Labour and Conservatives.",
  },
  {
    date: "2024-07-10T00:00:00Z",
    title: "Post-election analysis begins",
    description:
      "Commentators examine the geographic spread of Reform support from Swansea to Sunderland.",
  },
  {
    date: "2024-08-01T00:00:00Z",
    title: "Labour leadership review",
    description:
      "Internal party review acknowledges failure to connect with working-class voters in the north and Wales.",
  },
  {
    date: "2024-09-15T00:00:00Z",
    title: "Conservative Party fractures",
    description:
      "Tory MPs blame Reform for splitting the right-wing vote; calls for electoral pact emerge.",
  },
  {
    date: "2024-10-20T00:00:00Z",
    title: "Reform publishes 'Contract with the People'",
    description:
      "Policy platform released ahead of the next electoral cycle, aiming to consolidate gains.",
  },
  {
    date: "2024-11-05T00:00:00Z",
    title: "By-election in Sunderland",
    description:
      "Reform retains the seat with an increased majority, confirming sustained local support.",
  },
];

export const newsItems: NewsItem[] = [
  {
    source: "BBC News",
    headline: "How Reform won votes from Swansea to Sunderland",
    url: "https://www.bbc.com/news/articles/cwy2nz4gwj5o",
    publishedAt: "2024-11-08T12:00:00Z",
  },
  {
    source: "The Guardian",
    headline: "Reform UK surge leaves Labour and Tories scrambling for answers",
    url: "https://www.theguardian.com/politics/2024/nov/08/reform-uk-surge",
    publishedAt: "2024-11-08T14:30:00Z",
  },
  {
    source: "The Times",
    headline: "Northern voters abandon Labour for Reform in record numbers",
    url: "https://www.thetimes.co.uk/article/reform-north-votes",
    publishedAt: "2024-11-09T08:00:00Z",
  },
  {
    source: "Financial Times",
    headline: "Reform shakes up British political landscape",
    url: "https://www.ft.com/content/reform-uk-analysis",
    publishedAt: "2024-11-09T10:15:00Z",
  },
  {
    source: "Sky News",
    headline: "From Swansea to Sunderland: the towns that turned to Reform",
    url: "https://news.sky.com/story/reform-uk-towns-2024",
    publishedAt: "2024-11-10T06:00:00Z",
  },
];
// hmm
// hmm
// works

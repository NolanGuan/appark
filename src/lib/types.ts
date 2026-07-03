export type Store = "ios" | "google-play";

export type AppCategory =
  | "Business"
  | "Education"
  | "Entertainment"
  | "Finance"
  | "Games"
  | "Health & Fitness"
  | "Photo & Video"
  | "Productivity"
  | "Social"
  | "Utilities";

export type TimeRange = "7D" | "30D" | "90D" | "1Y";

export type AppIconTone =
  | "teal"
  | "blue"
  | "green"
  | "amber"
  | "rose"
  | "violet"
  | "slate";

export type AppIcon = {
  label: string;
  tone: AppIconTone;
};

export type AppSummary = {
  id: string;
  slug: string;
  name: string;
  publisherId: string;
  publisherSlug: string;
  publisherName: string;
  category: AppCategory;
  country: string;
  store: Store;
  icon: AppIcon;
  downloads: number;
  revenue: number;
  rank: number;
  rankChange: number;
  growth: number;
  revenueGrowth: number;
  rating: number;
  sdkCount: number;
  monitored: boolean;
  releaseStatus: "live" | "rising" | "pre-order";
};

export type AppDetail = AppSummary & {
  description: string;
  launchDate: string;
  markets: number;
  keywords: string[];
  sdkSignals: string[];
  screenshots: string[];
  retention: number;
  monetizationModel: "subscription" | "iap" | "ads" | "paid" | "hybrid";
  similarAppIds: string[];
};

export type PublisherSummary = {
  id: string;
  slug: string;
  name: string;
  hq: string;
  apps: number;
  downloads: number;
  revenue: number;
  topCategories: AppCategory[];
  topAppIds: string[];
  growth: number;
};

export type ChartEntry = {
  date: string;
  downloads: number;
  revenue: number;
  rankMovers: number;
};

export type MetricSeries = {
  label: string;
  unit: "count" | "currency" | "rank";
  points: ChartEntry[];
};

export type ComparisonSet = {
  id: string;
  apps: AppSummary[];
  createdAt: string;
  notes: string;
};

export type WatchlistItem = {
  id: string;
  appId: string;
  app: AppSummary;
  market: string;
  lastSignal: string;
  risk: "low" | "medium" | "high";
};

export type AlertRule = {
  id: string;
  name: string;
  metric: "rank" | "downloads" | "revenue" | "rating";
  condition: string;
  appIds: string[];
  enabled: boolean;
};

export type SavedView = {
  id: string;
  name: string;
  description: string;
  filters: {
    store: Store | "all";
    country: string;
    category: AppCategory | "All Categories";
    timeRange: TimeRange;
  };
};

export type ExportJob = {
  id: string;
  format: "csv" | "xlsx";
  status: "queued" | "ready";
  requestedAt: string;
  url: string;
};

export type DashboardSnapshot = {
  updatedAt: string;
  kpis: {
    downloads: number;
    revenue: number;
    rankMovers: number;
    monitoredApps: number;
  };
  series: ChartEntry[];
  apps: AppSummary[];
  competitors: AppSummary[];
  watchlist: WatchlistItem[];
  alerts: AlertRule[];
  savedViews: SavedView[];
  comparison: ComparisonSet;
};

export type SearchResult = {
  apps: AppSummary[];
  publishers: PublisherSummary[];
  keywords: string[];
};

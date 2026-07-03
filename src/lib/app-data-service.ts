import {
  alerts,
  apps,
  comparison,
  dashboardSnapshot,
  publishers,
  series,
  watchlist,
} from "./mock-data";
import type {
  AlertRule,
  AppCategory,
  AppDetail,
  AppSummary,
  ChartEntry,
  ComparisonSet,
  DashboardSnapshot,
  ExportJob,
  PublisherSummary,
  SearchResult,
  Store,
  WatchlistItem,
} from "./types";

export type ChartFilters = {
  store?: Store | "all";
  country?: string;
  category?: AppCategory | "All Categories";
};

export interface AppDataService {
  getDashboardSnapshot(): Promise<DashboardSnapshot>;
  search(query: string): Promise<SearchResult>;
  listTopCharts(filters?: ChartFilters): Promise<AppSummary[]>;
  getAppBySlug(slug: string): Promise<AppDetail | null>;
  getAppById(id: string): Promise<AppDetail | null>;
  getPublisherBySlug(slug: string): Promise<PublisherSummary | null>;
  getPublisherById(id: string): Promise<PublisherSummary | null>;
  getTrendSeries(filters?: ChartFilters): Promise<ChartEntry[]>;
  createComparison(appIds: string[]): Promise<ComparisonSet>;
  listWatchlist(): Promise<WatchlistItem[]>;
  listAlerts(): Promise<AlertRule[]>;
  createExport(format: "csv" | "xlsx"): Promise<ExportJob>;
}

class MockAppDataService implements AppDataService {
  async getDashboardSnapshot() {
    return dashboardSnapshot;
  }

  async search(query: string) {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return {
        apps: apps.slice(0, 5),
        publishers: publishers.slice(0, 3),
        keywords: ["rank movers", "fitness subscriptions", "photo editor ai"],
      };
    }

    return {
      apps: apps.filter((app) =>
        [app.name, app.publisherName, app.category, app.country, ...app.keywords]
          .join(" ")
          .toLowerCase()
          .includes(normalized),
      ),
      publishers: publishers.filter((publisher) =>
        [publisher.name, publisher.hq, ...publisher.topCategories]
          .join(" ")
          .toLowerCase()
          .includes(normalized),
      ),
      keywords: ["rank movers", "pre-order games", "subscription growth"].filter(
        (keyword) => keyword.includes(normalized),
      ),
    };
  }

  async listTopCharts(filters: ChartFilters = {}) {
    const { store = "all", country = "Global", category = "All Categories" } = filters;

    return apps
      .filter((app) => (store === "all" ? true : app.store === store))
      .filter((app) => (country === "Global" ? true : app.country === country))
      .filter((app) =>
        category === "All Categories" ? true : app.category === category,
      )
      .sort((a, b) => a.rank - b.rank);
  }

  async getAppBySlug(slug: string) {
    return apps.find((app) => app.slug === slug) ?? null;
  }

  async getAppById(id: string) {
    return apps.find((app) => app.id === id) ?? null;
  }

  async getPublisherBySlug(slug: string) {
    return publishers.find((publisher) => publisher.slug === slug) ?? null;
  }

  async getPublisherById(id: string) {
    return publishers.find((publisher) => publisher.id === id) ?? null;
  }

  async getTrendSeries() {
    return series;
  }

  async createComparison(appIds: string[]) {
    const selectedApps = apps.filter((app) => appIds.includes(app.id)).slice(0, 4);

    return {
      ...comparison,
      id: `cmp_${selectedApps.map((app) => app.id.replace("app_", "")).join("_")}`,
      apps: selectedApps,
      createdAt: new Date().toISOString(),
    };
  }

  async listWatchlist() {
    return watchlist;
  }

  async listAlerts() {
    return alerts;
  }

  async createExport(format: "csv" | "xlsx") {
    return {
      id: `export_${Date.now()}`,
      format,
      status: "ready" as const,
      requestedAt: new Date().toISOString(),
      url: `/api/export?format=${format}`,
    };
  }
}

export function createAppDataService(): AppDataService {
  return new MockAppDataService();
}

export const appDataService = createAppDataService();

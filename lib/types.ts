export type Relevance = "High" | "Medium" | "Low";

export type Pulse = {
  slug: string;
  name: string;
  description: string | null;
  xListId: string | null;
  feedType: string | null;
  sortOrder: number | null;
  active: boolean;
  createdAt: string | null;
  signalCount: number;
};

export type ClusterRef = {
  slug: string;
  name: string;
};

export type Signal = {
  id: string;
  postId: string | null;
  pulseSlug: string | null;
  pulseName: string | null;
  title: string;
  synopsis: string | null;
  labAngle: string | null;
  signalType: string | null;
  relevance: Relevance | string | null;
  suggestedNextStep: string | null;
  primarySourceUrl: string | null;
  primarySourceStatus: string | null;
  entities: string | null;
  xUrl: string | null;
  alsoUrls: string[];
  rank: number | null;
  publishedAt: string | null;
  editionAt: string | null;
  firstSeenAt: string | null;
  authorHandle: string | null;
  authorName: string | null;
  clusters: ClusterRef[];
};

export type OpportunityCluster = {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  bottleneckSummary: string | null;
  targetBuyers: string | null;
  signalCount: number;
  priority: string | null;
  status: string | null;
  updatedAt: string | null;
  signals: Signal[];
};

export type WatchlistAccount = {
  id: number;
  handle: string;
  displayName: string | null;
  pulseSlug: string | null;
  pulseName: string | null;
  roleSummary: string | null;
  priorityTier: string | null;
  active: boolean;
  addedAt: string | null;
};

export type DashboardStats = {
  signalCount: number;
  clusterCount: number;
  watchlistCount: number;
  lastUpdated: string | null;
};

export type SignalFilters = {
  q?: string;
  pulse?: string;
  relevance?: string;
  signalType?: string;
  limit?: number;
};

export type ApiSignalItem = {
  id: string;
  title: string;
  synopsis: string | null;
  labAngle: string | null;
  signalType: string | null;
  relevance: string | null;
  suggestedNextStep: string | null;
  pulseSlug: string | null;
  pulseName: string | null;
  authorHandle: string | null;
  authorName: string | null;
  publishedAt: string | null;
  xUrl: string | null;
  primarySourceUrl: string | null;
  primarySourceStatus: string | null;
  entities: string | null;
  alsoUrls: string[];
  rank: number | null;
  clusters: ClusterRef[];
};

export type DataType = 'verified' | 'ai-inferred' | 'ai-generated';
export type Priority = 'high' | 'medium' | 'low';
export type Effort = 'low' | 'medium' | 'high';
export type Impact = 'low' | 'medium' | 'high';
export type Importance = 'critical' | 'high' | 'medium' | 'low';
export type PricingModel = 'free' | 'freemium' | 'paid' | 'enterprise' | 'usage-based';
export type AppStatus = 'idle' | 'analyzing-competitors' | 'analyzing-leads' | 'done' | 'error';
export type ActiveTab = 'analysis' | 'leads' | 'recommendations' | 'dashboard';

export interface AnalysisInput {
  productIdea: string;
  websiteUrl?: string;
  companyName?: string;
}

export interface PricingTier {
  name: string;
  price: string;
  features: string[];
}

export interface CompetitorPricing {
  model: PricingModel;
  startingPrice: string;
  monthlyPrice: number;
  tiers: PricingTier[];
}

export interface MarketPosition {
  x: number;
  y: number;
}

export interface Competitor {
  id: string;
  name: string;
  url: string;
  pricing: CompetitorPricing;
  features: string[];
  targetAudience: string;
  positioning: string;
  strengths: string[];
  weaknesses: string[];
  marketPosition: MarketPosition;
  confidenceScore: number;
  dataType: DataType;
}

export interface FeatureMatrixRow {
  feature: string;
  category: string;
  ourProduct: boolean;
  competitors: Record<string, boolean>;
  importance: Importance;
}

export interface Insight {
  title: string;
  description: string;
  confidenceScore: number;
}

export interface MarketInsights {
  opportunities: Insight[];
  threats: Insight[];
  trends: string[];
  marketSize: string;
}

export interface Recommendation {
  title: string;
  description: string;
  priority: Priority;
  effort: Effort;
  impact: Impact;
  reasoning: string;
  evidence: string[];
  confidenceScore: number;
}

export interface Recommendations {
  featuresToBuild: Recommendation[];
  competitiveAdvantages: Recommendation[];
  marketGaps: Recommendation[];
}

export interface ProductInfo {
  name: string;
  description: string;
  targetMarket: string;
  currentFeatures: string[];
  uniqueValue: string;
}

export interface ConfidenceInfo {
  overall: number;
  dataSource: DataType;
  caveats: string[];
}

export interface AnalysisResult {
  product: ProductInfo;
  competitors: Competitor[];
  featureMatrix: FeatureMatrixRow[];
  marketInsights: MarketInsights;
  recommendations: Recommendations;
  confidence: ConfidenceInfo;
  generatedAt: string;
}

export interface Lead {
  id: string;
  companyName: string;
  website: string;
  industry: string;
  employeeSize: string;
  location: string;
  contactPerson: string;
  jobTitle: string;
  linkedinUrl: string | null;
  estimatedEmail: string | null;
  confidenceScore: number;
  reasoning: string;
  dataType: DataType;
  additionalInfo: string;
}

export interface LeadsResult {
  leads: Lead[];
  totalFound: number;
  generatedAt: string;
}

export interface ApiError {
  error: string;
  code: string;
}

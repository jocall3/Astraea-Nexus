
// @google/genai types and app domain types
export enum View {
  Dashboard = 'Dashboard',
  PersonalFinance = 'PersonalFinance',
  CorporateFinance = 'CorporateFinance',
  Web3Hub = 'Web3Hub',
  MegaDashboard = 'MegaDashboard',
  AIAssistant = 'AIAssistant',
  Marketplace = 'Marketplace',
  Sustainability = 'Sustainability',
  FutureEconomy = 'FutureEconomy',
  DeveloperApiKeys = 'DeveloperApiKeys',
  Settings = 'Settings'
}

export type TransactionType = 'income' | 'expense' | 'transfer' | 'investment';

export interface Transaction {
  id: string;
  type: TransactionType;
  category: string;
  description: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface Asset {
  id: string;
  name: string;
  type: string;
  value: number;
  change24h: number;
  icon?: string;
}

export interface PortfolioAsset extends Asset {
  quantity: number;
  avgCost: number;
}

export interface BudgetCategory {
  id: string;
  name: string;
  limit: number;
  spent: number;
  color: string;
}

export interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: string;
  plan?: AIGoalPlan | null;
}

export interface AIGoalPlan {
  feasibilitySummary: string;
  monthlyContribution: number;
  steps: string[];
}

export interface Subscription {
  id: string;
  name: string;
  cost: number;
  period: 'monthly' | 'yearly';
  nextBilling: string;
  category: string;
}

export interface UpcomingBill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  status: 'unpaid' | 'scheduled' | 'paid';
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  saved: number;
}

export interface GamificationState {
  level: number;
  xp: number;
  nextLevelXp: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface RewardPoints {
  balance: number;
  tier: 'Silver' | 'Gold' | 'Platinum' | 'Visionary';
}

export interface RewardItem {
  id: string;
  name: string;
  cost: number;
  description: string;
  imageUrl: string;
}

export interface CreditScore {
  score: number;
  lastUpdated: string;
  provider: string;
  history: { date: string; score: number }[];
}

export interface CreditFactor {
  name: string;
  impact: 'High' | 'Medium' | 'Low';
  status: 'Positive' | 'Neutral' | 'Negative';
  description: string;
}

export type IllusionType = 'none' | 'quantum' | 'neon-pulse' | 'cyber-grid';

export interface AIInsight {
  id: string;
  title: string;
  content: string;
  type: 'opportunity' | 'warning' | 'tip';
  priority: 'high' | 'medium' | 'low';
}

export interface MarketplaceProduct {
  id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  aiJustification: string;
}

export interface DynamicKpi {
  id: string;
  label: string;
  value: string | number;
  trend: 'up' | 'down' | 'neutral';
  color: string;
}

export interface NexusNode {
  id: string;
  label: string;
  type: string;
  value: number;
  color: string;
}

export interface NexusLink {
  source: string;
  target: string;
  relationship: string;
}

export interface NexusGraphData {
  nodes: NexusNode[];
  links: NexusLink[];
}

export interface CryptoAsset extends Asset {
  symbol: string;
  walletAddress: string;
}

export interface NFTAsset {
  id: string;
  name: string;
  imageUrl: string;
  contractAddress: string;
}

export interface PaymentOperation {
  id: string;
  type: string;
  amount: number;
  recipient: string;
  timestamp: string;
}

export interface VirtualCard {
  cardNumber: string;
  cvv: string;
  expiry: string;
  holderName: string;
}

export interface CorporateCard {
  id: string;
  holder: string;
  last4: string;
  limit: number;
  spent: number;
  frozen: boolean;
  controls: CorporateCardControls;
}

export interface CorporateCardControls {
  dailyLimit: number;
  categories: string[];
  geos: string[];
}

export interface CorporateTransaction extends Transaction {
  employeeId: string;
  cardId: string;
}

export interface PaymentOrder {
  id: string;
  amount: number;
  currency: string;
  recipient: string;
  status: PaymentOrderStatus;
  createdAt: string;
}

export type PaymentOrderStatus = 'Draft' | 'Pending Approval' | 'Processing' | 'Completed' | 'Rejected';

export interface Invoice {
  id: string;
  vendor: string;
  amount: number;
  dueDate: string;
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue';
}

export interface ComplianceCase {
  id: string;
  type: string;
  status: 'Open' | 'Under Review' | 'Closed';
  riskLevel: 'Low' | 'Medium' | 'High';
}

export interface FinancialAnomaly {
  id: string;
  type: string;
  amount: number;
  description: string;
  status: AnomalyStatus;
}

export type AnomalyStatus = 'Flagged' | 'Investigating' | 'Dismissed' | 'Confirmed';

export interface Counterparty {
  id: string;
  name: string;
  country: string;
  riskScore: number;
}

export interface PayRun {
  id: string;
  date: string;
  totalEmployees: number;
  totalAmount: number;
  status: 'Pending' | 'Processed';
}

export interface Project {
  id: string;
  name: string;
  budget: number;
  spent: number;
  status: 'In Progress' | 'Completed' | 'On Hold';
}

export interface Course {
  id: string;
  title: string;
  category: string;
  progress: number;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
}

export interface AccessLog {
  id: string;
  timestamp: string;
  userId: string;
  action: string;
  ip: string;
}

export interface FraudCase {
  id: string;
  timestamp: string;
  amount: number;
  probability: number;
  status: 'Flagged' | 'Under Investigation' | 'Resolved' | 'Fraud Confirmed';
}

export interface MLModel {
  id: string;
  name: string;
  type: string;
  accuracy: number;
  status: 'Production' | 'Training' | 'Deprecated';
}

export interface LoanApplication {
  id: string;
  applicant: string;
  amount: number;
  status: 'Submitted' | 'Reviewing' | 'Approved' | 'Denied';
}

export interface MortgageAsset extends Asset {
  propertyAddress: string;
  interestRate: number;
}

export interface ThreatIntelBrief {
  id: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  summary: string;
}

export interface InsuranceClaim {
  id: string;
  policyId: string;
  amount: number;
  status: 'Submitted' | 'Processing' | 'Paid' | 'Rejected';
}

export interface RiskProfile {
  category: string;
  score: number;
  status: 'Stable' | 'Volatile' | 'At Risk';
}

export interface DataSet {
  id: string;
  name: string;
  type: string;
  size: string;
}

export interface DataLakeStat {
  storageType: string;
  used: string;
  capacity: string;
}

export interface LinkedAccount {
  id: string;
  institution: string;
  accountType: string;
  balance: number;
  lastSync: string;
}

export interface MarketMover {
  symbol: string;
  price: number;
  change: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: string;
}

export interface APIStatus {
  service: string;
  status: 'Operational' | 'Degraded' | 'Down';
  latency: string;
}

// --- MISSING TYPE DEFINITIONS FOR MOCK DATA AND STATE ---
export interface SalesDeal { id: string; name: string; value: number; status: string; }
export interface MarketingCampaign { id: string; name: string; budget: number; status: string; }
export interface GrowthMetric { id: string; name: string; value: number; }
export interface Competitor { id: string; name: string; marketShare: number; }
export interface Benchmark { id: string; name: string; value: number; }
export interface License { id: string; type: string; status: string; }
export interface Disclosure { id: string; title: string; date: string; }
export interface LegalDoc { id: string; title: string; type: string; }
export interface SandboxExperiment { id: string; name: string; status: string; }
export interface ConsentRecord { id: string; userId: string; status: boolean; }
export interface ContainerImage { id: string; name: string; tag: string; }
export interface ApiUsage { id: string; apiName: string; count: number; }
export interface Incident { id: string; type: string; severity: string; status: string; }
export interface BackupJob { id: string; status: string; lastRun: string; }

// --- NEW EXPANSION TYPES STUBS ---
export interface RealEstateAsset extends Asset { propertyType: string; }
export interface LoanAccount { id: string; amount: number; balance: number; status: string; }
export interface InsurancePolicy { id: string; type: string; premium: number; claims: any[]; }
export interface TaxFiling { id: string; year: number; status: string; reportUrl: string; calculatedAmount: number; }
export interface EstatePlan { id: string; willStored: boolean; executors: string[]; }
export interface MicroLoan { id: string; amount: number; repaidAmount: number; status: string; }
export interface FamilyBudget { id: string; name: string; members: string[]; spent: number; limit: number; }
export interface ScenarioAnalysis { id: string; name: string; config: any; result: any; date: string; }
export interface AdvancedInvestment extends Asset { strategy: string; }
export interface AlgorithmicStrategy { id: string; name: string; status: string; }
export interface ESGScore { id: string; assetId: string; environmental: number; social: number; governance: number; date: string; }
export interface AlternativeAsset extends Asset { liquidity: string; }
export interface MarketSentiment { id: string; score: number; analysis: string; timestamp: string; }
export interface AIModelPerformance { id: string; modelId: string; accuracyImprovement: number; optimizationStatus: string; }
export interface DataStreamAnomaly { id: string; streamName: string; type: string; timestamp: string; severity: string; }
export interface EthicalAIGuideline { id: string; title: string; version: string; }
export interface BiasDetectionReport { id: string; modelId: string; metrics: any; recommendations: string[]; timestamp: string; }
export interface FairnessMetric { id: string; metricName: string; value: number; }
export interface ExplainabilityReport { id: string; modelId: string; insightId: string; explanation: string; featureImportance: any; timestamp: string; }
export interface FinancialModelAudit { id: string; modelId: string; findings: string; recommendations: string[]; status: string; timestamp: string; }
export interface ModelDriftAlert { id: string; modelId: string; driftScore: number; timestamp: string; }
export interface SyntheticDataConfig { id: string; targetTable: string; rowCount: number; status: string; downloadLink?: string; }
export interface FederatedLearningRound { id: string; config: any; status: string; modelUpdateApplied: boolean; timestamp: string; }
export interface AIAssistantLog { id: string; command: string; response: string; timestamp: string; }
export interface TreasuryForecast { id: string; period: string; cashInflow: number; cashOutflow: number; netPosition: number; timestamp: string; }
export interface SupplyChainInvoice extends Invoice { supplierId: string; }
export interface RegulatoryAlert { id: string; region: string; type: string; description: string; severity: string; timestamp: string; }
export interface GlobalPayrollRun { id: string; region: string; totalAmount: number; status: string; }
export interface ExpenseReport { id: string; employeeId: string; amount: number; status: string; }
export interface VendorContract { id: string; vendorName: string; status: string; lastReviewDate: string; }
export interface RevenueForecast { id: string; period: string; projectedRevenue: number; confidence: number; timestamp: string; }
export interface AuditLog { id: string; userId: string; action: string; timestamp: string; details: string; }
export interface ComplianceRule { id: string; name: string; description: string; }
export interface DataRetentionPolicy { id: string; dataType: string; retentionPeriod: string; }
export interface HRPolicy { id: string; title: string; content: string; }
export interface RecruitmentPipeline { id: string; position: string; candidatesCount: number; }
export interface OnboardingFlow { id: string; employeeName: string; progress: number; }
export interface OffboardingChecklist { id: string; employeeId: string; status: string; }
export interface CRMLead { id: string; companyName: string; potentialValue: number; }
export interface CRMContact { id: string; name: string; email: string; }
export interface ERPDocument { id: string; type: string; source: string; }
export interface LegalCase { id: string; title: string; status: string; }
export interface GrantApplication { id: string; name: string; amount: number; status: string; }
export interface IoTDevice { id: string; name: string; type: string; status: string; }
export interface PredictiveMaintenanceAlert { id: string; deviceId: string; type: string; probability: number; }
export interface EnergyConsumptionData { id: string; assetId: string; kwh: number; timestamp: string; }
export interface SupplyChainProvenance { id: string; productId: string; events: string[]; }
export interface GeospatialAsset { id: string; location: string; type: string; coordinates: [number, number]; }
export interface WeatherImpactAssessment { id: string; location: string; impactScore: number; forecast: string; timestamp: string; }
export interface DisasterRecoveryPlan { id: string; name: string; status: string; activationDate?: string; }
export interface CyberSecurityThreat { id: string; type: string; source: string; status: string; }
export interface VulnerabilityScanResult { id: string; target: string; vulnerabilitiesFound: number; severity: string; reportUrl: string; timestamp: string; }
export interface PenetrationTestReport { id: string; scope: string; status: string; timestamp: string; }
export interface SecurityAuditLog { id: string; event: string; userId: string; ipAddress: string; timestamp: string; }
export interface ComplianceDashboard { id: string; name: string; status: string; complianceScore: number; violations: number; timestamp: string; }
export interface RegulatoryDeadline { id: string; description: string; date: string; }
export interface LegalHold { id: string; caseId: string; scope: string; status: string; timestamp: string; }
export interface DiscoveryRequest { id: string; requestId: string; caseId: string; status: string; responseDate?: string; }
export interface LegalResearchResult { id: string; query: string; summary: string; relevantCases: string[]; timestamp: string; }
export interface PatentApplication { id: string; title: string; status: string; }
export interface TrademarkRegistration { id: string; name: string; status: string; }
export interface CopyrightAsset { id: string; name: string; status: string; }
export interface PrivacyPolicyVersion { id: string; version: string; publishDate: string; content: string; }
export interface DataProcessingAgreement { id: string; parties: string[]; documentUrl: string; timestamp: string; }
export interface ConsentFormTemplate { id: string; name: string; fields: string[]; }
export interface PersonalDataRequest { id: string; userId: string; type: string; status: string; completionDate?: string; }
export interface GlobalTaxTreaty { id: string; countries: string[]; type: string; effectiveDate: string; }
export interface JurisdictionProfile { id: string; countryCode: string; regulatoryBodies: string[]; commonLaws: string[]; }
export interface LocalizedContent { id: string; originalContentId: string; language: string; content: string; timestamp: string; }
export interface GovernmentContract { id: string; agency: string; amount: number; status: string; }
export interface PublicKeyInfrastructure { id: string; config: any; status: string; timestamp: string; }
export interface DigitalVotingSystem { id: string; name: string; monitoringStatus: string; lastCheck: string; }
export interface TokenizedIdentity { id: string; userId: string; tokenAddress: string; timestamp: string; }
export interface BiometricProfile { id: string; userId: string; type: string; dataHash: string; enrollmentDate: string; }
export interface QuantumKey { id: string; keyMaterial: string; timestamp: string; }
export interface ZeroKnowledgeProof { id: string; proof: string; statement: string; timestamp: string; }
export interface DigitalIdentity { id: string; did: string; provider: string; }
export interface DigitalTwinModel { id: string; assetId: string; modelConfig: any; status: string; lastSync: string; }
export interface HomomorphicEncryptedData { id: string; originalHash: string; encryptedData: string; timestamp: string; }
export interface PostQuantumCryptoStatus { id: string; status: string; recommendedAlgorithms: string[]; timestamp: string; }
export interface QuantumSimulationResult { id: string; config: any; resultData: any; runtime: number; timestamp: string; }
export interface AIAgent { id: string; name: string; purpose: string; status: string; }
export interface LegalAIReview { id: string; documentId: string; findings: string; riskLevel: string; timestamp: string; }
export interface ARVRFinancialScene { id: string; config: any; sceneUrl: string; timestamp: string; }
export interface APIGatewayRoute { id: string; endpoint: string; targetService: string; }
export interface CloudResource { id: string; name: string; type: string; costReduction: number; timestamp: string; }
export interface SecurityIncident { id: string; type: string; status: string; resolutionDate?: string; }
export interface CICDPipeline { id: string; name: string; status: string; lastRun: string; }
export interface FeatureFlag { id: string; name: string; enabled: boolean; }
export interface SystemHealthMetric { id: string; component: string; status: string; latency: number; timestamp: string; }
export interface ResourceUtilization { id: string; resource: string; percentage: number; timestamp: string; }
export interface ServiceLevelAgreement { id: string; service: string; uptimeTarget: number; }
export interface ErrorRateTrend { id: string; date: string; errorRate: number; timestamp: string; }
export interface LatencyReport { id: string; averageLatencyMs: number; maxLatencyMs: number; timestamp: string; }
export interface ThroughputMetric { id: string; requestsPerSecond: number; timestamp: string; }
export interface CostOptimizationReport { id: string; period: string; savingsIdentified: number; recommendations: string[]; timestamp: string; }
export interface BlockchainTransaction { id: string; txHash: string; status: string; chain: string; }
export interface SmartContract { id: string; address: string; codeHash: string; status: string; }
export interface WalletConnectSession { id: string; dappUrl: string; status: string; timestamp: string; }
export interface Web3GasPrice { id: string; fast: number; standard: number; slow: number; timestamp: string; }
export interface DEXSwap { id: string; pair: string; amount: number; status: string; }
export interface BridgeTransaction { id: string; fromChain: string; toChain: string; amount: number; status: string; }
export interface DecentralizedID { id: string; did: string; publicKey: string; timestamp: string; }
export interface NFTCollection { id: string; name: string; symbol: string; contractAddress: string; }
export interface AssetTokenizationRecord { id: string; assetId: string; tokenAddress: string; timestamp: string; }
export interface MetaverseIdentity { id: string; userId: string; avatarConfig: any; timestamp: string; }
export interface DecentralizedStorageFile { id: string; fileName: string; ipfsHash: string; storageProvider: string; timestamp: string; }
export interface IPFSHash { id: string; hash: string; content?: any; }
export interface Web3Domain { id: string; name: string; resolverAddress: string; timestamp: string; }
export interface WalletActivityLog { id: string; walletAddress: string; activity: string; timestamp: string; }
export interface SmartContractInteraction { id: string; contractAddress: string; method: string; status: string; }
export interface GasFeePrediction { id: string; baseFee: number; priorityFee: number; timestamp: string; }
export interface Layer2Solution { id: string; name: string; status: string; timestamp: string; }
export interface RollupStatus { id: string; rollupId: string; latestBlock: number; transactionThroughput: number; timestamp: string; }
export interface OracleFeed { id: string; name: string; status: string; lastUpdate: string; }
export interface TokenomicsModel { id: string; config: any; simulationResult: any; timestamp: string; }
export interface StakingPool { id: string; asset: string; stakedAmount: number; apr: number; timestamp: string; }
export interface LiquidityPool { id: string; tokenA: string; tokenB: string; providedAmountA: number; providedAmountB: number; timestamp: string; }
export interface YieldFarmingStrategy { id: string; name: string; poolId: string; status: string; }
export interface InsuranceProtocolClaim { id: string; protocol: string; amount: number; status: string; }
export interface DecentralizedExchangeOrder { id: string; pair: string; side: 'buy' | 'sell'; status: string; }
export interface CrossChainBridge { id: string; bridgeProvider: string; amount: number; status: string; }
export interface InteroperabilityStandard { id: string; name: string; status: string; timestamp: string; }
export interface IdentityVerificationProvider { id: string; name: string; status: string; timestamp: string; }
export interface ReputationScore { id: string; entityId: string; score: number; timestamp: string; }
export interface VerifiableCredential { id: string; type: string; holder: string; issuedDate: string; }
export interface DIDDocument { id: string; did: string; publishedDate: string; }
export interface KeyManagementSystem { id: string; config: any; status: string; timestamp: string; }
export interface HardwareWalletIntegration { id: string; device: string; status: string; timestamp: string; }
export interface MultiSigWalletConfig { id: string; address: string; owners: string[]; }
export interface SocialRecoveryMethod { id: string; type: string; guardians: string[]; }
export interface SelfSovereignIdentityFlow { id: string; config: any; status: string; timestamp: string; }
export interface DataPortabilityRequest { id: string; userId: string; status: string; completionDate?: string; }
export interface PersonalDataVault { id: string; userId: string; storageUrl: string; timestamp: string; }
export interface DataMonetizationOptIn { id: string; userId: string; optInStatus: boolean; timestamp: string; }
export interface CarbonFootprintReport { id: string; scope: string; footprintValue: number; unit: string; timestamp: string; }
export interface SDGImpactProject { id: string; name: string; sdg: string; investment: number; impactMetrics: any; timestamp: string; }
export interface ImpactReport { id: string; period: string; totalImpactScore: number; summary: string; timestamp: string; }
export interface CarbonCredit { id: string; amount: number; type: string; unit: string; purchaseDate: string; }
export interface RenewableEnergyCertificate { id: string; amount: number; unit: string; redeemedDate?: string; }
export interface EnergyEfficiencyScore { id: string; assetId: string; score: number; recommendations: string[]; timestamp: string; }
export interface SustainableCodingPractice { id: string; practiceName: string; }
export interface GreenITReport { id: string; scope: string; energySavings: number; carbonReduction: number; timestamp: string; }
export interface CircularEconomyMetric { id: string; metricName: string; value: number; }
export interface RecyclingProgram { id: string; name: string; type: string; }
export interface WasteReductionTarget { id: string; targetName: string; percentage: number; }
export interface EthicalSupplyChainAudit { id: string; supplierId: string; findings: string; rating: string; timestamp: string; }
export interface LaborPracticeReport { id: string; region: string; complianceScore: number; timestamp: string; }
export interface DiversityInclusionMetric { id: string; department: string; ratio: number; }
export interface SocialImpactScore { id: string; entityId: string; score: number; timestamp: string; }
export interface CommunityInvestment { id: string; project: string; amount: number; }
export interface VolunteerHours { id: string; activity: string; hours: number; }
export interface PhilanthropicDonation { id: string; organization: string; amount: number; }
export interface GrantFunding { id: string; project: string; amount: number; status: string; }
export interface ImpactInvestmentFund { id: string; fundName: string; totalAUM: number; }
export interface MicrofinanceInitiative { id: string; region: string; totalLoansIssued: number; }
export interface SocialEnterpriseKPI { id: string; metric: string; value: number; }
export interface NonProfitGovernance { id: string; boardMembers: string[]; }
export interface FundraisingCampaign { id: string; name: string; raisedAmount: number; goal: number; }
export interface DonorRelationManagement { id: string; donorName: string; lastInteraction: string; }
export interface EndowmentFund { id: string; name: string; amount: number; }
export interface ScholarshipProgram { id: string; name: string; awardedAmount: number; }
export interface ResearchGrant { id: string; field: string; status: string; }
export interface PublicFundingApplication { id: string; project: string; status: string; }
export interface PoliticalLobbyingSpend { id: string; issue: string; amount: number; }
export interface RegulatoryAdvocacy { id: string; issue: string; activity: string; }
export interface PolicyImpactAnalysis { id: string; policyName: string; impactScore: number; timestamp: string; }
export interface SmartCityInvestment { id: string; city: string; amount: number; }
export interface InfrastructureProject { id: string; name: string; status: string; }
export interface PublicPrivatePartnership { id: string; project: string; partners: string[]; }
export interface SocialImpactBond { id: string; name: string; investment: number; }
export interface GreenBond { id: string; name: string; amount: number; }
export interface MicrogridInvestment { id: string; location: string; investment: number; }
export interface MultiCurrencyAccount { id: string; currency: string; balance: number; }
export interface FXHedge { id: string; pair: string; amount: number; status: string; }
export interface PlanetaryResourceTracker { id: string; resource: string; quantity: number; location: string; timestamp: string; }
export interface SpaceEconomyInvestment { id: string; company: string; amount: number; }
export interface AsteroidMiningClaim { id: string; asteroidId: string; status: string; }
export interface LunarRealEstateDeed { id: string; plotId: string; owner: string; }
export interface OrbitalDebrisTracker { id: string; count: number; riskLevel: string; timestamp: string; }
export interface SpaceTravelInsurance { id: string; tripId: string; status: string; }
export interface AlienContactProtocolFunding { id: string; agency: string; amount: number; }
export interface FinancialEducationModule { id: string; title: string; status: string; completionDate?: string; }
export interface SocialFinanceChallenge { id: string; name: string; participants: string[]; status: string; }
export interface BehavioralNudge { id: string; type: string; effect: string; timestamp: string; }
export interface SubscriptionUsage { id: string; subId: string; usageMetric: string; }
export interface SubscriptionTier { id: string; name: string; current: boolean; price: number; }
export interface CustomReport { id: string; configId: string; reportUrl: string; timestamp: string; }
export interface BIReportConfig { id: string; name: string; queries: string[]; }
export interface RiskAssessment { id: string; entityId: string; score: string; mitigationPlan: string; timestamp: string; }
export interface PlaidWebhook { id: string; type: string; payload: any; }

export type QuantumWeaverState = any;
export type AIPlan = any;
export type AIQuestion = any;
export type WeaverStage = any;

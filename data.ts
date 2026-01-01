
import { 
  Transaction, Asset, PortfolioAsset, BudgetCategory, FinancialGoal, 
  Subscription, UpcomingBill, SavingsGoal, GamificationState, RewardPoints, 
  RewardItem, CreditScore, CreditFactor, AIInsight, MarketplaceProduct, 
  CryptoAsset, LinkedAccount, CorporateCard, CorporateTransaction, 
  PaymentOrder, Invoice, ComplianceCase, FinancialAnomaly, Counterparty, 
  PayRun, Project, Course, Employee, MarketMover, Notification, APIStatus,
  AccessLog, FraudCase, MLModel, LoanApplication, MortgageAsset, ThreatIntelBrief,
  InsuranceClaim, RiskProfile, DataSet, DataLakeStat, SalesDeal, MarketingCampaign,
  GrowthMetric, Competitor, Benchmark, License, Disclosure, LegalDoc, 
  SandboxExperiment, ConsentRecord, ContainerImage, ApiUsage, Incident, BackupJob,
  RealEstateAsset, LoanAccount, InsurancePolicy, TaxFiling, MicroLoan, FamilyBudget,
  ScenarioAnalysis, AdvancedInvestment, AlgorithmicStrategy, ESGScore, AlternativeAsset,
  AIModelPerformance, DataStreamAnomaly, EthicalAIGuideline, BiasDetectionReport,
  FairnessMetric, ExplainabilityReport, FinancialModelAudit, ModelDriftAlert,
  SyntheticDataConfig, FederatedLearningRound, AIAssistantLog, TreasuryForecast,
  SupplyChainInvoice, RegulatoryAlert, GlobalPayrollRun, ExpenseReport,
  VendorContract, RevenueForecast, AuditLog, ComplianceRule, DataRetentionPolicy,
  HRPolicy, RecruitmentPipeline, OnboardingFlow, OffboardingChecklist, CRMLead,
  CRMContact, ERPDocument, LegalCase, GrantApplication, IoTDevice,
  PredictiveMaintenanceAlert, EnergyConsumptionData, SupplyChainProvenance,
  GeospatialAsset, WeatherImpactAssessment, DisasterRecoveryPlan,
  CyberSecurityThreat, VulnerabilityScanResult, PenetrationTestReport,
  SecurityAuditLog, ComplianceDashboard, RegulatoryDeadline, LegalHold,
  DiscoveryRequest, LegalResearchResult, PatentApplication, TrademarkRegistration,
  CopyrightAsset, PrivacyPolicyVersion, DataProcessingAgreement,
  ConsentFormTemplate, PersonalDataRequest, GlobalTaxTreaty, JurisdictionProfile,
  LocalizedContent, GovernmentContract, PublicKeyInfrastructure, DigitalVotingSystem,
  TokenizedIdentity, BiometricProfile, QuantumKey, ZeroKnowledgeProof,
  DigitalIdentity, DigitalTwinModel, HomomorphicEncryptedData, PostQuantumCryptoStatus,
  QuantumSimulationResult, AIAgent, LegalAIReview, ARVRFinancialScene,
  APIGatewayRoute, CloudResource, SecurityIncident, CICDPipeline, FeatureFlag,
  SystemHealthMetric, ResourceUtilization, ServiceLevelAgreement, ErrorRateTrend,
  LatencyReport, ThroughputMetric, CostOptimizationReport, BlockchainTransaction,
  SmartContract, WalletConnectSession, DEXSwap, BridgeTransaction, DecentralizedID,
  NFTCollection, AssetTokenizationRecord, MetaverseIdentity, DecentralizedStorageFile,
  IPFSHash, Web3Domain, WalletActivityLog, SmartContractInteraction, Layer2Solution,
  RollupStatus, OracleFeed, TokenomicsModel, StakingPool, LiquidityPool,
  YieldFarmingStrategy, InsuranceProtocolClaim, DecentralizedExchangeOrder,
  CrossChainBridge, InteroperabilityStandard, IdentityVerificationProvider,
  ReputationScore, VerifiableCredential, DIDDocument, KeyManagementSystem,
  HardwareWalletIntegration, MultiSigWalletConfig, SocialRecoveryMethod,
  SelfSovereignIdentityFlow, DataPortabilityRequest, PersonalDataVault,
  DataMonetizationOptIn, CarbonFootprintReport, SDGImpactProject, ImpactReport,
  CarbonCredit, RenewableEnergyCertificate, EnergyEfficiencyScore,
  SustainableCodingPractice, GreenITReport, CircularEconomyMetric,
  RecyclingProgram, WasteReductionTarget, EthicalSupplyChainAudit,
  LaborPracticeReport, DiversityInclusionMetric, SocialImpactScore,
  CommunityInvestment, VolunteerHours, PhilanthropicDonation, GrantFunding,
  ImpactInvestmentFund, MicrofinanceInitiative, SocialEnterpriseKPI,
  NonProfitGovernance, FundraisingCampaign, DonorRelationManagement,
  EndowmentFund, ScholarshipProgram, ResearchGrant, PublicFundingApplication,
  PoliticalLobbyingSpend, RegulatoryAdvocacy, PolicyImpactAnalysis,
  SmartCityInvestment, InfrastructureProject, PublicPrivatePartnership,
  SocialImpactBond, MicrogridInvestment, MultiCurrencyAccount,
  FXHedge, SpaceEconomyInvestment, AsteroidMiningClaim,
  LunarRealEstateDeed, SpaceTravelInsurance,
  AlienContactProtocolFunding, FinancialEducationModule, SocialFinanceChallenge,
  BehavioralNudge, SubscriptionUsage, SubscriptionTier, CustomReport,
  BIReportConfig, RiskAssessment, PlaidWebhook
} from './types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'tx1', type: 'expense', category: 'Dining', description: 'Quantum Cafe', amount: 45.50, date: '2024-05-15', status: 'completed' },
  { id: 'tx2', type: 'income', category: 'Salary', description: 'Visionary Tech Corp', amount: 8500.00, date: '2024-05-01', status: 'completed' },
  { id: 'tx3', type: 'expense', category: 'Investments', description: 'ETH Purchase', amount: 1200.00, date: '2024-05-12', status: 'completed' },
  { id: 'tx4', type: 'expense', category: 'Shopping', description: 'Meta Wearables', amount: 299.99, date: '2024-05-10', status: 'completed' },
  { id: 'tx5', type: 'transfer', category: 'Savings', description: 'Auto-Sweep', amount: 500.00, date: '2024-05-05', status: 'completed' }
];

export const MOCK_ASSETS: Asset[] = [
  { id: 'a1', name: 'Brokerage', type: 'Investment', value: 125000, change24h: 1.2 },
  { id: 'a2', name: 'Main Savings', type: 'Cash', value: 45000, change24h: 0.1 },
  { id: 'a3', name: 'Real Estate Fund', type: 'Alternative', value: 85000, change24h: 0.5 }
];

export const MOCK_PORTFOLIO_ASSETS: PortfolioAsset[] = [
  { id: 'pa1', name: 'NVDA', type: 'Stock', value: 45000, change24h: 3.5, quantity: 45, avgCost: 850 },
  { id: 'pa2', name: 'BTC', type: 'Crypto', value: 65000, change24h: -1.2, quantity: 1, avgCost: 45000 },
  { id: 'pa3', name: 'VOO', type: 'ETF', value: 25000, change24h: 0.8, quantity: 50, avgCost: 420 }
];

export const MOCK_BUDGETS: BudgetCategory[] = [
  { id: 'b1', name: 'Dining', limit: 1000, spent: 450, color: '#f87171' },
  { id: 'b2', name: 'Housing', limit: 3000, spent: 3000, color: '#60a5fa' },
  { id: 'b3', name: 'Entertainment', limit: 500, spent: 120, color: '#c084fc' }
];

export const MOCK_FINANCIAL_GOALS: FinancialGoal[] = [
  { id: 'g1', name: 'Lunar Colony Home', targetAmount: 500000, currentAmount: 125000, deadline: '2030-12-31', category: 'Housing' },
  { id: 'g2', name: 'Retirement Nexus', targetAmount: 2000000, currentAmount: 450000, deadline: '2045-01-01', category: 'Retirement' }
];

export const MOCK_SUBSCRIPTIONS: Subscription[] = [
  { id: 's1', name: 'Astraea Premium', cost: 29.99, period: 'monthly', nextBilling: '2024-06-01', category: 'Utilities' },
  { id: 's2', name: 'Neural Link Plus', cost: 199.00, period: 'yearly', nextBilling: '2025-01-15', category: 'Health' }
];

export const MOCK_UPCOMING_BILLS: UpcomingBill[] = [
  { id: 'ub1', name: 'Cyber Policy', amount: 150.00, dueDate: '2024-05-25', status: 'unpaid' },
  { id: 'ub2', name: 'Data Grid Rent', amount: 85.00, dueDate: '2024-05-20', status: 'scheduled' }
];

export const MOCK_SAVINGS_GOALS: SavingsGoal[] = [
  { id: 'sg1', name: 'Emergency Vault', target: 50000, saved: 45000 }
];

export const MOCK_GAMIFICATION: GamificationState = {
  level: 42,
  xp: 4500,
  nextLevelXp: 5000,
  badges: [
    { id: 'badge1', name: 'Early Visionary', description: 'Joined Astraea in the alpha stage', icon: '🚀' },
    { id: 'badge2', name: 'Wealth Weaver', description: 'Saved more than 25% of monthly income for 6 months', icon: '💎' }
  ]
};

export const MOCK_REWARD_POINTS: RewardPoints = { balance: 12500, tier: 'Platinum' };

export const MOCK_REWARD_ITEMS: RewardItem[] = [
  { id: 'ri1', name: 'NFT Avatar Frame', cost: 5000, description: 'Exclusive holographic border', imageUrl: 'https://picsum.photos/200/200?random=1' },
  { id: 'ri2', name: 'Zero Gas Pass', cost: 10000, description: 'Next 3 trades on DEX are gas-free', imageUrl: 'https://picsum.photos/200/200?random=2' }
];

export const MOCK_CREDIT_SCORE: CreditScore = {
  score: 815,
  lastUpdated: '2024-05-14',
  provider: 'Visionary Score',
  history: [
    { date: '2024-01', score: 790 },
    { date: '2024-02', score: 795 },
    { date: '2024-03', score: 805 },
    { date: '2024-04', score: 812 },
    { date: '2024-05', score: 815 }
  ]
};

export const MOCK_CREDIT_FACTORS: CreditFactor[] = [
  { name: 'On-time Payments', impact: 'High', status: 'Positive', description: '100% of your payments have been on time.' },
  { name: 'Utilization', impact: 'High', status: 'Positive', description: 'Your credit usage is under 10%.' }
];

export const MOCK_AI_INSIGHTS: AIInsight[] = [
  { id: 'ai1', title: 'Asset Rebalancing', content: 'Your portfolio is currently 15% overweight in tech. Consider rebalancing into energy.', type: 'opportunity', priority: 'medium' },
  { id: 'ai2', title: 'Unusual Spending', content: 'We detected a subscription surge in your recurring bills. Would you like a review?', type: 'warning', priority: 'high' }
];

export const MOCK_CRYPTO_ASSETS: CryptoAsset[] = [
  { id: 'c1', name: 'Ethereum', type: 'Crypto', value: 35000, change24h: 1.5, symbol: 'ETH', walletAddress: '0x123...abc' },
  { id: 'c2', name: 'Solana', type: 'Crypto', value: 12000, change24h: 4.2, symbol: 'SOL', walletAddress: '3zX...91q' }
];

export const MOCK_PAYMENT_OPERATIONS: any[] = [];
export const MOCK_LINKED_ACCOUNTS: LinkedAccount[] = [
  { id: 'la1', institution: 'Global Bank', accountType: 'Checking', balance: 12000, lastSync: '10 mins ago' }
];

export const MOCK_CORPORATE_CARDS: CorporateCard[] = [
  { id: 'cc1', holder: 'Jane Doe', last4: '1234', limit: 10000, spent: 4500, frozen: false, controls: { dailyLimit: 2000, categories: ['Travel', 'SaaS'], geos: ['US', 'EU'] } }
];

export const MOCK_CORPORATE_TRANSACTIONS: CorporateTransaction[] = [];
export const MOCK_PAYMENT_ORDERS: PaymentOrder[] = [
  { id: 'po1', amount: 45000, currency: 'USD', recipient: 'Amazon Web Services', status: 'Completed', createdAt: '2024-05-10' }
];
export const MOCK_INVOICES: Invoice[] = [
  { id: 'inv1', vendor: 'Google Cloud', amount: 12000, dueDate: '2024-05-30', status: 'Draft' }
];
export const MOCK_COMPLIANCE_CASES: ComplianceCase[] = [
  { id: 'cmp1', type: 'AML Investigation', status: 'Under Review', riskLevel: 'Medium' }
];
export const MOCK_ANOMALIES: FinancialAnomaly[] = [
  { id: 'anom1', type: 'Double Spend', amount: 500, description: 'Suspicious duplicate charge at Vendor X', status: 'Flagged' }
];
export const MOCK_COUNTERPARTIES: Counterparty[] = [
  { id: 'cp1', name: 'SupplyCorp Inc', country: 'Germany', riskScore: 12 }
];
export const MOCK_PAY_RUNS: PayRun[] = [
  { id: 'pr1', date: '2024-05-31', totalEmployees: 150, totalAmount: 850000, status: 'Pending' }
];

export const MOCK_PROJECTS: Project[] = [
  { id: 'p1', name: 'Mars Habitat Finance', budget: 10000000, spent: 4500000, status: 'In Progress' }
];
export const MOCK_COURSES: Course[] = [
  { id: 'c1', title: 'Advanced Tokenomics', category: 'Education', progress: 75 }
];
export const MOCK_EMPLOYEES: Employee[] = [
  { id: 'e1', name: 'Alice Wong', role: 'Architect', department: 'Planetary Infrastructure' }
];

export const MOCK_MARKET_MOVERS: MarketMover[] = [
  { symbol: 'AAPL', price: 189.50, change: 1.2 },
  { symbol: 'TSLA', price: 175.20, change: -0.8 }
];
export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'New Trade Alert', message: 'NVDA reached your price target of $900.', type: 'info', read: false, timestamp: '2024-05-15T10:00:00Z' }
];
export const MOCK_API_STATUS: APIStatus[] = [
  { service: 'Gemini AI', status: 'Operational', latency: '45ms' }
];

export const MOCK_ACCESS_LOGS: AccessLog[] = [];
export const MOCK_FRAUD_CASES: FraudCase[] = [];
export const MOCK_ML_MODELS: MLModel[] = [
  { id: 'm1', name: 'Market Sentiment Analyzer', type: 'Transformer', accuracy: 0.94, status: 'Production' }
];
export const MOCK_LOAN_APPLICATIONS: LoanApplication[] = [];
export const MOCK_MORTGAGE_ASSETS: MortgageAsset[] = [];
export const MOCK_THREAT_INTEL: ThreatIntelBrief[] = [
  { id: 'ti1', title: 'Zero-Day Vulnerability in Web3.js', severity: 'Critical', summary: 'New exploit found in provider libraries.' }
];
export const MOCK_INSURANCE_CLAIMS: InsuranceClaim[] = [];
export const MOCK_RISK_PROFILES: RiskProfile[] = [
  { category: 'Cyber', score: 85, status: 'Stable' }
];
export const MOCK_DATA_CATALOG_ITEMS: DataSet[] = [];
export const MOCK_DATA_LAKE_STATS: DataLakeStat[] = [];
export const MOCK_SALES_DEALS: SalesDeal[] = [];
export const MOCK_MARKETING_CAMPAIGNS: MarketingCampaign[] = [];
export const MOCK_GROWTH_METRICS: GrowthMetric[] = [];
export const MOCK_COMPETITORS: Competitor[] = [];
export const MOCK_BENCHMARKS: Benchmark[] = [];
export const MOCK_LICENSES: License[] = [];
export const MOCK_DISCLOSURES: Disclosure[] = [];
export const MOCK_LEGAL_DOCS: LegalDoc[] = [];
export const MOCK_SANDBOX_EXPERIMENTS: SandboxExperiment[] = [];
export const MOCK_CONSENT_RECORDS: ConsentRecord[] = [];
export const MOCK_CONTAINER_IMAGES: ContainerImage[] = [];
export const MOCK_API_USAGE: ApiUsage[] = [];
export const MOCK_INCIDENTS: Incident[] = [];
export const MOCK_BACKUP_JOBS: BackupJob[] = [];

// Expand with remaining mock data as empty arrays to satisfy DataContext fetching
export const MOCK_REAL_ESTATE_ASSETS: RealEstateAsset[] = [];
export const MOCK_LOAN_ACCOUNTS: LoanAccount[] = [];
export const MOCK_INSURANCE_POLICIES: InsurancePolicy[] = [];
export const MOCK_TAX_FILINGS: TaxFiling[] = [];
export const MOCK_ESTATE_PLAN: any = null;
export const MOCK_MICRO_LOANS: MicroLoan[] = [];
export const MOCK_FAMILY_BUDGETS: FamilyBudget[] = [];
export const MOCK_SCENARIO_ANALYSES: ScenarioAnalysis[] = [];
export const MOCK_ADVANCED_INVESTMENTS: AdvancedInvestment[] = [];
export const MOCK_ALGORITHMIC_STRATEGIES: AlgorithmicStrategy[] = [];
export const MOCK_ESG_SCORES: ESGScore[] = [];
export const MOCK_ALTERNATIVE_ASSETS: AlternativeAsset[] = [];
export const MOCK_MARKET_SENTIMENT: any = null;
export const MOCK_AI_MODEL_PERFORMANCES: AIModelPerformance[] = [];
export const MOCK_DATA_STREAM_ANOMALIES: DataStreamAnomaly[] = [];
export const MOCK_ETHICAL_AI_GUIDELINES: EthicalAIGuideline[] = [];
export const MOCK_BIAS_DETECTION_REPORTS: BiasDetectionReport[] = [];
export const MOCK_FAIRNESS_METRICS: FairnessMetric[] = [];
export const MOCK_EXPLAINABILITY_REPORTS: ExplainabilityReport[] = [];
export const MOCK_FINANCIAL_MODEL_AUDITS: FinancialModelAudit[] = [];
export const MOCK_MODEL_DRIFT_ALERTS: ModelDriftAlert[] = [];
export const MOCK_SYNTHETIC_DATA_CONFIGS: SyntheticDataConfig[] = [];
export const MOCK_FEDERATED_LEARNING_ROUNDS: FederatedLearningRound[] = [];
export const MOCK_AI_ASSISTANT_LOGS: AIAssistantLog[] = [];
export const MOCK_TREASURY_FORECASTS: TreasuryForecast[] = [];
export const MOCK_SUPPLY_CHAIN_INVOICES: SupplyChainInvoice[] = [];
export const MOCK_REGULATORY_ALERTS: RegulatoryAlert[] = [];
export const MOCK_GLOBAL_PAYROLL_RUNS: GlobalPayrollRun[] = [];
export const MOCK_EXPENSE_REPORTS: ExpenseReport[] = [];
export const MOCK_VENDOR_CONTRACTS: VendorContract[] = [];
export const MOCK_REVENUE_FORECASTS: RevenueForecast[] = [];
export const MOCK_AUDIT_LOGS: AuditLog[] = [];
export const MOCK_COMPLIANCE_RULES: ComplianceRule[] = [];
export const MOCK_DATA_RETENTION_POLICIES: DataRetentionPolicy[] = [];
export const MOCK_HR_POLICIES: HRPolicy[] = [];
export const MOCK_RECRUITMENT_PIPELINES: RecruitmentPipeline[] = [];
export const MOCK_ONBOARDING_FLOWS: OnboardingFlow[] = [];
export const MOCK_OFFBOARDING_CHECKLISTS: OffboardingChecklist[] = [];
export const MOCK_CRM_LEADS: CRMLead[] = [];
export const MOCK_CRM_CONTACTS: CRMContact[] = [];
export const MOCK_ERP_DOCUMENTS: ERPDocument[] = [];
export const MOCK_LEGAL_CASES: LegalCase[] = [];
export const MOCK_GRANT_APPLICATIONS: GrantApplication[] = [];
export const MOCK_IOT_DEVICES: IoTDevice[] = [];
export const MOCK_PREDICTIVE_MAINTENANCE_ALERTS: PredictiveMaintenanceAlert[] = [];
export const MOCK_ENERGY_CONSUMPTION_DATA: EnergyConsumptionData[] = [];
export const MOCK_SUPPLY_CHAIN_PROVENANCES: SupplyChainProvenance[] = [];
export const MOCK_GEOSPATIAL_ASSETS: GeospatialAsset[] = [];
export const MOCK_WEATHER_IMPACT_ASSESSMENTS: WeatherImpactAssessment[] = [];
export const MOCK_DISASTER_RECOVERY_PLANS: DisasterRecoveryPlan[] = [];
export const MOCK_CYBER_SECURITY_THREATS: CyberSecurityThreat[] = [];
export const MOCK_VULNERABILITY_SCAN_RESULTS: VulnerabilityScanResult[] = [];
export const MOCK_PENETRATION_TEST_REPORTS: PenetrationTestReport[] = [];
export const MOCK_SECURITY_AUDIT_LOGS: SecurityAuditLog[] = [];
export const MOCK_COMPLIANCE_DASHBOARDS: ComplianceDashboard[] = [];
export const MOCK_REGULATORY_DEADLINES: RegulatoryDeadline[] = [];
export const MOCK_LEGAL_HOLDS: LegalHold[] = [];
export const MOCK_DISCOVERY_REQUESTS: DiscoveryRequest[] = [];
export const MOCK_LEGAL_RESEARCH_RESULTS: LegalResearchResult[] = [];
export const MOCK_PATENT_APPLICATIONS: PatentApplication[] = [];
export const MOCK_TRADEMARK_REGISTRATIONS: TrademarkRegistration[] = [];
export const MOCK_COPYRIGHT_ASSETS: CopyrightAsset[] = [];
export const MOCK_PRIVACY_POLICY_VERSIONS: PrivacyPolicyVersion[] = [];
export const MOCK_DATA_PROCESSING_AGREEMENTS: DataProcessingAgreement[] = [];
export const MOCK_CONSENT_FORM_TEMPLATES: ConsentFormTemplate[] = [];
export const MOCK_PERSONAL_DATA_REQUESTS: PersonalDataRequest[] = [];
export const MOCK_GLOBAL_TAX_TREATIES: GlobalTaxTreaty[] = [];
export const MOCK_JURISDICTION_PROFILES: JurisdictionProfile[] = [];
export const MOCK_LOCALIZED_CONTENT: LocalizedContent[] = [];
export const MOCK_GOVERNMENT_CONTRACTS: GovernmentContract[] = [];
export const MOCK_PUBLIC_KEY_INFRASTRUCTURES: PublicKeyInfrastructure[] = [];
export const MOCK_DIGITAL_VOTING_SYSTEMS: DigitalVotingSystem[] = [];
export const MOCK_TOKENIZED_IDENTITIES: TokenizedIdentity[] = [];
export const MOCK_BIOMETRIC_PROFILES: BiometricProfile[] = [];
export const MOCK_QUANTUM_KEYS: QuantumKey[] = [];
export const MOCK_ZERO_KNOWLEDGE_PROOFS: ZeroKnowledgeProof[] = [];
export const MOCK_DIGITAL_IDENTITIES: DigitalIdentity[] = [];
export const MOCK_DIGITAL_TWIN_MODELS: DigitalTwinModel[] = [];
export const MOCK_HOMOMORPHIC_ENCRYPTED_DATA: HomomorphicEncryptedData[] = [];
export const MOCK_POST_QUANTUM_CRYPTO_STATUS: PostQuantumCryptoStatus[] = [];
export const MOCK_QUANTUM_SIMULATION_RESULTS: QuantumSimulationResult[] = [];
export const MOCK_AI_AGENTS: AIAgent[] = [];
export const MOCK_LEGAL_AI_REVIEWS: LegalAIReview[] = [];
export const MOCK_ARVR_FINANCIAL_SCENES: ARVRFinancialScene[] = [];
export const MOCK_API_GATEWAY_ROUTES: APIGatewayRoute[] = [];
export const MOCK_CLOUD_RESOURCES: CloudResource[] = [];
export const MOCK_SECURITY_INCIDENTS: SecurityIncident[] = [];
export const MOCK_CICD_PIPELINES: CICDPipeline[] = [];
export const MOCK_FEATURE_FLAGS: FeatureFlag[] = [];
export const MOCK_SYSTEM_HEALTH_METRICS: SystemHealthMetric[] = [];
export const MOCK_RESOURCE_UTILIZATION: ResourceUtilization[] = [];
export const MOCK_SERVICE_LEVEL_AGREEMENTS: ServiceLevelAgreement[] = [];
export const MOCK_ERROR_RATE_TRENDS: ErrorRateTrend[] = [];
export const MOCK_LATENCY_REPORTS: LatencyReport[] = [];
export const MOCK_THROUGHPUT_METRICS: ThroughputMetric[] = [];
export const MOCK_COST_OPTIMIZATION_REPORTS: CostOptimizationReport[] = [];
export const MOCK_BLOCKCHAIN_TRANSACTIONS: BlockchainTransaction[] = [];
export const MOCK_SMART_CONTRACTS: SmartContract[] = [];
export const MOCK_WALLET_CONNECT_SESSIONS: WalletConnectSession[] = [];
export const MOCK_WEB3_GAS_PRICES: any = null;
export const MOCK_DEX_SWAPS: DEXSwap[] = [];
export const MOCK_BRIDGE_TRANSACTIONS: BridgeTransaction[] = [];
export const MOCK_DECENTRALIZED_IDS: DecentralizedID[] = [];
export const MOCK_NFT_COLLECTIONS: NFTCollection[] = [];
export const MOCK_ASSET_TOKENIZATION_RECORDS: AssetTokenizationRecord[] = [];
export const MOCK_METAVERSE_IDENTITIES: MetaverseIdentity[] = [];
export const MOCK_DECENTRALIZED_STORAGE_FILES: DecentralizedStorageFile[] = [];
export const MOCK_IPFS_HASHES: IPFSHash[] = [];
export const MOCK_WEB3_DOMAINS: Web3Domain[] = [];
export const MOCK_WALLET_ACTIVITY_LOGS: WalletActivityLog[] = [];
export const MOCK_SMART_CONTRACT_INTERACTIONS: SmartContractInteraction[] = [];
export const MOCK_GAS_FEE_PREDICTIONS: any = null;
export const MOCK_LAYER2_SOLUTIONS: Layer2Solution[] = [];
export const MOCK_ROLLUP_STATUS: RollupStatus[] = [];
export const MOCK_ORACLE_FEEDS: OracleFeed[] = [];
export const MOCK_TOKENOMICS_MODELS: TokenomicsModel[] = [];
export const MOCK_STAKING_POOLS: StakingPool[] = [];
export const MOCK_LIQUIDITY_POOLS: LiquidityPool[] = [];
export const MOCK_YIELD_FARMING_STRATEGIES: YieldFarmingStrategy[] = [];
export const MOCK_INSURANCE_PROTOCOL_CLAIMS: InsuranceProtocolClaim[] = [];
export const MOCK_DECENTRALIZED_EXCHANGE_ORDERS: DecentralizedExchangeOrder[] = [];
export const MOCK_CROSS_CHAIN_BRIDGES: CrossChainBridge[] = [];
export const MOCK_INTEROPERABILITY_STANDARDS: InteroperabilityStandard[] = [];
export const MOCK_IDENTITY_VERIFICATION_PROVIDERS: IdentityVerificationProvider[] = [];
export const MOCK_REPUTATION_SCORES: ReputationScore[] = [];
export const MOCK_VERIFIABLE_CREDENTIALS: VerifiableCredential[] = [];
export const MOCK_DID_DOCUMENTS: DIDDocument[] = [];
export const MOCK_KEY_MANAGEMENT_SYSTEMS: KeyManagementSystem[] = [];
export const MOCK_HARDWARE_WALLET_INTEGRATIONS: HardwareWalletIntegration[] = [];
export const MOCK_MULTI_SIG_WALLET_CONFIGS: MultiSigWalletConfig[] = [];
export const MOCK_SOCIAL_RECOVERY_METHODS: SocialRecoveryMethod[] = [];
export const MOCK_SELF_SOVEREIGN_IDENTITY_FLOWS: SelfSovereignIdentityFlow[] = [];
export const MOCK_DATA_PORTABILITY_REQUESTS: DataPortabilityRequest[] = [];
export const MOCK_PERSONAL_DATA_VAULTS: PersonalDataVault[] = [];
export const MOCK_DATA_MONETIZATION_OPT_INS: DataMonetizationOptIn[] = [];
export const MOCK_CARBON_FOOTPRINT_REPORTS: CarbonFootprintReport[] = [];
export const MOCK_SDG_IMPACT_PROJECTS: SDGImpactProject[] = [];
export const MOCK_IMPACT_REPORTS: ImpactReport[] = [];
export const MOCK_CARBON_CREDIT_BALANCE: CarbonCredit[] = [];
export const MOCK_RENEWABLE_ENERGY_CERTIFICATES: RenewableEnergyCertificate[] = [];
export const MOCK_ENERGY_EFFICIENCY_SCORES: EnergyEfficiencyScore[] = [];
export const MOCK_SUSTAINABLE_CODING_PRACTICES: SustainableCodingPractice[] = [];
export const MOCK_GREEN_IT_REPORTS: GreenITReport[] = [];
export const MOCK_CIRCULAR_ECONOMY_METRICS: CircularEconomyMetric[] = [];
export const MOCK_RECYCLING_PROGRAMS: RecyclingProgram[] = [];
export const MOCK_WASTE_REDUCTION_TARGETS: WasteReductionTarget[] = [];
export const MOCK_ETHICAL_SUPPLY_CHAIN_AUDITS: EthicalSupplyChainAudit[] = [];
export const MOCK_LABOR_PRACTICE_REPORTS: LaborPracticeReport[] = [];
export const MOCK_DIVERSITY_INCLUSION_METRICS: DiversityInclusionMetric[] = [];
export const MOCK_SOCIAL_IMPACT_SCORES: SocialImpactScore[] = [];
export const MOCK_COMMUNITY_INVESTMENTS: CommunityInvestment[] = [];
export const MOCK_VOLUNTEER_HOURS: VolunteerHours[] = [];
export const MOCK_PHILANTHROPIC_DONATIONS: PhilanthropicDonation[] = [];
export const MOCK_GRANT_FUNDING: GrantFunding[] = [];
export const MOCK_IMPACT_INVESTMENT_FUNDS: ImpactInvestmentFund[] = [];
export const MOCK_MICROFINANCE_INITIATIVES: MicrofinanceInitiative[] = [];
export const MOCK_SOCIAL_ENTERPRISE_KPIS: SocialEnterpriseKPI[] = [];
export const MOCK_NON_PROFIT_GOVERNANCE: NonProfitGovernance[] = [];
export const MOCK_FUNDRAISING_CAMPAIGNS: FundraisingCampaign[] = [];
export const MOCK_DONOR_RELATION_MANAGEMENT: DonorRelationManagement[] = [];
export const MOCK_ENDOWMENT_FUNDS: EndowmentFund[] = [];
export const MOCK_SCHOLARSHIP_PROGRAMS: ScholarshipProgram[] = [];
export const MOCK_RESEARCH_GRANTS: ResearchGrant[] = [];
export const MOCK_PUBLIC_FUNDING_APPLICATIONS: PublicFundingApplication[] = [];
export const MOCK_POLITICAL_LOBBYING_SPEND: PoliticalLobbyingSpend[] = [];
export const MOCK_REGULATORY_ADVOCACY: RegulatoryAdvocacy[] = [];
export const MOCK_POLICY_IMPACT_ANALYSES: PolicyImpactAnalysis[] = [];
export const MOCK_SMART_CITY_INVESTMENTS: SmartCityInvestment[] = [];
export const MOCK_INFRASTRUCTURE_PROJECTS: InfrastructureProject[] = [];
export const MOCK_PUBLIC_PRIVATE_PARTNERSHIPS: PublicPrivatePartnership[] = [];
export const MOCK_SOCIAL_IMPACT_BONDS: SocialImpactBond[] = [];
export const MOCK_GREEN_Bonds: any[] = [];
export const MOCK_GREEN_BONDS: any[] = [];
export const MOCK_MICROGRID_INVESTMENTS: MicrogridInvestment[] = [];
export const MOCK_MULTI_CURRENCY_ACCOUNTS: MultiCurrencyAccount[] = [];
export const MOCK_FX_HEDGES: FXHedge[] = [];
export const MOCK_PLANETARY_RESOURCE_TRACKER: any = null;
export const MOCK_SPACE_ECONOMY_INVESTMENTS: SpaceEconomyInvestment[] = [];
export const MOCK_ASTEROID_MINING_CLAIMS: AsteroidMiningClaim[] = [];
export const MOCK_LUNAR_REAL_ESTATE_DEEDS: LunarRealEstateDeed[] = [];
export const MOCK_ORBITAL_DEBRIS_TRACKER: any = null;
export const MOCK_SPACE_TRAVEL_INSURANCE: SpaceTravelInsurance[] = [];
export const MOCK_ALIEN_CONTACT_PROTOCOL_FUNDING: AlienContactProtocolFunding[] = [];
export const MOCK_FINANCIAL_EDUCATION_MODULES: FinancialEducationModule[] = [];
export const MOCK_SOCIAL_FINANCE_CHALLENGES: SocialFinanceChallenge[] = [];
export const MOCK_BEHAVIORAL_NUDGES: BehavioralNudge[] = [];
export const MOCK_SUBSCRIPTION_USAGES: SubscriptionUsage[] = [];
export const MOCK_SUBSCRIPTION_TIERS: SubscriptionTier[] = [];
export const MOCK_CUSTOM_REPORTS: CustomReport[] = [];
export const MOCK_BI_REPORT_CONFIGS: BIReportConfig[] = [];
export const MOCK_RISK_ASSESSMENTS: RiskAssessment[] = [];
export const MOCK_PLAID_WEBHOOKS: PlaidWebhook[] = [];
export const MOCK_IMPACT_INVESTMENTS: Asset[] = [];


import React, { createContext, useState, ReactNode, useEffect, useCallback, useMemo } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { 
    Transaction, Asset, BudgetCategory, GamificationState, IllusionType,
    LinkedAccount, Subscription, CreditScore, UpcomingBill, SavingsGoal, 
    MarketMover, MarketplaceProduct, FinancialGoal, AIGoalPlan, CryptoAsset, 
    VirtualCard, PaymentOperation, AIInsight, CorporateCard, CorporateTransaction, 
    RewardPoints, Notification, NFTAsset, RewardItem, APIStatus, CreditFactor, 
    CorporateCardControls, PaymentOrder, Invoice, ComplianceCase, FinancialAnomaly, 
    AnomalyStatus, Counterparty, DynamicKpi, PaymentOrderStatus, NexusGraphData, View, 
    AccessLog, FraudCase, MLModel, LoanApplication, MortgageAsset,
    ThreatIntelBrief, InsuranceClaim, RiskProfile, DataSet, DataLakeStat,
    NexusNode, NexusLink, SalesDeal, MarketingCampaign, GrowthMetric, Competitor, 
    Benchmark, License, Disclosure, LegalDoc, SandboxExperiment, ConsentRecord,
    ContainerImage, ApiUsage, Incident, BackupJob, PayRun, Project, Course, Employee, 
    PortfolioAsset, RealEstateAsset, LoanAccount, InsurancePolicy, TaxFiling, 
    EstatePlan, MicroLoan, FamilyBudget, AdvancedInvestment, AlgorithmicStrategy, 
    ESGScore, AlternativeAsset, MarketSentiment, TreasuryForecast, 
    SupplyChainInvoice, RegulatoryAlert, GlobalPayrollRun, ExpenseReport, 
    VendorContract, RevenueForecast, AIModelPerformance, DataStreamAnomaly, 
    HRPolicy, RecruitmentPipeline, OnboardingFlow, OffboardingChecklist, CRMLead, 
    CRMContact, ERPDocument, LegalCase, GrantApplication, IoTDevice, 
    PredictiveMaintenanceAlert, EnergyConsumptionData, SupplyChainProvenance, 
    GeospatialAsset, WeatherImpactAssessment, DisasterRecoveryPlan, 
    CyberSecurityThreat, VulnerabilityScanResult, PenetrationTestReport, 
    SecurityAuditLog, ComplianceDashboard, RegulatoryDeadline, LegalHold, 
    DiscoveryRequest, LegalResearchResult, PatentApplication, TrademarkRegistration, 
    CopyrightAsset, PrivacyPolicyVersion, DataProcessingAgreement, 
    ConsentFormTemplate, PersonalDataRequest, EthicalAIGuideline, 
    BiasDetectionReport, FairnessMetric, ExplainabilityReport, FinancialModelAudit, 
    ModelDriftAlert, SyntheticDataConfig, FederatedLearningRound, 
    AIAssistantLog, CarbonFootprintReport, SDGImpactProject, ImpactReport, 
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
    SocialImpactBond, GreenBond, MicrogridInvestment, MultiCurrencyAccount, 
    FXHedge, PlanetaryResourceTracker, SpaceEconomyInvestment, AsteroidMiningClaim, 
    LunarRealEstateDeed, OrbitalDebrisTracker, SpaceTravelInsurance, 
    AlienContactProtocolFunding, FinancialEducationModule, SocialFinanceChallenge, 
    BehavioralNudge, SubscriptionUsage, SubscriptionTier, CustomReport, 
    BIReportConfig, RiskAssessment, PlaidWebhook, Web3GasPrice, DEXSwap, 
    BridgeTransaction, DecentralizedID, NFTCollection, AssetTokenizationRecord, 
    MetaverseIdentity, DecentralizedStorageFile, IPFSHash, Web3Domain, 
    WalletActivityLog, SmartContractInteraction, GasFeePrediction, 
    Layer2Solution, RollupStatus, OracleFeed, TokenomicsModel, StakingPool, 
    LiquidityPool, YieldFarmingStrategy, InsuranceProtocolClaim, 
    DecentralizedExchangeOrder, CrossChainBridge, InteroperabilityStandard, 
    IdentityVerificationProvider, ReputationScore, VerifiableCredential, 
    DIDDocument, KeyManagementSystem, HardwareWalletIntegration, 
    MultiSigWalletConfig, SocialRecoveryMethod, SelfSovereignIdentityFlow, 
    DataPortabilityRequest, PersonalDataVault, DataMonetizationOptIn,
    QuantumSimulationResult, AIAgent, LegalAIReview, ARVRFinancialScene,
    APIGatewayRoute, CloudResource, SecurityIncident, CICDPipeline, FeatureFlag,
    SystemHealthMetric, ResourceUtilization, ServiceLevelAgreement, ErrorRateTrend,
    LatencyReport, ThroughputMetric, CostOptimizationReport
} from './types'; 

import * as MockData from './data';

interface IDataContext {
  isLoading: boolean;
  error: string | null;
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id'>) => Promise<void>;
  assets: Asset[];
  portfolioAssets: PortfolioAsset[];
  budgets: BudgetCategory[];
  addBudget: (budget: Omit<BudgetCategory, 'id' | 'spent' | 'color'>) => void;
  financialGoals: FinancialGoal[];
  addFinancialGoal: (goal: Omit<FinancialGoal, 'id' | 'currentAmount' | 'plan' | 'progressHistory'>) => void;
  generateGoalPlan: (goalId: string) => Promise<void>;
  subscriptions: Subscription[];
  upcomingBills: UpcomingBill[];
  savingsGoals: SavingsGoal[];
  gamification: GamificationState | null;
  rewardPoints: RewardPoints | null;
  rewardItems: RewardItem[];
  redeemReward: (item: RewardItem) => boolean;
  creditScore: CreditScore | null;
  creditFactors: CreditFactor[];
  customBackgroundUrl: string | null;
  setCustomBackgroundUrl: (url: string) => void;
  activeIllusion: IllusionType;
  setActiveIllusion: (illusion: IllusionType) => void;
  aiInsights: AIInsight[];
  isInsightsLoading: boolean;
  generateDashboardInsights: () => Promise<void>;
  marketplaceProducts: MarketplaceProduct[];
  isMarketplaceLoading: boolean;
  fetchMarketplaceProducts: () => Promise<void>;
  addProductToTransactions: (product: MarketplaceProduct) => void;
  dynamicKpis: DynamicKpi[];
  getNexusData: () => NexusGraphData;
  cryptoAssets: CryptoAsset[];
  nftAssets: NFTAsset[];
  connectWallet: () => void;
  virtualCard: VirtualCard | null;
  issueCard: () => void;
  corporateCards: CorporateCard[];
  paymentOrders: PaymentOrder[];
  invoices: Invoice[];
  complianceCases: ComplianceCase[];
  financialAnomalies: FinancialAnomaly[];
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  apiStatus: APIStatus[];
  unlockedFeatures: Set<View>;
  unlockFeature: (view: View) => void;
  refetchData: () => void;
  generateApiKey: () => Promise<void>;
}

export const DataContext = createContext<IDataContext | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string|null>(null);

    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [assets, setAssets] = useState<Asset[]>([]);
    const [portfolioAssets, setPortfolioAssets] = useState<PortfolioAsset[]>([]);
    const [budgets, setBudgets] = useState<BudgetCategory[]>([]);
    const [financialGoals, setFinancialGoals] = useState<FinancialGoal[]>([]);
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
    const [upcomingBills, setUpcomingBills] = useState<UpcomingBill[]>([]);
    const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
    const [gamification, setGamification] = useState<GamificationState | null>(null);
    const [rewardPoints, setRewardPoints] = useState<RewardPoints | null>(null);
    const [rewardItems, setRewardItems] = useState<RewardItem[]>([]);
    const [creditScore, setCreditScore] = useState<CreditScore | null>(null);
    const [creditFactors, setCreditFactors] = useState<CreditFactor[]>([]);
    const [aiInsights, setAiInsights] = useState<AIInsight[]>([]);
    const [isInsightsLoading, setIsInsightsLoading] = useState(false);
    const [marketplaceProducts, setMarketplaceProducts] = useState<MarketplaceProduct[]>([]);
    const [isMarketplaceLoading, setIsMarketplaceLoading] = useState(false);
    const [dynamicKpis, setDynamicKpis] = useState<DynamicKpi[]>([]);
    const [cryptoAssets, setCryptoAssets] = useState<CryptoAsset[]>([]);
    const [nftAssets, setNftAssets] = useState<NFTAsset[]>([]);
    const [virtualCard, setVirtualCard] = useState<VirtualCard | null>(null);
    const [corporateCards, setCorporateCards] = useState<CorporateCard[]>([]);
    const [paymentOrders, setPaymentOrders] = useState<PaymentOrder[]>([]);
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [complianceCases, setComplianceCases] = useState<ComplianceCase[]>([]);
    const [financialAnomalies, setFinancialAnomalies] = useState<FinancialAnomaly[]>([]);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [apiStatus, setApiStatus] = useState<APIStatus[]>([]);
    
    const [customBackgroundUrl, setCustomBackgroundUrlState] = useState<string | null>(() => localStorage.getItem('customBackgroundUrl'));
    const [activeIllusion, setActiveIllusionState] = useState<IllusionType>(() => (localStorage.getItem('activeIllusion') as IllusionType) || 'none');
    const [unlockedFeatures, setUnlockedFeatures] = useState<Set<View>>(() => new Set<View>([View.Dashboard]));

     const fetchData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            setTransactions(MockData.MOCK_TRANSACTIONS);
            setAssets(MockData.MOCK_ASSETS);
            setPortfolioAssets(MockData.MOCK_PORTFOLIO_ASSETS);
            setBudgets(MockData.MOCK_BUDGETS);
            setFinancialGoals(MockData.MOCK_FINANCIAL_GOALS);
            setSubscriptions(MockData.MOCK_SUBSCRIPTIONS);
            setUpcomingBills(MockData.MOCK_UPCOMING_BILLS);
            setSavingsGoals(MockData.MOCK_SAVINGS_GOALS);
            setGamification(MockData.MOCK_GAMIFICATION);
            setRewardPoints(MockData.MOCK_REWARD_POINTS);
            setRewardItems(MockData.MOCK_REWARD_ITEMS);
            setCreditScore(MockData.MOCK_CREDIT_SCORE);
            setCreditFactors(MockData.MOCK_CREDIT_FACTORS);
            setAiInsights(MockData.MOCK_AI_INSIGHTS);
            setCryptoAssets(MockData.MOCK_CRYPTO_ASSETS);
            setCorporateCards(MockData.MOCK_CORPORATE_CARDS);
            setPaymentOrders(MockData.MOCK_PAYMENT_ORDERS);
            setInvoices(MockData.MOCK_INVOICES);
            setComplianceCases(MockData.MOCK_COMPLIANCE_CASES);
            setFinancialAnomalies(MockData.MOCK_ANOMALIES);
            setNotifications(MockData.MOCK_NOTIFICATIONS);
            setApiStatus(MockData.MOCK_API_STATUS);
            
            setDynamicKpis([
              { id: 'k1', label: 'Net Worth', value: '$245,000', trend: 'up', color: '#6366f1' },
              { id: 'k2', label: 'Cash Flow', value: '+$2,400', trend: 'up', color: '#22c55e' },
              { id: 'k3', label: 'Sustainability Score', value: '84/100', trend: 'neutral', color: '#10b981' }
            ]);
        } catch (err: any) {
            setError(err.message || "Could not load data.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);
    
    const addTransaction = useCallback(async (tx: Omit<Transaction, 'id'>) => {
        const newTx = { ...tx, id: `txn_${Date.now()}`, status: 'completed' as const };
        setTransactions(prev => [newTx, ...prev]);
        setBudgets(prev => prev.map(b => b.name.toLowerCase() === tx.category.toLowerCase() ? { ...b, spent: b.spent + tx.amount } : b));
    }, []);

    const addProductToTransactions = useCallback((product: MarketplaceProduct) => {
        addTransaction({ type: 'expense', category: 'Shopping', description: product.name, amount: product.price, date: new Date().toISOString().split('T')[0] });
    }, [addTransaction]);
    
    const addBudget = useCallback((budget: Omit<BudgetCategory, 'id'|'spent'|'color'>) => {
        const newBudget: BudgetCategory = { ...budget, id: `budget_${Date.now()}`, spent: 0, color: '#8b5cf6' };
        setBudgets(prev => [...prev, newBudget]);
    }, []);

    const redeemReward = useCallback((item: RewardItem) => {
        if (rewardPoints && rewardPoints.balance >= item.cost) {
            setRewardPoints(prev => prev ? ({ ...prev, balance: prev.balance - item.cost }) : null);
            return true;
        }
        return false;
    }, [rewardPoints]);

    const connectWallet = useCallback(() => {}, []);
    const issueCard = useCallback(() => setVirtualCard({ cardNumber: '**** **** **** 1234', cvv: '123', expiry: '12/28', holderName: 'The Visionary' }), []);
    const addFinancialGoal = useCallback((goal: Omit<FinancialGoal, 'id' | 'currentAmount' | 'plan' | 'progressHistory'>) => setFinancialGoals(prev => [...prev, { ...goal, id: `goal_${Date.now()}`, currentAmount: 0, plan: null }]), []);
    const generateGoalPlan = useCallback(async (goalId: string) => {
        await new Promise(res => setTimeout(res, 1500));
        setFinancialGoals(prev => prev.map(g => g.id === goalId ? { ...g, plan: { feasibilitySummary: "Goal is attainable.", monthlyContribution: 500, steps: ["Automate savings", "Review portfolio quarterly"] } } : g));
    }, []);
    
    const generateDashboardInsights = useCallback(async () => {
      setIsInsightsLoading(true);
      await new Promise(res => setTimeout(res, 2000));
      setIsInsightsLoading(false);
    }, []);

    const fetchMarketplaceProducts = useCallback(async () => {
        setIsMarketplaceLoading(true);
        try {
            const mockProducts = [
                { id: 'p1', name: 'Smart Greenhouse Kit', price: 299.99, category: 'Home', aiJustification: 'Based on your interest in sustainability.', imageUrl: 'https://picsum.photos/400/300?random=11' },
                { id: 'p2', name: 'Wealth Mastery Course', price: 149.00, category: 'Education', aiJustification: 'Support your retirement goal.', imageUrl: 'https://picsum.photos/400/300?random=22' }
            ];
            setMarketplaceProducts(mockProducts);
        } finally {
            setIsMarketplaceLoading(false);
        }
    }, []);

    const getNexusData = useCallback((): NexusGraphData => {
        const nodes: NexusNode[] = [
          { id: 'user', label: 'The Visionary', type: 'User', value: 30, color: '#facc15' },
          { id: 'crypto', label: 'Web3 Wallet', type: 'Asset', value: 25, color: '#6366f1' },
          { id: 'bank', label: 'Global Bank', type: 'Institution', value: 20, color: '#22c55e' }
        ];
        const links: NexusLink[] = [
          { source: 'user', target: 'crypto', relationship: 'owns' },
          { source: 'user', target: 'bank', relationship: 'connected' }
        ];
        return { nodes, links };
    }, []);

    const markNotificationRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    const unlockFeature = (view: View) => setUnlockedFeatures(prev => new Set(prev).add(view));
    const setCustomBackgroundUrl = (url: string) => { localStorage.setItem('customBackgroundUrl', url); setCustomBackgroundUrlState(url); };
    const setActiveIllusion = (illusion: IllusionType) => { localStorage.setItem('activeIllusion', illusion); setActiveIllusionState(illusion); };
    const generateApiKey = useCallback(async () => { await new Promise(res => setTimeout(res, 1000)); }, []);

    const value: IDataContext = {
        isLoading, error, refetchData: fetchData,
        transactions, addTransaction, assets, portfolioAssets, budgets, addBudget, 
        financialGoals, addFinancialGoal, generateGoalPlan, subscriptions, upcomingBills, savingsGoals, gamification, 
        rewardPoints, rewardItems, redeemReward, creditScore, creditFactors, customBackgroundUrl, 
        setCustomBackgroundUrl, activeIllusion, setActiveIllusion, aiInsights, 
        isInsightsLoading, generateDashboardInsights, marketplaceProducts, 
        isMarketplaceLoading, fetchMarketplaceProducts, addProductToTransactions, dynamicKpis, getNexusData,
        cryptoAssets, nftAssets, connectWallet, virtualCard, issueCard,
        corporateCards, paymentOrders, invoices, complianceCases,
        financialAnomalies, notifications, markNotificationRead, apiStatus,
        unlockedFeatures, unlockFeature,
        generateApiKey
    };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

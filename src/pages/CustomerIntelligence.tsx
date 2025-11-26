import { useState, useRef, useEffect } from 'react'
import { Download } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

interface CustomerIntelligenceProps {
  onNavigate: (page: string) => void
}

type Proposition = 'proposition1' | 'proposition2' | 'proposition3'

interface DistributorData {
  customerName: string
  companyName: string
  companySize: string
  industryArea: string
  annualRevenue: string
  geographicsFootprint: string
  keyContact: string
  designation: string
  emailAddress: string
  phoneWhatsApp: string
  linkedinProfile: string
  websiteURL: string
  // Legacy fields
  sNo?: number
  yearEstablished?: string
  headquarters?: string
  citiesRegionsCovered?: string
  ownershipType?: string
  noOfEmployees?: string
  revenueTurnover?: string
  // Proposition 1 ATM fields
  parentGroupBrand?: string
  bankType?: string
  regionCountryPresence?: string
  atmFootprint?: string
  // Proposition 2 Tech Stack & Vendor Landscape fields
  existingATMSwitchCoreBanking?: string
  existingReconciliationPlatform?: string
  atmCITServiceProviders?: string
  // Proposition 2 Purchasing Behaviour fields
  primaryMotivation?: string
  upcomingInitiativesTriggers?: string
  shrinkFraudRiskSensitivity?: string
  decisionMakers?: string
  procurementModel?: string
  budgetApprox?: string
  // Current IT Infrastructure Landscape (for Proposition 1, 2 & 3)
  numberOfEndpoints?: string
  numberOfServers?: string
  cloudFootprint?: string
  dataCenterDetails?: string
  networkSize?: string
  existingSecurityStack?: string
  backupAndDRSetup?: string
  emailAndCollaborationPlatforms?: string
  businessApplicationsUsed?: string
  complianceRequirements?: string
  recentITIncidents?: string
  itRoadmapPlans?: string
  digitalTransformationInitiatives?: string
  // Current IT Support Setup (for Proposition 2 & 3)
  presenceOfInternalIT?: string
  existingMSPVendor?: string
  currentSLAsAndSupportHours?: string
  painPointsWithExistingIT?: string
  averageDowntimeIncidents?: string
  existingMonitoringTools?: string
  // Financial & Commercial Datapoints (for Proposition 3)
  itBudgetApprox?: string
  currentITSpend?: string
  currentMSPContractValue?: string
  pricingPreferences?: string
  renewalContractTimeline?: string
  budgetAvailableForOutsourcing?: string
  // Product Portfolio fields (for Proposition 2 only)
  keyProductCategories?: string
  productSegmentCapsules?: string
  priceSegment?: string
  // Solution Requirements (for Proposition 3)
  preferredSolutionType?: string
  supportedDeviceTypes?: string
  preferredTransactionModel?: string
  technologyPreference?: string
  integrationNeeds?: string
  deploymentTimeline?: string
  serviceExpectations?: string
  constraintsRiskConsiderations?: string
  // CMI Insights (for Proposition 3)
  customerBenchmarkingSummary?: string
  additionalCommercialNotes?: string
  // Legacy fields (kept for backward compatibility with existing data)
  keyInternationalLocalBrands?: string
  exclusiveNonExclusivePartnership?: string
  durationOfBrandPartnerships?: string
  onlineChannel?: string
  offlineChannel?: string
  northIndia?: string
  westIndia?: string
  southIndia?: string
  eastIndia?: string
  strengths?: string
  weaknesses?: string
  opportunities?: string
  threats?: string
  futureExpansionPlans?: string
  competitiveBenchmarking?: string
  additionalComments?: string
  internationalNicheBrands?: string
  durationOfPartnership?: string
}

export function CustomerIntelligence({ onNavigate }: CustomerIntelligenceProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  
  const [activeProposition, setActiveProposition] = useState<Proposition>('proposition1')
  const topScrollRef = useRef<HTMLDivElement>(null)
  const tableScrollRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const topScroll = topScrollRef.current
    const tableScroll = tableScrollRef.current
    
    if (topScroll && tableScroll) {
      const table = tableScroll.querySelector('table')
      if (table) {
        const scrollContent = topScroll.querySelector('div')
        if (scrollContent) {
          scrollContent.style.width = `${table.scrollWidth}px`
        }
      }
    }
  }, [activeProposition])

  // Sample data based on the image
  const proposition1Data: DistributorData[] = [
    {
      sNo: 1,
      customerName: 'Gulf National Bank',
      companyName: 'Gulf National Bank',
      parentGroupBrand: 'Gulf Financial Group',
      bankType: 'Large Retail & Corporate Bank',
      regionCountryPresence: 'UAE, Oman, Bahrain (Regional)',
      atmFootprint: '1,250',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 2.8B',
      geographicsFootprint: 'UAE, Oman, Bahrain',
      keyContact: 'Sarah Al-Mansouri',
      designation: 'Head – ATM Operations',
      emailAddress: 's.almansouri@gulfnationalbank.com',
      phoneWhatsApp: '+97155 000 1111 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/sarah-almansouri',
      websiteURL: 'www.gulfnationalbank.com',
      numberOfEndpoints: '4,500',
      numberOfServers: '180',
      networkSize: 'Routers: 85, Switches: 320'
    },
    {
      sNo: 2,
      customerName: 'Emirates Commercial Bank',
      companyName: 'Emirates Commercial Bank',
      parentGroupBrand: 'Emirates Banking Corporation',
      bankType: 'Commercial & Investment Bank',
      regionCountryPresence: 'UAE, Saudi Arabia (Regional)',
      atmFootprint: '2,100',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 4.2B',
      geographicsFootprint: 'UAE, Saudi Arabia, Kuwait',
      keyContact: 'Ahmed Hassan',
      designation: 'VP – Cash Management',
      emailAddress: 'a.hassan@emiratescommercial.ae',
      phoneWhatsApp: '+97150 222 3333 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/ahmed-hassan-ecb',
      websiteURL: 'www.emiratescommercialbank.ae',
      numberOfEndpoints: '6,200',
      numberOfServers: '250',
      networkSize: 'Routers: 120, Switches: 480'
    },
    {
      sNo: 3,
      customerName: 'Al Rajhi Bank',
      companyName: 'Al Rajhi Bank',
      parentGroupBrand: 'Al Rajhi Banking Group',
      bankType: 'Islamic Retail Bank',
      regionCountryPresence: 'Saudi Arabia, Malaysia (Global)',
      atmFootprint: '4,800',
      companySize: 'Large Enterprise',
      industryArea: 'Islamic Banking',
      annualRevenue: 'USD 8.5B',
      geographicsFootprint: 'Saudi Arabia, Malaysia, Jordan',
      keyContact: 'Mohammed Al-Rashid',
      designation: 'Director – ATM Network',
      emailAddress: 'm.alrashid@alrajhibank.com.sa',
      phoneWhatsApp: '+96655 444 5555 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/mohammed-alrashid',
      websiteURL: 'www.alrajhibank.com.sa',
      numberOfEndpoints: '12,000',
      numberOfServers: '450',
      networkSize: 'Routers: 200, Switches: 850'
    },
    {
      sNo: 4,
      customerName: 'Qatar Islamic Bank',
      companyName: 'Qatar Islamic Bank',
      parentGroupBrand: 'QIB Group',
      bankType: 'Islamic Commercial Bank',
      regionCountryPresence: 'Qatar (Local)',
      atmFootprint: '680',
      companySize: 'Medium Enterprise',
      industryArea: 'Islamic Banking',
      annualRevenue: 'USD 1.9B',
      geographicsFootprint: 'Qatar',
      keyContact: 'Fatima Al-Thani',
      designation: 'Manager – Self-Service Banking',
      emailAddress: 'f.althani@qib.com.qa',
      phoneWhatsApp: '+97466 777 8888 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/fatima-althani',
      websiteURL: 'www.qib.com.qa',
      numberOfEndpoints: '1,800',
      numberOfServers: '75',
      networkSize: 'Routers: 35, Switches: 140'
    },
    {
      sNo: 5,
      customerName: 'National Bank of Kuwait',
      companyName: 'National Bank of Kuwait',
      parentGroupBrand: 'NBK Group',
      bankType: 'Large Retail & Corporate Bank',
      regionCountryPresence: 'Kuwait, Egypt, UAE (Regional)',
      atmFootprint: '1,450',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 3.6B',
      geographicsFootprint: 'Kuwait, Egypt, UAE, Bahrain',
      keyContact: 'Khalid Al-Sabah',
      designation: 'Head – Digital Channels',
      emailAddress: 'k.alsabah@nbk.com',
      phoneWhatsApp: '+96599 111 2222 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/khalid-alsabah',
      websiteURL: 'www.nbk.com',
      numberOfEndpoints: '5,100',
      numberOfServers: '195',
      networkSize: 'Routers: 95, Switches: 380'
    },
    {
      sNo: 6,
      customerName: 'Mashreq Bank',
      companyName: 'Mashreq Bank',
      parentGroupBrand: 'Mashreq Group',
      bankType: 'Digital-First Commercial Bank',
      regionCountryPresence: 'UAE, Egypt, India (Global)',
      atmFootprint: '520',
      companySize: 'Medium Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 1.4B',
      geographicsFootprint: 'UAE, Egypt, India, UK',
      keyContact: 'Priya Sharma',
      designation: 'AVP – ATM Operations',
      emailAddress: 'p.sharma@mashreqbank.com',
      phoneWhatsApp: '+97156 333 4444 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/priya-sharma-mashreq',
      websiteURL: 'www.mashreqbank.com',
      numberOfEndpoints: '2,400',
      numberOfServers: '95',
      networkSize: 'Routers: 45, Switches: 180'
    },
    {
      sNo: 7,
      customerName: 'First Abu Dhabi Bank',
      companyName: 'First Abu Dhabi Bank',
      parentGroupBrand: 'FAB Group',
      bankType: 'Large Universal Bank',
      regionCountryPresence: 'UAE, Egypt, UK (Global)',
      atmFootprint: '3,200',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 7.2B',
      geographicsFootprint: 'UAE, Egypt, UK, Singapore',
      keyContact: 'Omar Al-Muhairi',
      designation: 'Senior Director – Cash Services',
      emailAddress: 'o.almuhairi@bankfab.com',
      phoneWhatsApp: '+97152 555 6666 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/omar-almuhairi',
      websiteURL: 'www.bankfab.com',
      numberOfEndpoints: '9,500',
      numberOfServers: '380',
      networkSize: 'Routers: 165, Switches: 720'
    },
    {
      sNo: 8,
      customerName: 'Bank Muscat',
      companyName: 'Bank Muscat',
      parentGroupBrand: 'Bank Muscat SAOG',
      bankType: 'Retail & Corporate Bank',
      regionCountryPresence: 'Oman (Local)',
      atmFootprint: '780',
      companySize: 'Medium Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 1.1B',
      geographicsFootprint: 'Oman',
      keyContact: 'Salim Al-Hosni',
      designation: 'Manager – ATM & CDM Network',
      emailAddress: 's.alhosni@bankmuscat.com',
      phoneWhatsApp: '+96899 888 9999 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/salim-alhosni',
      websiteURL: 'www.bankmuscat.com',
      numberOfEndpoints: '2,100',
      numberOfServers: '85',
      networkSize: 'Routers: 40, Switches: 160'
    },
    {
      sNo: 9,
      customerName: 'Ahli United Bank',
      companyName: 'Ahli United Bank',
      parentGroupBrand: 'AUB Group',
      bankType: 'Regional Commercial Bank',
      regionCountryPresence: 'Bahrain, Kuwait, Egypt (Regional)',
      atmFootprint: '920',
      companySize: 'Medium Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 1.6B',
      geographicsFootprint: 'Bahrain, Kuwait, Egypt, Oman',
      keyContact: 'Nadia Al-Awadhi',
      designation: 'Head – Self-Service Channels',
      emailAddress: 'n.alawadhi@aub.com.bh',
      phoneWhatsApp: '+97333 666 7777 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/nadia-alawadhi',
      websiteURL: 'www.ahliunited.com',
      numberOfEndpoints: '2,800',
      numberOfServers: '110',
      networkSize: 'Routers: 55, Switches: 220'
    }
  ]

  // Proposition 2 data - same structure as Proposition 1 plus Tech Stack & Vendor Landscape and Purchasing Behaviour
  const proposition2Data: DistributorData[] = [
    {
      sNo: 1,
      customerName: 'Gulf National Bank',
      companyName: 'Gulf National Bank',
      parentGroupBrand: 'Gulf Financial Group',
      bankType: 'Large Retail & Corporate Bank',
      regionCountryPresence: 'UAE, Oman, Bahrain (Regional)',
      atmFootprint: '1,250',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 2.8B',
      geographicsFootprint: 'UAE, Oman, Bahrain',
      keyContact: 'Sarah Al-Mansouri',
      designation: 'Head – ATM Operations',
      emailAddress: 's.almansouri@gulfnationalbank.com',
      phoneWhatsApp: '+97155 000 1111 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/sarah-almansouri',
      websiteURL: 'www.gulfnationalbank.com',
      numberOfEndpoints: '4,500',
      numberOfServers: '180',
      networkSize: 'Routers: 85, Switches: 320',
      existingATMSwitchCoreBanking: 'NCR APTRA / Oracle FLEXCUBE',
      existingReconciliationPlatform: 'In-house Excel + Legacy System',
      atmCITServiceProviders: 'Loomis (CIT), Diebold Nixdorf',
      primaryMotivation: 'Reduce reconciliation cycle time',
      upcomingInitiativesTriggers: 'Rollout of cash recycling ATMs Q2 2025',
      shrinkFraudRiskSensitivity: 'High — recent uptick in card skimming',
      decisionMakers: 'CIO, Head — ATM Ops, Head — Treasury',
      procurementModel: 'RFP followed by PoC evaluation',
      budgetApprox: 'USD 250k–400k (initial phase)'
    },
    {
      sNo: 2,
      customerName: 'Emirates Commercial Bank',
      companyName: 'Emirates Commercial Bank',
      parentGroupBrand: 'Emirates Banking Corporation',
      bankType: 'Commercial & Investment Bank',
      regionCountryPresence: 'UAE, Saudi Arabia (Regional)',
      atmFootprint: '2,100',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 4.2B',
      geographicsFootprint: 'UAE, Saudi Arabia, Kuwait',
      keyContact: 'Ahmed Hassan',
      designation: 'VP – Cash Management',
      emailAddress: 'a.hassan@emiratescommercial.ae',
      phoneWhatsApp: '+97150 222 3333 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/ahmed-hassan-ecb',
      websiteURL: 'www.emiratescommercialbank.ae',
      numberOfEndpoints: '6,200',
      numberOfServers: '250',
      networkSize: 'Routers: 120, Switches: 480',
      existingATMSwitchCoreBanking: 'Diebold Vynamic / Temenos T24',
      existingReconciliationPlatform: 'Manual spreadsheets + SAP module',
      atmCITServiceProviders: 'G4S (CIT), NCR Services',
      primaryMotivation: 'Automate dispute resolution process',
      upcomingInitiativesTriggers: 'Core banking upgrade in 2025',
      shrinkFraudRiskSensitivity: 'Medium — standard fraud controls',
      decisionMakers: 'CFO, VP Operations, IT Director',
      procurementModel: 'Direct vendor negotiation',
      budgetApprox: 'USD 350k–500k (full implementation)'
    },
    {
      sNo: 3,
      customerName: 'Al Rajhi Bank',
      companyName: 'Al Rajhi Bank',
      parentGroupBrand: 'Al Rajhi Banking Group',
      bankType: 'Islamic Retail Bank',
      regionCountryPresence: 'Saudi Arabia, Malaysia (Global)',
      atmFootprint: '4,800',
      companySize: 'Large Enterprise',
      industryArea: 'Islamic Banking',
      annualRevenue: 'USD 8.5B',
      geographicsFootprint: 'Saudi Arabia, Malaysia, Jordan',
      keyContact: 'Mohammed Al-Rashid',
      designation: 'Director – ATM Network',
      emailAddress: 'm.alrashid@alrajhibank.com.sa',
      phoneWhatsApp: '+96655 444 5555 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/mohammed-alrashid',
      websiteURL: 'www.alrajhibank.com.sa',
      numberOfEndpoints: '12,000',
      numberOfServers: '450',
      networkSize: 'Routers: 200, Switches: 850',
      existingATMSwitchCoreBanking: 'NCR APTRA Relate / Finacle',
      existingReconciliationPlatform: 'Oracle Financial Analytics',
      atmCITServiceProviders: 'Brinks (CIT), Hyosung Services',
      primaryMotivation: 'Sharia-compliant reconciliation automation',
      upcomingInitiativesTriggers: 'ITM network expansion 2025-2026',
      shrinkFraudRiskSensitivity: 'Very High — zero tolerance policy',
      decisionMakers: 'CEO, Sharia Board, CTO',
      procurementModel: 'Global tender with Sharia compliance',
      budgetApprox: 'USD 800k–1.2M (multi-year contract)'
    },
    {
      sNo: 4,
      customerName: 'Qatar Islamic Bank',
      companyName: 'Qatar Islamic Bank',
      parentGroupBrand: 'QIB Group',
      bankType: 'Islamic Commercial Bank',
      regionCountryPresence: 'Qatar (Local)',
      atmFootprint: '680',
      companySize: 'Medium Enterprise',
      industryArea: 'Islamic Banking',
      annualRevenue: 'USD 1.9B',
      geographicsFootprint: 'Qatar',
      keyContact: 'Fatima Al-Thani',
      designation: 'Manager – Self-Service Banking',
      emailAddress: 'f.althani@qib.com.qa',
      phoneWhatsApp: '+97466 777 8888 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/fatima-althani',
      websiteURL: 'www.qib.com.qa',
      numberOfEndpoints: '1,800',
      numberOfServers: '75',
      networkSize: 'Routers: 35, Switches: 140',
      existingATMSwitchCoreBanking: 'GRG Banking / Misys Equation',
      existingReconciliationPlatform: 'In-house developed system',
      atmCITServiceProviders: 'Qatar Security Services, Wincor',
      primaryMotivation: 'Improve customer dispute handling',
      upcomingInitiativesTriggers: 'FIFA World Cup legacy modernization',
      shrinkFraudRiskSensitivity: 'Medium — regional best practices',
      decisionMakers: 'COO, Head of Retail Banking',
      procurementModel: 'PoC with preferred vendors',
      budgetApprox: 'USD 150k–250k (pilot program)'
    },
    {
      sNo: 5,
      customerName: 'National Bank of Kuwait',
      companyName: 'National Bank of Kuwait',
      parentGroupBrand: 'NBK Group',
      bankType: 'Large Retail & Corporate Bank',
      regionCountryPresence: 'Kuwait, Egypt, UAE (Regional)',
      atmFootprint: '1,450',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 3.6B',
      geographicsFootprint: 'Kuwait, Egypt, UAE, Bahrain',
      keyContact: 'Khalid Al-Sabah',
      designation: 'Head – Digital Channels',
      emailAddress: 'k.alsabah@nbk.com',
      phoneWhatsApp: '+96599 111 2222 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/khalid-alsabah',
      websiteURL: 'www.nbk.com',
      numberOfEndpoints: '5,100',
      numberOfServers: '195',
      networkSize: 'Routers: 95, Switches: 380',
      existingATMSwitchCoreBanking: 'Hyosung MoniMax / Infosys Finacle',
      existingReconciliationPlatform: 'SAS Analytics + Manual review',
      atmCITServiceProviders: 'Securitas (CIT), NCR Atleos',
      primaryMotivation: 'Cross-border reconciliation standardization',
      upcomingInitiativesTriggers: 'Regional ATM network integration',
      shrinkFraudRiskSensitivity: 'High — cross-border fraud concerns',
      decisionMakers: 'Group CIO, Regional Operations Heads',
      procurementModel: 'Strategic partnership model',
      budgetApprox: 'USD 400k–600k (regional rollout)'
    },
    {
      sNo: 6,
      customerName: 'Mashreq Bank',
      companyName: 'Mashreq Bank',
      parentGroupBrand: 'Mashreq Group',
      bankType: 'Digital-First Commercial Bank',
      regionCountryPresence: 'UAE, Egypt, India (Global)',
      atmFootprint: '520',
      companySize: 'Medium Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 1.4B',
      geographicsFootprint: 'UAE, Egypt, India, UK',
      keyContact: 'Priya Sharma',
      designation: 'AVP – ATM Operations',
      emailAddress: 'p.sharma@mashreqbank.com',
      phoneWhatsApp: '+97156 333 4444 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/priya-sharma-mashreq',
      websiteURL: 'www.mashreqbank.com',
      numberOfEndpoints: '2,400',
      numberOfServers: '95',
      networkSize: 'Routers: 45, Switches: 180',
      existingATMSwitchCoreBanking: 'NCR SelfServ / Oracle Banking',
      existingReconciliationPlatform: 'Cloud-based custom solution',
      atmCITServiceProviders: 'Emirates Security, Diebold',
      primaryMotivation: 'Digital-first reconciliation platform',
      upcomingInitiativesTriggers: 'Neo-bank integration Q3 2025',
      shrinkFraudRiskSensitivity: 'Medium — advanced fraud AI deployed',
      decisionMakers: 'Digital Banking Head, CTO',
      procurementModel: 'Agile procurement with sprints',
      budgetApprox: 'USD 180k–280k (cloud-first approach)'
    },
    {
      sNo: 7,
      customerName: 'First Abu Dhabi Bank',
      companyName: 'First Abu Dhabi Bank',
      parentGroupBrand: 'FAB Group',
      bankType: 'Large Universal Bank',
      regionCountryPresence: 'UAE, Egypt, UK (Global)',
      atmFootprint: '3,200',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 7.2B',
      geographicsFootprint: 'UAE, Egypt, UK, Singapore',
      keyContact: 'Omar Al-Muhairi',
      designation: 'Senior Director – Cash Services',
      emailAddress: 'o.almuhairi@bankfab.com',
      phoneWhatsApp: '+97152 555 6666 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/omar-almuhairi',
      websiteURL: 'www.bankfab.com',
      numberOfEndpoints: '9,500',
      numberOfServers: '380',
      networkSize: 'Routers: 165, Switches: 720',
      existingATMSwitchCoreBanking: 'Diebold DN Series / SAP Banking',
      existingReconciliationPlatform: 'SAP S/4HANA Finance module',
      atmCITServiceProviders: 'Loomis International, Wincor Nixdorf',
      primaryMotivation: 'Enterprise-wide cash visibility',
      upcomingInitiativesTriggers: 'SAP RISE migration 2025',
      shrinkFraudRiskSensitivity: 'Very High — global compliance requirements',
      decisionMakers: 'Group CFO, Global CIO, Regional COOs',
      procurementModel: 'Enterprise agreement with SLAs',
      budgetApprox: 'USD 600k–900k (enterprise license)'
    },
    {
      sNo: 8,
      customerName: 'Bank Muscat',
      companyName: 'Bank Muscat',
      parentGroupBrand: 'Bank Muscat SAOG',
      bankType: 'Retail & Corporate Bank',
      regionCountryPresence: 'Oman (Local)',
      atmFootprint: '780',
      companySize: 'Medium Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 1.1B',
      geographicsFootprint: 'Oman',
      keyContact: 'Salim Al-Hosni',
      designation: 'Manager – ATM & CDM Network',
      emailAddress: 's.alhosni@bankmuscat.com',
      phoneWhatsApp: '+96899 888 9999 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/salim-alhosni',
      websiteURL: 'www.bankmuscat.com',
      numberOfEndpoints: '2,100',
      numberOfServers: '85',
      networkSize: 'Routers: 40, Switches: 160',
      existingATMSwitchCoreBanking: 'Hitachi-Omron / Finacle Core',
      existingReconciliationPlatform: 'Legacy COBOL-based system',
      atmCITServiceProviders: 'Oman Security Services, NCR',
      primaryMotivation: 'Legacy system modernization',
      upcomingInitiativesTriggers: 'Digital Oman 2040 initiative',
      shrinkFraudRiskSensitivity: 'Medium — Central Bank mandates',
      decisionMakers: 'CEO, Head of Operations, CIO',
      procurementModel: 'Competitive tender process',
      budgetApprox: 'USD 200k–350k (modernization phase)'
    },
    {
      sNo: 9,
      customerName: 'Ahli United Bank',
      companyName: 'Ahli United Bank',
      parentGroupBrand: 'AUB Group',
      bankType: 'Regional Commercial Bank',
      regionCountryPresence: 'Bahrain, Kuwait, Egypt (Regional)',
      atmFootprint: '920',
      companySize: 'Medium Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 1.6B',
      geographicsFootprint: 'Bahrain, Kuwait, Egypt, Oman',
      keyContact: 'Nadia Al-Awadhi',
      designation: 'Head – Self-Service Channels',
      emailAddress: 'n.alawadhi@aub.com.bh',
      phoneWhatsApp: '+97333 666 7777 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/nadia-alawadhi',
      websiteURL: 'www.ahliunited.com',
      numberOfEndpoints: '2,800',
      numberOfServers: '110',
      networkSize: 'Routers: 55, Switches: 220',
      existingATMSwitchCoreBanking: 'Glory ATM / Temenos Transact',
      existingReconciliationPlatform: 'Microsoft Dynamics 365 Finance',
      atmCITServiceProviders: 'Gulf Security, Hyosung Services',
      primaryMotivation: 'Multi-country consolidation',
      upcomingInitiativesTriggers: 'KSA market entry preparation',
      shrinkFraudRiskSensitivity: 'High — multi-jurisdiction compliance',
      decisionMakers: 'Group CEO, Regional Directors',
      procurementModel: 'Group-level framework agreement',
      budgetApprox: 'USD 280k–420k (group license)'
    }
  ]

  // Proposition 3 data - same structure as Proposition 1 and 2 plus Tech Stack & Vendor Landscape, Purchasing Behaviour, Solution Requirements, and CMI Insights
  const proposition3Data: DistributorData[] = [
    {
      sNo: 1,
      customerName: 'Gulf National Bank',
      companyName: 'Gulf National Bank',
      parentGroupBrand: 'Gulf Financial Group',
      bankType: 'Large Retail & Corporate Bank',
      regionCountryPresence: 'UAE, Oman, Bahrain (Regional)',
      atmFootprint: '1,250',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 2.8B',
      geographicsFootprint: 'UAE, Oman, Bahrain',
      keyContact: 'Sarah Al-Mansouri',
      designation: 'Head – ATM Operations',
      emailAddress: 's.almansouri@gulfnationalbank.com',
      phoneWhatsApp: '+97155 000 1111 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/sarah-almansouri',
      websiteURL: 'www.gulfnationalbank.com',
      numberOfEndpoints: '4,500',
      numberOfServers: '180',
      networkSize: 'Routers: 85, Switches: 320',
      itBudgetApprox: '45',
      existingATMSwitchCoreBanking: 'NCR APTRA / Oracle FLEXCUBE',
      existingReconciliationPlatform: 'In-house Excel + Legacy System',
      atmCITServiceProviders: 'Loomis (CIT), Diebold Nixdorf',
      primaryMotivation: 'Reduce reconciliation cycle time',
      upcomingInitiativesTriggers: 'Rollout of cash recycling ATMs Q2 2025',
      shrinkFraudRiskSensitivity: 'High — recent uptick in card skimming',
      decisionMakers: 'CIO, Head — ATM Ops, Head — Treasury',
      procurementModel: 'RFP followed by PoC evaluation',
      budgetApprox: 'USD 250k–400k (initial phase)',
      preferredSolutionType: 'ATM Reconciliation + Dispute Management',
      supportedDeviceTypes: 'ATM, ITM (cash recycling), Smart CDM',
      preferredTransactionModel: 'Primarily Cash (with growing Cashless)',
      technologyPreference: 'Hybrid (cloud-hosted reconciliation engine)',
      integrationNeeds: 'Integration with Core (Oracle FLEXCUBE), ATM Switch',
      deploymentTimeline: '6–9 months to PoC; 9–14 months full rollout',
      serviceExpectations: '24x7 support, 4-hr critical SLA, monthly reviews',
      constraintsRiskConsiderations: 'Regulatory reporting for UAE Central Bank',
      customerBenchmarkingSummary: 'Benchmarked against Emirates NBD processes',
      additionalCommercialNotes: 'CMI: prioritize vendors with strong CIT integration'
    },
    {
      sNo: 2,
      customerName: 'Emirates Commercial Bank',
      companyName: 'Emirates Commercial Bank',
      parentGroupBrand: 'Emirates Banking Corporation',
      bankType: 'Commercial & Investment Bank',
      regionCountryPresence: 'UAE, Saudi Arabia (Regional)',
      atmFootprint: '2,100',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 4.2B',
      geographicsFootprint: 'UAE, Saudi Arabia, Kuwait',
      keyContact: 'Ahmed Hassan',
      designation: 'VP – Cash Management',
      emailAddress: 'a.hassan@emiratescommercial.ae',
      phoneWhatsApp: '+97150 222 3333 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/ahmed-hassan-ecb',
      websiteURL: 'www.emiratescommercialbank.ae',
      numberOfEndpoints: '6,200',
      numberOfServers: '250',
      networkSize: 'Routers: 120, Switches: 480',
      itBudgetApprox: '72',
      existingATMSwitchCoreBanking: 'Diebold Vynamic / Temenos T24',
      existingReconciliationPlatform: 'Manual spreadsheets + SAP module',
      atmCITServiceProviders: 'G4S (CIT), NCR Services',
      primaryMotivation: 'Automate dispute resolution process',
      upcomingInitiativesTriggers: 'Core banking upgrade in 2025',
      shrinkFraudRiskSensitivity: 'Medium — standard fraud controls',
      decisionMakers: 'CFO, VP Operations, IT Director',
      procurementModel: 'Direct vendor negotiation',
      budgetApprox: 'USD 350k–500k (full implementation)',
      preferredSolutionType: 'End-to-end Cash Management Suite',
      supportedDeviceTypes: 'ATM, CDM, Multi-function Kiosks',
      preferredTransactionModel: 'Mixed Cash and Digital transactions',
      technologyPreference: 'Cloud-native with on-premise backup',
      integrationNeeds: 'SAP ERP, Temenos T24, SWIFT messaging',
      deploymentTimeline: '4–6 months PoC; 8–12 months production',
      serviceExpectations: '24x7 NOC support, 2-hr P1 SLA',
      constraintsRiskConsiderations: 'Cross-border data residency requirements',
      customerBenchmarkingSummary: 'Compared with ADCB and DIB solutions',
      additionalCommercialNotes: 'CMI: strong appetite for AI-powered analytics'
    },
    {
      sNo: 3,
      customerName: 'Al Rajhi Bank',
      companyName: 'Al Rajhi Bank',
      parentGroupBrand: 'Al Rajhi Banking Group',
      bankType: 'Islamic Retail Bank',
      regionCountryPresence: 'Saudi Arabia, Malaysia (Global)',
      atmFootprint: '4,800',
      companySize: 'Large Enterprise',
      industryArea: 'Islamic Banking',
      annualRevenue: 'USD 8.5B',
      geographicsFootprint: 'Saudi Arabia, Malaysia, Jordan',
      keyContact: 'Mohammed Al-Rashid',
      designation: 'Director – ATM Network',
      emailAddress: 'm.alrashid@alrajhibank.com.sa',
      phoneWhatsApp: '+96655 444 5555 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/mohammed-alrashid',
      websiteURL: 'www.alrajhibank.com.sa',
      numberOfEndpoints: '12,000',
      numberOfServers: '450',
      networkSize: 'Routers: 200, Switches: 850',
      itBudgetApprox: '120',
      existingATMSwitchCoreBanking: 'NCR APTRA Relate / Finacle',
      existingReconciliationPlatform: 'Oracle Financial Analytics',
      atmCITServiceProviders: 'Brinks (CIT), Hyosung Services',
      primaryMotivation: 'Sharia-compliant reconciliation automation',
      upcomingInitiativesTriggers: 'ITM network expansion 2025-2026',
      shrinkFraudRiskSensitivity: 'Very High — zero tolerance policy',
      decisionMakers: 'CEO, Sharia Board, CTO',
      procurementModel: 'Global tender with Sharia compliance',
      budgetApprox: 'USD 800k–1.2M (multi-year contract)',
      preferredSolutionType: 'Sharia-compliant Cash Management',
      supportedDeviceTypes: 'ATM, ITM, CDM, Teller Cash Recyclers',
      preferredTransactionModel: 'Islamic Banking compliant transactions',
      technologyPreference: 'On-premise with disaster recovery',
      integrationNeeds: 'Finacle Core, SWIFT, SAMA reporting',
      deploymentTimeline: '12–18 months phased rollout',
      serviceExpectations: '24x7 premium support, dedicated account team',
      constraintsRiskConsiderations: 'SAMA regulatory compliance mandatory',
      customerBenchmarkingSummary: 'Industry leader in Islamic ATM banking',
      additionalCommercialNotes: 'CMI: highest budget, strategic account priority'
    },
    {
      sNo: 4,
      customerName: 'Qatar Islamic Bank',
      companyName: 'Qatar Islamic Bank',
      parentGroupBrand: 'QIB Group',
      bankType: 'Islamic Commercial Bank',
      regionCountryPresence: 'Qatar (Local)',
      atmFootprint: '680',
      companySize: 'Medium Enterprise',
      industryArea: 'Islamic Banking',
      annualRevenue: 'USD 1.9B',
      geographicsFootprint: 'Qatar',
      keyContact: 'Fatima Al-Thani',
      designation: 'Manager – Self-Service Banking',
      emailAddress: 'f.althani@qib.com.qa',
      phoneWhatsApp: '+97466 777 8888 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/fatima-althani',
      websiteURL: 'www.qib.com.qa',
      numberOfEndpoints: '1,800',
      numberOfServers: '75',
      networkSize: 'Routers: 35, Switches: 140',
      itBudgetApprox: '28',
      existingATMSwitchCoreBanking: 'GRG Banking / Misys Equation',
      existingReconciliationPlatform: 'In-house developed system',
      atmCITServiceProviders: 'Qatar Security Services, Wincor',
      primaryMotivation: 'Improve customer dispute handling',
      upcomingInitiativesTriggers: 'FIFA World Cup legacy modernization',
      shrinkFraudRiskSensitivity: 'Medium — regional best practices',
      decisionMakers: 'COO, Head of Retail Banking',
      procurementModel: 'PoC with preferred vendors',
      budgetApprox: 'USD 150k–250k (pilot program)',
      preferredSolutionType: 'Dispute Management + Analytics',
      supportedDeviceTypes: 'ATM, CDM, Payment Kiosks',
      preferredTransactionModel: 'High-value cash transactions',
      technologyPreference: 'Cloud-first modern architecture',
      integrationNeeds: 'Misys Equation, QCB reporting',
      deploymentTimeline: '3–6 months pilot; 6–9 months full',
      serviceExpectations: '18x6 support with weekend coverage',
      constraintsRiskConsiderations: 'QCB compliance and data localization',
      customerBenchmarkingSummary: 'Peer comparison with Doha Bank',
      additionalCommercialNotes: 'CMI: quick decision cycle, pilot-ready'
    },
    {
      sNo: 5,
      customerName: 'National Bank of Kuwait',
      companyName: 'National Bank of Kuwait',
      parentGroupBrand: 'NBK Group',
      bankType: 'Large Retail & Corporate Bank',
      regionCountryPresence: 'Kuwait, Egypt, UAE (Regional)',
      atmFootprint: '1,450',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 3.6B',
      geographicsFootprint: 'Kuwait, Egypt, UAE, Bahrain',
      keyContact: 'Khalid Al-Sabah',
      designation: 'Head – Digital Channels',
      emailAddress: 'k.alsabah@nbk.com',
      phoneWhatsApp: '+96599 111 2222 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/khalid-alsabah',
      websiteURL: 'www.nbk.com',
      numberOfEndpoints: '5,100',
      numberOfServers: '195',
      networkSize: 'Routers: 95, Switches: 380',
      itBudgetApprox: '58',
      existingATMSwitchCoreBanking: 'Hyosung MoniMax / Infosys Finacle',
      existingReconciliationPlatform: 'SAS Analytics + Manual review',
      atmCITServiceProviders: 'Securitas (CIT), NCR Atleos',
      primaryMotivation: 'Cross-border reconciliation standardization',
      upcomingInitiativesTriggers: 'Regional ATM network integration',
      shrinkFraudRiskSensitivity: 'High — cross-border fraud concerns',
      decisionMakers: 'Group CIO, Regional Operations Heads',
      procurementModel: 'Strategic partnership model',
      budgetApprox: 'USD 400k–600k (regional rollout)',
      preferredSolutionType: 'Multi-country Reconciliation Platform',
      supportedDeviceTypes: 'ATM, ITM, Branch Automation',
      preferredTransactionModel: 'Cross-border multi-currency',
      technologyPreference: 'Hybrid cloud with regional nodes',
      integrationNeeds: 'Finacle, CBK reporting, SWIFT GPI',
      deploymentTimeline: '9–12 months regional deployment',
      serviceExpectations: '24x7 follow-the-sun support model',
      constraintsRiskConsiderations: 'Multi-regulatory compliance (CBK, CBE)',
      customerBenchmarkingSummary: 'Regional leader benchmark status',
      additionalCommercialNotes: 'CMI: multi-year strategic engagement opportunity'
    },
    {
      sNo: 6,
      customerName: 'Mashreq Bank',
      companyName: 'Mashreq Bank',
      parentGroupBrand: 'Mashreq Group',
      bankType: 'Digital-First Commercial Bank',
      regionCountryPresence: 'UAE, Egypt, India (Global)',
      atmFootprint: '520',
      companySize: 'Medium Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 1.4B',
      geographicsFootprint: 'UAE, Egypt, India, UK',
      keyContact: 'Priya Sharma',
      designation: 'AVP – ATM Operations',
      emailAddress: 'p.sharma@mashreqbank.com',
      phoneWhatsApp: '+97156 333 4444 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/priya-sharma-mashreq',
      websiteURL: 'www.mashreqbank.com',
      numberOfEndpoints: '2,400',
      numberOfServers: '95',
      networkSize: 'Routers: 45, Switches: 180',
      itBudgetApprox: '32',
      existingATMSwitchCoreBanking: 'NCR SelfServ / Oracle Banking',
      existingReconciliationPlatform: 'Cloud-based custom solution',
      atmCITServiceProviders: 'Emirates Security, Diebold',
      primaryMotivation: 'Digital-first reconciliation platform',
      upcomingInitiativesTriggers: 'Neo-bank integration Q3 2025',
      shrinkFraudRiskSensitivity: 'Medium — advanced fraud AI deployed',
      decisionMakers: 'Digital Banking Head, CTO',
      procurementModel: 'Agile procurement with sprints',
      budgetApprox: 'USD 180k–280k (cloud-first approach)',
      preferredSolutionType: 'API-first Cloud Reconciliation',
      supportedDeviceTypes: 'ATM, Mobile Cash Points, QR Kiosks',
      preferredTransactionModel: 'Digital-heavy with cash backup',
      technologyPreference: 'Cloud-native microservices',
      integrationNeeds: 'Oracle Banking, Open Banking APIs',
      deploymentTimeline: '3–4 months agile deployment',
      serviceExpectations: 'DevOps support model, CI/CD pipeline',
      constraintsRiskConsiderations: 'API security and rate limiting',
      customerBenchmarkingSummary: 'Digital banking innovation leader',
      additionalCommercialNotes: 'CMI: innovation partner potential, fast mover'
    },
    {
      sNo: 7,
      customerName: 'First Abu Dhabi Bank',
      companyName: 'First Abu Dhabi Bank',
      parentGroupBrand: 'FAB Group',
      bankType: 'Large Universal Bank',
      regionCountryPresence: 'UAE, Egypt, UK (Global)',
      atmFootprint: '3,200',
      companySize: 'Large Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 7.2B',
      geographicsFootprint: 'UAE, Egypt, UK, Singapore',
      keyContact: 'Omar Al-Muhairi',
      designation: 'Senior Director – Cash Services',
      emailAddress: 'o.almuhairi@bankfab.com',
      phoneWhatsApp: '+97152 555 6666 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/omar-almuhairi',
      websiteURL: 'www.bankfab.com',
      numberOfEndpoints: '9,500',
      numberOfServers: '380',
      networkSize: 'Routers: 165, Switches: 720',
      itBudgetApprox: '95',
      existingATMSwitchCoreBanking: 'Diebold DN Series / SAP Banking',
      existingReconciliationPlatform: 'SAP S/4HANA Finance module',
      atmCITServiceProviders: 'Loomis International, Wincor Nixdorf',
      primaryMotivation: 'Enterprise-wide cash visibility',
      upcomingInitiativesTriggers: 'SAP RISE migration 2025',
      shrinkFraudRiskSensitivity: 'Very High — global compliance requirements',
      decisionMakers: 'Group CFO, Global CIO, Regional COOs',
      procurementModel: 'Enterprise agreement with SLAs',
      budgetApprox: 'USD 600k–900k (enterprise license)',
      preferredSolutionType: 'Enterprise Cash Management Suite',
      supportedDeviceTypes: 'Full ATM estate, Branch Automation, Treasury',
      preferredTransactionModel: 'Enterprise-wide cash optimization',
      technologyPreference: 'SAP-integrated hybrid deployment',
      integrationNeeds: 'SAP S/4HANA, Treasury systems, CBUAE',
      deploymentTimeline: '12–18 months enterprise rollout',
      serviceExpectations: 'Platinum support tier, quarterly reviews',
      constraintsRiskConsiderations: 'Global compliance (CBUAE, FCA, MAS)',
      customerBenchmarkingSummary: 'UAE flagship bank benchmark',
      additionalCommercialNotes: 'CMI: top-tier account, CEO-level engagement'
    },
    {
      sNo: 8,
      customerName: 'Bank Muscat',
      companyName: 'Bank Muscat',
      parentGroupBrand: 'Bank Muscat SAOG',
      bankType: 'Retail & Corporate Bank',
      regionCountryPresence: 'Oman (Local)',
      atmFootprint: '780',
      companySize: 'Medium Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 1.1B',
      geographicsFootprint: 'Oman',
      keyContact: 'Salim Al-Hosni',
      designation: 'Manager – ATM & CDM Network',
      emailAddress: 's.alhosni@bankmuscat.com',
      phoneWhatsApp: '+96899 888 9999 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/salim-alhosni',
      websiteURL: 'www.bankmuscat.com',
      numberOfEndpoints: '2,100',
      numberOfServers: '85',
      networkSize: 'Routers: 40, Switches: 160',
      itBudgetApprox: '22',
      existingATMSwitchCoreBanking: 'Hitachi-Omron / Finacle Core',
      existingReconciliationPlatform: 'Legacy COBOL-based system',
      atmCITServiceProviders: 'Oman Security Services, NCR',
      primaryMotivation: 'Legacy system modernization',
      upcomingInitiativesTriggers: 'Digital Oman 2040 initiative',
      shrinkFraudRiskSensitivity: 'Medium — Central Bank mandates',
      decisionMakers: 'CEO, Head of Operations, CIO',
      procurementModel: 'Competitive tender process',
      budgetApprox: 'USD 200k–350k (modernization phase)',
      preferredSolutionType: 'Legacy Modernization Platform',
      supportedDeviceTypes: 'ATM, CDM, ITM pilot',
      preferredTransactionModel: 'Traditional cash-centric model',
      technologyPreference: 'Gradual cloud migration path',
      integrationNeeds: 'Finacle Core, CBO reporting',
      deploymentTimeline: '6–12 months phased modernization',
      serviceExpectations: '12x6 support with escalation path',
      constraintsRiskConsiderations: 'Legacy system dependencies',
      customerBenchmarkingSummary: 'Oman market leader position',
      additionalCommercialNotes: 'CMI: modernization budget approved, ready to proceed'
    },
    {
      sNo: 9,
      customerName: 'Ahli United Bank',
      companyName: 'Ahli United Bank',
      parentGroupBrand: 'AUB Group',
      bankType: 'Regional Commercial Bank',
      regionCountryPresence: 'Bahrain, Kuwait, Egypt (Regional)',
      atmFootprint: '920',
      companySize: 'Medium Enterprise',
      industryArea: 'Banking',
      annualRevenue: 'USD 1.6B',
      geographicsFootprint: 'Bahrain, Kuwait, Egypt, Oman',
      keyContact: 'Nadia Al-Awadhi',
      designation: 'Head – Self-Service Channels',
      emailAddress: 'n.alawadhi@aub.com.bh',
      phoneWhatsApp: '+97333 666 7777 (WhatsApp)',
      linkedinProfile: 'linkedin.com/in/nadia-alawadhi',
      websiteURL: 'www.ahliunited.com',
      numberOfEndpoints: '2,800',
      numberOfServers: '110',
      networkSize: 'Routers: 55, Switches: 220',
      itBudgetApprox: '35',
      existingATMSwitchCoreBanking: 'Glory ATM / Temenos Transact',
      existingReconciliationPlatform: 'Microsoft Dynamics 365 Finance',
      atmCITServiceProviders: 'Gulf Security, Hyosung Services',
      primaryMotivation: 'Multi-country consolidation',
      upcomingInitiativesTriggers: 'KSA market entry preparation',
      shrinkFraudRiskSensitivity: 'High — multi-jurisdiction compliance',
      decisionMakers: 'Group CEO, Regional Directors',
      procurementModel: 'Group-level framework agreement',
      budgetApprox: 'USD 280k–420k (group license)',
      preferredSolutionType: 'Regional Consolidation Platform',
      supportedDeviceTypes: 'ATM, Branch Cash Automation',
      preferredTransactionModel: 'Multi-country standardization',
      technologyPreference: 'Microsoft Azure cloud platform',
      integrationNeeds: 'Temenos Transact, Dynamics 365, CBB',
      deploymentTimeline: '9–15 months group deployment',
      serviceExpectations: '24x5 support with regional presence',
      constraintsRiskConsiderations: 'Multi-regulator coordination',
      customerBenchmarkingSummary: 'Regional consolidation benchmark',
      additionalCommercialNotes: 'CMI: group deal potential, Kuwait expansion focus'
    }
  ]

  const getCurrentData = () => {
    if (activeProposition === 'proposition2') {
      return proposition2Data
    }
    if (activeProposition === 'proposition3') {
      return proposition3Data
    }
    return proposition1Data
  }

  const exportToCSV = () => {
    const data = getCurrentData()
    const headers = ['S.No.', 'Company Name', 'Year Established', 'Headquarters', 'Cities / Regions Covered', 
                     'Ownership Type (Local / Regional / Global)', 'No. of Employees (est.liff available)', 
                     'Revenue/Turnover(if available) 2024', 'Key Contact Person', 'Designation / Role', 
                     'Email', 'Address (verified / generic)', 'Phone / WhatsApp Number', 'LinkedIn Profile', 'Website URL']
    
    const csvContent = [
      headers.join(','),
      ...data.map(row =>
        [row.sNo, row.companyName, row.yearEstablished, row.headquarters, row.citiesRegionsCovered,
         row.ownershipType, row.noOfEmployees, row.revenueTurnover, row.keyContact, row.designation,
         row.emailAddress, row.geographicsFootprint, row.phoneWhatsApp, row.linkedinProfile, row.websiteURL]
          .map(val => `"${String(val || 'NN').replace(/"/g, '""')}"`)
          .join(',')
      )
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `airline_industry_${activeProposition}.csv`
    link.click()
  }

  return (
    <div className="space-y-8 pb-8">
      {/* Header Section */}
      <div className="flex justify-end items-start mb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={exportToCSV}
          className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-md"
        >
          <Download size={20} />
          Export CSV
        </motion.button>
      </div>

      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h1 className="text-4xl font-bold text-text-primary-light dark:text-text-primary-dark mb-3">
          Middle East ATM Reconciliation Software Market


        </h1>
        <p className="text-lg text-text-secondary-light dark:text-text-secondary-dark">
          Verified directory and insights on ATM reconciliation software users in the Middle East banking sector.
        </p>
      </motion.div>

      {/* Proposition Tabs */}
      <div className={`p-6 rounded-2xl mb-8 shadow-xl ${isDark ? 'bg-navy-card border-2 border-navy-light' : 'bg-white border-2 border-gray-300'}`}>
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveProposition('proposition1')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeProposition === 'proposition1'
                ? 'bg-electric-blue text-white shadow-lg'
                : isDark
                ? 'bg-navy-dark text-text-secondary-dark hover:bg-navy-light'
                : 'bg-gray-100 text-text-secondary-light hover:bg-gray-200'
            }`}
          >
            Proposition 1 - Basic
          </button>
          <button
            onClick={() => setActiveProposition('proposition2')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeProposition === 'proposition2'
                ? 'bg-electric-blue text-white shadow-lg'
                : isDark
                ? 'bg-navy-dark text-text-secondary-dark hover:bg-navy-light'
                : 'bg-gray-100 text-text-secondary-light hover:bg-gray-200'
            }`}
          >
            Proposition 2 - Advanced
          </button>
          <button
            onClick={() => setActiveProposition('proposition3')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeProposition === 'proposition3'
                ? 'bg-electric-blue text-white shadow-lg'
                : isDark
                ? 'bg-navy-dark text-text-secondary-dark hover:bg-navy-light'
                : 'bg-gray-100 text-text-secondary-light hover:bg-gray-200'
            }`}
          >
            Proposition 3 - Premium
          </button>
        </div>
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Chart 1: ATM Footprint Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`p-6 rounded-2xl shadow-xl ${isDark ? 'bg-navy-card border-2 border-navy-light' : 'bg-white border-2 border-gray-300'}`}
        >
          <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-4">
            ATM Footprint by Bank
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={(() => {
              const data = getCurrentData()
              const bankAbbreviations: { [key: string]: string } = {
                'Gulf National Bank': 'GNB',
                'Emirates Commercial Bank': 'ECB',
                'Al Rajhi Bank': 'Al Rajhi',
                'Qatar Islamic Bank': 'QIB',
                'National Bank of Kuwait': 'NBK',
                'Mashreq Bank': 'Mashreq',
                'First Abu Dhabi Bank': 'FAB',
                'Bank Muscat': 'B. Muscat',
                'Ahli United Bank': 'AUB'
              }
              return data.slice(0, 9).map(d => {
                const atmMatch = d.atmFootprint?.match(/[\d,]+/)
                const atmCount = atmMatch ? parseInt(atmMatch[0].replace(/,/g, '')) : 0
                const fullName = d.companyName?.split('(')[0].trim() || 'Unknown'
                return {
                  company: bankAbbreviations[fullName] || fullName.substring(0, 10),
                  atmCount: atmCount
                }
              }).filter(d => d.atmCount > 0)
            })()}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="company" stroke={isDark ? '#9ca3af' : '#6b7280'} angle={-35} textAnchor="end" height={80} fontSize={11} />
              <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#1e293b' : '#ffffff',
                  border: `1px solid ${isDark ? '#475569' : '#e5e7eb'}`,
                  borderRadius: '8px',
                  color: isDark ? '#e5e7eb' : '#1f2937'
                }}
              />
              <Legend />
              <Bar dataKey="atmCount" fill="#8B5CF6" name="ATM Count" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Chart 4: IT Budget Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className={`p-6 rounded-2xl shadow-xl ${isDark ? 'bg-navy-card border-2 border-navy-light' : 'bg-white border-2 border-gray-300'}`}
        >
          <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-4">
            IT Budget Comparison (Top Banks)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={(() => {
              // Use Proposition 3 data as it has itBudgetApprox (in USD millions)
              const data = proposition3Data
              const bankAbbreviations: { [key: string]: string } = {
                'Gulf National Bank': 'GNB',
                'Emirates Commercial Bank': 'ECB',
                'Al Rajhi Bank': 'Al Rajhi',
                'Qatar Islamic Bank': 'QIB',
                'National Bank of Kuwait': 'NBK',
                'Mashreq Bank': 'Mashreq',
                'First Abu Dhabi Bank': 'FAB',
                'Bank Muscat': 'B. Muscat',
                'Ahli United Bank': 'AUB'
              }
              return data.slice(0, 9).map(d => {
                const budgetMatch = d.itBudgetApprox?.match(/[\d,]+/)
                const budget = budgetMatch ? parseInt(budgetMatch[0].replace(/,/g, '')) : 0
                const fullName = d.companyName?.split('(')[0].trim() || 'Unknown'
                return {
                  company: bankAbbreviations[fullName] || fullName.substring(0, 10),
                  budget: budget
                }
              }).filter(d => d.budget > 0)
            })()}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="company" stroke={isDark ? '#9ca3af' : '#6b7280'} angle={-35} textAnchor="end" height={80} fontSize={11} />
              <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#1e293b' : '#ffffff',
                  border: `1px solid ${isDark ? '#475569' : '#e5e7eb'}`,
                  borderRadius: '8px',
                  color: isDark ? '#e5e7eb' : '#1f2937'
                }}
                formatter={(value: number) => [`$${value}M`, 'IT Budget']}
              />
              <Legend />
              <Line type="monotone" dataKey="budget" stroke="#F59E0B" strokeWidth={3} name="IT Budget (USD M)" dot={{ fill: '#F59E0B', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Distributors Table */}
      <div className={`p-8 rounded-2xl shadow-xl ${isDark ? 'bg-navy-card border-2 border-navy-light' : 'bg-white border-2 border-gray-300'}`}>
        {/* Top Scrollbar */}
        <div 
          ref={topScrollRef}
          className="overflow-x-auto mb-2"
          onScroll={(e) => {
            if (tableScrollRef.current) {
              tableScrollRef.current.scrollLeft = e.currentTarget.scrollLeft
            }
          }}
        >
          <div style={{ height: '1px' }}></div>
        </div>
        
        <div 
          ref={tableScrollRef}
          className="overflow-x-auto"
          onScroll={(e) => {
            if (topScrollRef.current) {
              topScrollRef.current.scrollLeft = e.currentTarget.scrollLeft
            }
          }}
        >
          <table className="w-full border-collapse text-sm min-w-max">
            <thead>
              <tr className={`border-b-2 ${isDark ? 'border-navy-light' : 'border-gray-300'}`}>
                <th className={`px-3 py-3 text-center font-bold ${isDark ? 'bg-gray-300 text-gray-900' : 'bg-gray-200 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '60px', maxWidth: '60px' }}>
                  Sr.No.
                </th>
                {(activeProposition === 'proposition1' || activeProposition === 'proposition2' || activeProposition === 'proposition3') && (
                  <>
                    <th colSpan={6} className={`px-3 py-3 text-center font-bold ${isDark ? 'bg-orange-200 text-gray-900' : 'bg-orange-100 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Customer Information
                    </th>
                    <th colSpan={6} className={`px-3 py-3 text-center font-bold ${isDark ? 'bg-cyan-200 text-gray-900' : 'bg-cyan-100 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Contact Details
                    </th>
                  </>
                )}
                {activeProposition === 'proposition2' && (
                  <>
                    <th colSpan={3} className={`px-3 py-3 text-center font-bold ${isDark ? 'bg-purple-200 text-gray-900' : 'bg-purple-100 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Tech Stack & Vendor Landscape
                    </th>
                    <th colSpan={6} className={`px-3 py-3 text-center font-bold ${isDark ? 'bg-pink-200 text-gray-900' : 'bg-pink-100 text-gray-900'}`}>
                      Purchasing Behaviour
                    </th>
                  </>
                )}
                {activeProposition === 'proposition3' && (
                  <>
                    <th colSpan={3} className={`px-3 py-3 text-center font-bold ${isDark ? 'bg-purple-200 text-gray-900' : 'bg-purple-100 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Tech Stack & Vendor Landscape
                    </th>
                    <th colSpan={6} className={`px-3 py-3 text-center font-bold ${isDark ? 'bg-pink-200 text-gray-900' : 'bg-pink-100 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Purchasing Behaviour
                    </th>
                    <th colSpan={8} className={`px-3 py-3 text-center font-bold ${isDark ? 'bg-yellow-200 text-gray-900' : 'bg-yellow-100 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Solution Requirements
                    </th>
                    <th colSpan={2} className={`px-3 py-3 text-center font-bold ${isDark ? 'bg-green-200 text-gray-900' : 'bg-green-100 text-gray-900'}`}>
                      CMI Insights
                    </th>
                  </>
                )}
              </tr>
              <tr className={`border-b-2 ${isDark ? 'border-navy-light' : 'border-gray-300'}`}>
                {(activeProposition === 'proposition1' || activeProposition === 'proposition2' || activeProposition === 'proposition3') && (
                  <>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-gray-200 text-gray-900' : 'bg-gray-100 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '60px', maxWidth: '60px' }}>
                      Sr.No.
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-orange-100 text-gray-900' : 'bg-orange-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Customer/Bank Name
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-orange-100 text-gray-900' : 'bg-orange-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Parent Group/Brand
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-orange-100 text-gray-900' : 'bg-orange-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Bank Type
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-orange-100 text-gray-900' : 'bg-orange-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Region/Country Presence
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-orange-100 text-gray-900' : 'bg-orange-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      ATM Footprint (No. of ATM)
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-orange-100 text-gray-900' : 'bg-orange-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Website
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-cyan-100 text-gray-900' : 'bg-cyan-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Key Contact Person
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-cyan-100 text-gray-900' : 'bg-cyan-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Designation/Function
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-cyan-100 text-gray-900' : 'bg-cyan-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Email Address
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-cyan-100 text-gray-900' : 'bg-cyan-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      Phone/WhatsApp Number
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-cyan-100 text-gray-900' : 'bg-cyan-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                      LinkedIn Profile
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-cyan-100 text-gray-900' : 'bg-cyan-50 text-gray-900'} ${(activeProposition === 'proposition2' || activeProposition === 'proposition3') ? `border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}` : ''}`}>
                      Website URL
                    </th>
                  </>
                )}
                {activeProposition === 'proposition2' && (
                  <>
                    {/* Tech Stack & Vendor Landscape - 3 columns */}
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-purple-100 text-gray-900' : 'bg-purple-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Existing ATM Switch/Core Banking
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-purple-100 text-gray-900' : 'bg-purple-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Existing Reconciliation Platform
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-purple-100 text-gray-900' : 'bg-purple-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      ATM & CIT Service Providers
                    </th>
                    {/* Purchasing Behaviour - 6 columns */}
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Primary Motivation
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Upcoming Initiatives/Triggers
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Shrink/Fraud Risk Sensitivity
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Decision Makers
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Procurement Model
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Budget (Approx.)
                    </th>
                  </>
                )}
                {activeProposition === 'proposition3' && (
                  <>
                    {/* Tech Stack & Vendor Landscape - 3 columns */}
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-purple-100 text-gray-900' : 'bg-purple-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Existing ATM Switch/Core Banking
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-purple-100 text-gray-900' : 'bg-purple-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Existing Reconciliation Platform
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-purple-100 text-gray-900' : 'bg-purple-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      ATM & CIT Service Providers
                    </th>
                    {/* Purchasing Behaviour - 6 columns */}
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Primary Motivation
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Upcoming Initiatives/Triggers
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Shrink/Fraud Risk Sensitivity
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Decision Makers
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Procurement Model
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-pink-100 text-gray-900' : 'bg-pink-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Budget (Approx.)
                    </th>
                    {/* Solution Requirements - 8 columns */}
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-yellow-100 text-gray-900' : 'bg-yellow-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Preferred Solution Type (ATM Reconciliation, Dispute, Cash Replenishment, Profitability Analytics, etc.)
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-yellow-100 text-gray-900' : 'bg-yellow-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Supported Device Types (ATM, ITM, Smart CDM, Micro-ATM)
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-yellow-100 text-gray-900' : 'bg-yellow-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Preferred Transaction Model (Cash or Cashless)
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-yellow-100 text-gray-900' : 'bg-yellow-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Technology Preference
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-yellow-100 text-gray-900' : 'bg-yellow-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Integration Needs
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-yellow-100 text-gray-900' : 'bg-yellow-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Deployment Timeline
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-yellow-100 text-gray-900' : 'bg-yellow-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Service Expectations
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-yellow-100 text-gray-900' : 'bg-yellow-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '120px', maxWidth: '120px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Constraints / Risk Considerations
                    </th>
                    {/* CMI Insights - 2 columns */}
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-green-100 text-gray-900' : 'bg-green-50 text-gray-900'} border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '140px', maxWidth: '140px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Customer Benchmarking Summary (Potential Customers/Bank)
                    </th>
                    <th className={`px-3 py-3 text-center font-semibold ${isDark ? 'bg-green-100 text-gray-900' : 'bg-green-50 text-gray-900'}`} style={{ width: '140px', maxWidth: '140px', whiteSpace: 'normal', lineHeight: '1.4', wordWrap: 'break-word' }}>
                      Additional Comments/Notes by CMI Team
                    </th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {getCurrentData().map((row, index) => (
                <tr
                  key={index}
                  className={`border-b ${isDark ? 'border-navy-light hover:bg-navy-dark' : 'border-gray-200 hover:bg-gray-50'} transition-colors`}
                >
                  {(activeProposition === 'proposition1' || activeProposition === 'proposition2' || activeProposition === 'proposition3') && (
                    <>
                      <td className={`px-3 py-3 text-center font-semibold text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`} style={{ width: '60px', maxWidth: '60px' }}>
                        {row.sNo}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.customerName || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.parentGroupBrand || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.bankType || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.regionCountryPresence || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.atmFootprint || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.websiteURL !== 'NN' && row.websiteURL !== 'NA' ? (
                          <a href={`https://${row.websiteURL}`} target="_blank" rel="noopener noreferrer" className="text-electric-blue hover:underline text-xs">
                            {row.websiteURL}
                          </a>
                        ) : row.websiteURL}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.keyContact || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.designation || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.emailAddress !== 'NN' && row.emailAddress !== 'NA' ? (
                          <a href={`mailto:${row.emailAddress}`} className="text-electric-blue hover:underline">
                            {row.emailAddress}
                          </a>
                        ) : row.emailAddress}
                      </td>
                      <td className={`px-3 py-3 text-center text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.phoneWhatsApp || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.linkedinProfile !== 'NN' && row.linkedinProfile !== 'NA' ? (
                          <a href={`https://${row.linkedinProfile}`} target="_blank" rel="noopener noreferrer" className="text-electric-blue hover:underline text-xs">
                            {row.linkedinProfile}
                          </a>
                        ) : row.linkedinProfile}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark ${(activeProposition === 'proposition2' || activeProposition === 'proposition3') ? `border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}` : ''}`}>
                        {row.websiteURL !== 'NN' && row.websiteURL !== 'NA' ? (
                          <a href={`https://${row.websiteURL}`} target="_blank" rel="noopener noreferrer" className="text-electric-blue hover:underline text-xs">
                            {row.websiteURL}
                          </a>
                        ) : row.websiteURL}
                      </td>
                    </>
                  )}
                  {activeProposition === 'proposition2' && (
                    <>
                      {/* Tech Stack & Vendor Landscape - 3 columns */}
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.existingATMSwitchCoreBanking || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.existingReconciliationPlatform || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.atmCITServiceProviders || 'NN'}
                      </td>
                      {/* Purchasing Behaviour - 6 columns */}
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.primaryMotivation || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.upcomingInitiativesTriggers || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.shrinkFraudRiskSensitivity || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.decisionMakers || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.procurementModel || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark`}>
                        {row.budgetApprox || 'NN'}
                      </td>
                    </>
                  )}
                  {activeProposition === 'proposition3' && (
                    <>
                      {/* Tech Stack & Vendor Landscape - 3 columns */}
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.existingATMSwitchCoreBanking || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.existingReconciliationPlatform || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.atmCITServiceProviders || 'NN'}
                      </td>
                      {/* Purchasing Behaviour - 6 columns */}
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.primaryMotivation || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.upcomingInitiativesTriggers || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.shrinkFraudRiskSensitivity || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.decisionMakers || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.procurementModel || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.budgetApprox || 'NN'}
                      </td>
                      {/* Solution Requirements - 8 columns */}
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.preferredSolutionType || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.supportedDeviceTypes || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.preferredTransactionModel || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.technologyPreference || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.integrationNeeds || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.deploymentTimeline || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.serviceExpectations || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.constraintsRiskConsiderations || 'NN'}
                      </td>
                      {/* CMI Insights - 2 columns */}
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark border-r ${isDark ? 'border-gray-400' : 'border-gray-300'}`}>
                        {row.customerBenchmarkingSummary || 'NN'}
                      </td>
                      <td className={`px-3 py-3 text-text-secondary-light dark:text-text-secondary-dark`}>
                        {row.additionalCommercialNotes || 'NN'}
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

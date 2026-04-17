import React, { useState, useEffect, useMemo, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, ComposedChart, ScatterChart, Scatter, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, AreaChart, Area } from 'recharts';
import { Clock, FileText, Globe, ChevronRight, CheckCircle, AlertTriangle, AlertCircle, Users, Building2, Target, TrendingUp, Filter, Download, Plus, Search, Settings, Bell, X, Edit3, Trash2, Eye, Timer, Shield, Briefcase, ChevronDown, Save, RefreshCw, Link, Mail, Send, Copy, Check, Gauge, UserCheck, FileCheck, ClipboardCheck, Sparkles, Bot, BrainCircuit, ArrowRight, ListChecks, PanelLeftClose, PanelLeft, LogOut, Clock3, Hourglass, CheckCheck, ShieldCheck, Loader2, Wifi, WifiOff, Upload, Banknote, Home, ChevronUp, Folder, FolderOpen, File, FilePlus, Paperclip, MessageSquare, FileSearch, UserCircle, Share2, Lock, Unlock, ArrowUpFromLine, ExternalLink, Zap, Wand2, StickyNote, BookOpen, GitBranch, Layers, Award, FileSignature, FileDown, MessageCircle, Send as SendIcon, Maximize2, Minimize2, ChevronLeft, Package, Archive, AlertOctagon, History, Image as ImageIcon, FileSpreadsheet, FileCode, FileArchive, Info, ThumbsUp, Monitor, Smartphone, BarChart2, Database, Calculator, Sigma, Activity, Calendar, CalendarRange, CalendarDays, LayoutDashboard, Library, Puzzle, Languages, Flag, TrendingDown, BellRing, Inbox, Circle, PlayCircle, HelpCircle, Star, Award as AwardIcon, Medal, CircleCheck, CircleX, CircleDashed, Workflow, Bot as BotIcon, ScanLine, Fingerprint, Hash, Percent, DollarSign, Receipt, PieChart as PieIcon, LineChart as LineIcon, BarChart as BarIcon, Radar as RadarIcon } from 'lucide-react';

const BDOAuditPlatformV5 = () => {
  // ============================================
  // I18N - SWAHILI TRANSLATIONS
  // ============================================
  const translations = {
    en: {
      dashboard: 'Dashboard', universe: 'Audit Universe', findings: 'Findings',
      workingPapers: 'Working Papers', pbc: 'PBC Portal', time: 'Time & Billing',
      team: 'Team', reports: 'Reports', analytics: 'Data Analytics', planning: 'Multi-Year Plan',
      orct: 'ORCT Library', conformance: 'IIA Conformance', notifications: 'Notifications',
      allClients: 'All Clients', portfolioView: 'Portfolio View', clientPortal: 'Client Portal',
      bdoStaff: 'BDO Staff', online: 'Online', offline: 'Offline', syncing: 'Syncing',
      totalBudget: 'Total Budget', feesBilled: 'Fees Billed', openFindings: 'Open Findings',
      activeAudits: 'Active Audits', critical: 'Critical', high: 'High', medium: 'Medium', low: 'Low',
      welcome: 'Welcome', engagementBudget: 'Engagement Budget', contactPerson: 'Contact Person',
      aiAssistant: 'AI Assistant', search: 'Search', filter: 'Filter', export: 'Export',
      newFinding: 'New Finding', viewAll: 'View All', close: 'Close', save: 'Save',
      approve: 'Approve', reject: 'Reject', edit: 'Edit', delete: 'Delete', view: 'View',
      clientFindings: 'Findings Requiring Your Attention', submitResponse: 'Submit Response',
      documentRequests: 'Document Requests from BDO', uploadDocs: 'Upload Documents',
      contactBDO: 'Contact BDO', submitted: 'Submitted', overdue: 'OVERDUE',
    },
    sw: {
      dashboard: 'Dashibodi', universe: 'Ulimwengu wa Ukaguzi', findings: 'Matokeo',
      workingPapers: 'Nyaraka za Kazi', pbc: 'Lango la PBC', time: 'Muda na Bili',
      team: 'Timu', reports: 'Ripoti', analytics: 'Uchambuzi wa Data', planning: 'Mpango wa Miaka',
      orct: 'Maktaba ya ORCT', conformance: 'Utii wa IIA', notifications: 'Arifa',
      allClients: 'Wateja Wote', portfolioView: 'Mtazamo wa Kikundi', clientPortal: 'Lango la Mteja',
      bdoStaff: 'Wafanyakazi wa BDO', online: 'Mtandaoni', offline: 'Bila Mtandao', syncing: 'Inasawazisha',
      totalBudget: 'Bajeti Jumla', feesBilled: 'Ada Zilizopigwa', openFindings: 'Matokeo Yaliyo Wazi',
      activeAudits: 'Ukaguzi Unaoendelea', critical: 'Hatari Kubwa', high: 'Juu', medium: 'Wastani', low: 'Chini',
      welcome: 'Karibu', engagementBudget: 'Bajeti ya Ushirikiano', contactPerson: 'Mtu wa Mawasiliano',
      aiAssistant: 'Msaidizi wa AI', search: 'Tafuta', filter: 'Chuja', export: 'Hamisha',
      newFinding: 'Tokeo Jipya', viewAll: 'Tazama Zote', close: 'Funga', save: 'Hifadhi',
      approve: 'Idhinisha', reject: 'Kataa', edit: 'Hariri', delete: 'Futa', view: 'Tazama',
      clientFindings: 'Matokeo Yanayohitaji Uangalifu Wako', submitResponse: 'Wasilisha Jibu',
      documentRequests: 'Maombi ya Nyaraka kutoka BDO', uploadDocs: 'Pakia Nyaraka',
      contactBDO: 'Wasiliana na BDO', submitted: 'Imewasilishwa', overdue: 'IMECHELEWA',
    }
  };

  // ============================================
  // STORAGE UTILITIES
  // ============================================
  const saveToLocal = (key, data) => {
    try { localStorage.setItem(`bdo_v5_${key}`, JSON.stringify(data)); return true; }
    catch (e) { return false; }
  };
  const loadFromLocal = (key, defaultValue) => {
    try {
      const stored = localStorage.getItem(`bdo_v5_${key}`);
      return stored ? JSON.parse(stored) : defaultValue;
    } catch (e) { return defaultValue; }
  };

  // ============================================
  // USERS & ROLES
  // ============================================
  const userRoles = [
    { id: 'partner', title: 'Partner/Director', level: '-', rate: 15000, color: '#dc2626' },
    { id: 'senior_manager', title: 'Senior Manager', level: '-', rate: 12000, color: '#ea580c' },
    { id: 'm1', title: 'Manager 1 (M1)', level: 'Highest', rate: 10000, color: '#d97706' },
    { id: 'm2', title: 'Manager 2 (M2)', level: 'Mid', rate: 8500, color: '#ca8a04' },
    { id: 'm3', title: 'Manager 3 (M3)', level: 'Entry', rate: 7000, color: '#65a30d' },
    { id: 'senior1', title: 'Audit Senior 1', level: 'Highest', rate: 6000, color: '#16a34a' },
    { id: 'senior2', title: 'Audit Senior 2', level: 'Mid', rate: 5000, color: '#0d9488' },
    { id: 'senior3', title: 'Audit Senior 3', level: 'Entry', rate: 4000, color: '#0891b2' },
    { id: 'semi_senior', title: 'Audit Semi Senior', level: '-', rate: 3000, color: '#2563eb' },
    { id: 'associate', title: 'Associate', level: 'Entry', rate: 2000, color: '#7c3aed' },
  ];

  const [users] = useState([
    { id: 'U001', name: 'James Mwangi', email: 'james.mwangi@bdo.co.ke', role: 'partner', clients: ['all'], avatar: 'JM' },
    { id: 'U002', name: 'Grace Wanjiku', email: 'grace.wanjiku@bdo.co.ke', role: 'senior_manager', clients: ['SAF', 'KCB'], avatar: 'GW' },
    { id: 'U003', name: 'Peter Ochieng', email: 'peter.ochieng@bdo.co.ke', role: 'm1', clients: ['EABL', 'KPLC'], avatar: 'PO' },
    { id: 'U004', name: 'Faith Njeri', email: 'faith.njeri@bdo.co.ke', role: 'm2', clients: ['SAF', 'BAM'], avatar: 'FN' },
    { id: 'U005', name: 'Daniel Kiprop', email: 'daniel.kiprop@bdo.co.ke', role: 'm3', clients: ['KCB', 'KPLC'], avatar: 'DK' },
    { id: 'U006', name: 'Sarah Akinyi', email: 'sarah.akinyi@bdo.co.ke', role: 'senior1', clients: ['SAF'], avatar: 'SA' },
    { id: 'U007', name: 'Kevin Mutua', email: 'kevin.mutua@bdo.co.ke', role: 'senior1', clients: ['KCB'], avatar: 'KM' },
    { id: 'U008', name: 'Lucy Muthoni', email: 'lucy.muthoni@bdo.co.ke', role: 'senior2', clients: ['EABL'], avatar: 'LM' },
    { id: 'U009', name: 'Brian Otieno', email: 'brian.otieno@bdo.co.ke', role: 'senior2', clients: ['KPLC'], avatar: 'BO' },
    { id: 'U010', name: 'Anne Chebet', email: 'anne.chebet@bdo.co.ke', role: 'senior3', clients: ['BAM'], avatar: 'AC' },
    { id: 'U011', name: 'Victor Kamau', email: 'victor.kamau@bdo.co.ke', role: 'semi_senior', clients: ['SAF', 'KCB'], avatar: 'VK' },
    { id: 'U012', name: 'Mercy Wambui', email: 'mercy.wambui@bdo.co.ke', role: 'semi_senior', clients: ['EABL', 'KPLC'], avatar: 'MW' },
    { id: 'U013', name: 'Joseph Kibet', email: 'joseph.kibet@bdo.co.ke', role: 'associate', clients: ['SAF'], avatar: 'JK' },
    { id: 'U014', name: 'Diana Moraa', email: 'diana.moraa@bdo.co.ke', role: 'associate', clients: ['KCB', 'BAM'], avatar: 'DM' },
    { id: 'U015', name: 'Samuel Njoroge', email: 'samuel.njoroge@bdo.co.ke', role: 'associate', clients: ['EABL'], avatar: 'SN' },
  ]);

  const [currentUser] = useState(users[0]);

  // ============================================
  // CLIENTS
  // ============================================
  const [clients] = useState([
    { id: 'SAF', name: 'Safaricom PLC', industry: 'Telecommunications', logo: '📱', color: '#00A651', contactPerson: 'Michael Ndegwa', contactEmail: 'm.ndegwa@safaricom.co.ke', engagementBudget: 4500000, contractStart: '2024-01-01', contractEnd: '2024-12-31' },
    { id: 'KCB', name: 'Kenya Commercial Bank', industry: 'Banking', logo: '🏦', color: '#00529B', contactPerson: 'Jane Wambui', contactEmail: 'j.wambui@kcbgroup.com', engagementBudget: 6200000, contractStart: '2024-01-01', contractEnd: '2024-12-31' },
    { id: 'EABL', name: 'East African Breweries Ltd', industry: 'Manufacturing', logo: '🍺', color: '#C41E3A', contactPerson: 'John Omondi', contactEmail: 'j.omondi@eabl.com', engagementBudget: 3800000, contractStart: '2024-01-01', contractEnd: '2024-12-31' },
    { id: 'KPLC', name: 'Kenya Power & Lighting Co', industry: 'Energy', logo: '⚡', color: '#FF6B00', contactPerson: 'Mary Achieng', contactEmail: 'm.achieng@kplc.co.ke', engagementBudget: 5100000, contractStart: '2024-01-01', contractEnd: '2024-12-31' },
    { id: 'BAM', name: 'Bamburi Cement', industry: 'Construction', logo: '🏗️', color: '#1E3A8A', contactPerson: 'David Kariuki', contactEmail: 'd.kariuki@lafarge.com', engagementBudget: 2900000, contractStart: '2024-01-01', contractEnd: '2024-12-31' },
  ]);

  // ============================================
  // CLIENT DATA
  // ============================================
  const [clientData] = useState({
    SAF: {
      auditUniverse: [
        { id: 'SAF-AU-001', name: 'M-Pesa Controls', category: 'Technology', riskRating: 'Critical', riskScore: 92, lastAudit: '2023-09-15', frequency: 'Quarterly', owner: 'M-Pesa Division' },
        { id: 'SAF-AU-002', name: 'Network Security', category: 'Technology', riskRating: 'High', riskScore: 78, lastAudit: '2023-11-20', frequency: 'Annual', owner: 'CTO Office' },
        { id: 'SAF-AU-003', name: 'Revenue Assurance', category: 'Finance', riskRating: 'High', riskScore: 75, lastAudit: '2023-10-10', frequency: 'Semi-Annual', owner: 'CFO Office' },
        { id: 'SAF-AU-004', name: 'Data Privacy', category: 'Compliance', riskRating: 'Critical', riskScore: 88, lastAudit: '2024-01-15', frequency: 'Quarterly', owner: 'DPO' },
      ],
      audits: [
        { id: 'AUD-SAF-2024-001', name: 'M-Pesa Q1 Controls', status: 'In Progress', progress: 65, risk: 'Critical', lead: 'U006', budgetHours: 280, actualHours: 182 },
        { id: 'AUD-SAF-2024-002', name: 'Network Security Assessment', status: 'Planning', progress: 20, risk: 'High', lead: 'U002', budgetHours: 200, actualHours: 40 },
      ],
      findings: [
        { id: 'F-SAF-001', auditId: 'AUD-SAF-2024-001', title: 'M-Pesa Transaction Limit Override Controls', severity: 'Critical', status: 'Open', owner: 'M-Pesa Tech Lead', dueDate: '2024-04-30', description: 'Override controls for M-Pesa transaction limits lack secondary approval.' },
        { id: 'F-SAF-002', auditId: 'AUD-SAF-2024-001', title: 'Agent Float Reconciliation Gaps', severity: 'High', status: 'In Remediation', owner: 'Agent Ops Manager', dueDate: '2024-05-15', description: 'Variances noted for 4 of 15 agents tested.' },
      ],
      timeEntries: [
        { id: 'T1', date: '2024-03-15', userId: 'U006', auditId: 'AUD-SAF-2024-001', hours: 8, billable: true, approved: true },
        { id: 'T2', date: '2024-03-16', userId: 'U006', auditId: 'AUD-SAF-2024-001', hours: 6, billable: true, approved: true },
      ],
    },
    KCB: {
      auditUniverse: [
        { id: 'KCB-AU-001', name: 'Credit Risk Management', category: 'Risk', riskRating: 'Critical', riskScore: 90, lastAudit: '2023-12-01', frequency: 'Quarterly', owner: 'CRO' },
        { id: 'KCB-AU-002', name: 'AML Compliance', category: 'Compliance', riskRating: 'Critical', riskScore: 88, lastAudit: '2024-01-20', frequency: 'Quarterly', owner: 'Compliance Dir' },
        { id: 'KCB-AU-003', name: 'Treasury Operations', category: 'Finance', riskRating: 'High', riskScore: 76, lastAudit: '2023-10-15', frequency: 'Semi-Annual', owner: 'Treasury Mgr' },
      ],
      audits: [
        { id: 'AUD-KCB-2024-001', name: 'Q1 AML Compliance Review', status: 'In Progress', progress: 75, risk: 'Critical', lead: 'U007', budgetHours: 320, actualHours: 240 },
        { id: 'AUD-KCB-2024-002', name: 'Credit Risk Assessment', status: 'Review', progress: 90, risk: 'Critical', lead: 'U002', budgetHours: 400, actualHours: 360 },
      ],
      findings: [
        { id: 'F-KCB-001', auditId: 'AUD-KCB-2024-002', title: 'Loan Approval Authority Matrix Gaps', severity: 'Critical', status: 'Open', owner: 'Credit Committee', dueDate: '2024-04-15', description: 'Single officer can approve loans above threshold.' },
        { id: 'F-KCB-002', auditId: 'AUD-KCB-2024-001', title: 'STR Filing Delays', severity: 'High', status: 'In Remediation', owner: 'AML Officer', dueDate: '2024-04-30', description: 'STRs averaging 7 days vs. required 3 days.' },
      ],
      timeEntries: [
        { id: 'T3', date: '2024-03-10', userId: 'U007', auditId: 'AUD-KCB-2024-001', hours: 8, billable: true, approved: true },
      ],
    },
    EABL: {
      auditUniverse: [
        { id: 'EABL-AU-001', name: 'Inventory Management', category: 'Operations', riskRating: 'High', riskScore: 72, lastAudit: '2023-10-20', frequency: 'Semi-Annual', owner: 'Supply Chain Dir' },
        { id: 'EABL-AU-002', name: 'Excise Tax Compliance', category: 'Compliance', riskRating: 'Critical', riskScore: 85, lastAudit: '2023-12-15', frequency: 'Quarterly', owner: 'Tax Mgr' },
      ],
      audits: [
        { id: 'AUD-EABL-2024-001', name: 'Excise Compliance Q1', status: 'In Progress', progress: 55, risk: 'Critical', lead: 'U008', budgetHours: 180, actualHours: 99 },
      ],
      findings: [
        { id: 'F-EABL-001', auditId: 'AUD-EABL-2024-001', title: 'EGMS Reconciliation Variances', severity: 'High', status: 'Open', owner: 'Tax Mgr', dueDate: '2024-05-10', description: 'EGMS variances noted in Jan-Feb.' },
      ],
      timeEntries: [
        { id: 'T4', date: '2024-03-15', userId: 'U008', auditId: 'AUD-EABL-2024-001', hours: 8, billable: true, approved: true },
      ],
    },
    KPLC: {
      auditUniverse: [
        { id: 'KPLC-AU-001', name: 'Revenue Collection', category: 'Finance', riskRating: 'Critical', riskScore: 88, lastAudit: '2023-11-25', frequency: 'Quarterly', owner: 'Commercial Dir' },
        { id: 'KPLC-AU-002', name: 'Procurement', category: 'Operations', riskRating: 'Critical', riskScore: 82, lastAudit: '2024-01-10', frequency: 'Semi-Annual', owner: 'Procurement Dir' },
      ],
      audits: [
        { id: 'AUD-KPLC-2024-002', name: 'Procurement Review', status: 'In Progress', progress: 40, risk: 'Critical', lead: 'U003', budgetHours: 280, actualHours: 112 },
      ],
      findings: [
        { id: 'F-KPLC-001', auditId: 'AUD-KPLC-2024-002', title: 'Tender Evaluation Documentation Gaps', severity: 'High', status: 'Open', owner: 'Procurement Mgr', dueDate: '2024-05-30', description: 'Documentation lacks justification in 3 of 10 tenders.' },
      ],
      timeEntries: [
        { id: 'T5', date: '2024-03-18', userId: 'U003', auditId: 'AUD-KPLC-2024-002', hours: 8, billable: true, approved: true },
      ],
    },
    BAM: {
      auditUniverse: [
        { id: 'BAM-AU-001', name: 'Environmental Compliance', category: 'Compliance', riskRating: 'High', riskScore: 74, lastAudit: '2023-10-30', frequency: 'Annual', owner: 'EHS Mgr' },
      ],
      audits: [
        { id: 'AUD-BAM-2024-001', name: 'Environmental Compliance Review', status: 'Review', progress: 85, risk: 'High', lead: 'U010', budgetHours: 160, actualHours: 136 },
      ],
      findings: [
        { id: 'F-BAM-001', auditId: 'AUD-BAM-2024-001', title: 'Emissions Monitoring Frequency', severity: 'Medium', status: 'In Remediation', owner: 'EHS Mgr', dueDate: '2024-04-30', description: 'Monthly vs. recommended bi-weekly.' },
      ],
      timeEntries: [
        { id: 'T6', date: '2024-03-10', userId: 'U010', auditId: 'AUD-BAM-2024-001', hours: 8, billable: true, approved: true },
      ],
    },
  });

  // ============================================
  // ORCT LIBRARY (Objectives, Risks, Controls, Tests)
  // ============================================
  const [orctLibrary] = useState([
    {
      id: 'ORCT-001', category: 'Financial Reporting', title: 'Revenue Recognition Accuracy',
      objective: 'Ensure revenue is recognized in accordance with IFRS 15',
      risks: ['Premature revenue recognition', 'Cut-off errors', 'Incorrect allocation of transaction price'],
      controls: ['Automated revenue cut-off checks', 'Management review of revenue journals', 'System-enforced pricing validation'],
      tests: ['Sample 40 transactions across periods', 'Test 100% of >KES 5M transactions', 'Analytical review of revenue trends'],
      usedInAudits: ['AUD-SAF-2024-001', 'AUD-EABL-2024-001'], timesUsed: 12, industry: 'All',
    },
    {
      id: 'ORCT-002', category: 'AML/Compliance', title: 'Customer Due Diligence (CDD)',
      objective: 'Verify proper KYC/CDD procedures for all new accounts',
      risks: ['Onboarding high-risk customers', 'Incomplete PEP screening', 'Sanction list violations'],
      controls: ['System-enforced KYC checklist', 'Independent review of high-risk onboarding', 'Daily sanction screening'],
      tests: ['Sample 50 new accounts', 'Test PEP/sanctions matches', 'Review escalation procedures'],
      usedInAudits: ['AUD-KCB-2024-001'], timesUsed: 8, industry: 'Banking',
    },
    {
      id: 'ORCT-003', category: 'IT/Cyber', title: 'Privileged Access Management',
      objective: 'Ensure privileged access is granted and monitored appropriately',
      risks: ['Unauthorized privileged access', 'Standing privileges without justification', 'Lack of monitoring'],
      controls: ['Just-in-time privilege escalation', 'Quarterly access reviews', 'Privileged session logging'],
      tests: ['Sample 30 privileged users', 'Test approval workflow', 'Review session logs for anomalies'],
      usedInAudits: ['AUD-SAF-2024-002'], timesUsed: 6, industry: 'All',
    },
    {
      id: 'ORCT-004', category: 'Procurement', title: 'Tender Evaluation Integrity',
      objective: 'Ensure tenders are evaluated fairly and documented adequately',
      risks: ['Bias in evaluation', 'Inadequate documentation', 'Conflict of interest'],
      controls: ['Multi-member evaluation panel', 'Conflict of interest declarations', 'Documented scoring criteria'],
      tests: ['Sample 15 tenders above threshold', 'Review evaluation scoresheets', 'Verify COI declarations'],
      usedInAudits: ['AUD-KPLC-2024-002'], timesUsed: 5, industry: 'All',
    },
    {
      id: 'ORCT-005', category: 'Tax', title: 'Excise Duty Compliance',
      objective: 'Ensure compliance with KRA Excise Duty Act',
      risks: ['EGMS reconciliation variances', 'Unreported excise goods', 'Incorrect excise rates'],
      controls: ['Daily EGMS reconciliation', 'Monthly excise duty returns review', 'KRA audit trail'],
      tests: ['Sample 30 days of production', 'Reconcile EGMS to production', 'Verify duty calculations'],
      usedInAudits: ['AUD-EABL-2024-001'], timesUsed: 4, industry: 'Manufacturing',
    },
    {
      id: 'ORCT-006', category: 'Mobile Money', title: 'Agent Float Management',
      objective: 'Ensure agent float is accurately managed and reconciled',
      risks: ['Float theft or misuse', 'Reconciliation delays', 'System-physical variance'],
      controls: ['Daily float reconciliation', 'Physical cash counts', 'Agent performance monitoring'],
      tests: ['Sample 25 agents', 'Test reconciliation timeliness', 'Physical float counts'],
      usedInAudits: ['AUD-SAF-2024-001'], timesUsed: 3, industry: 'Telecoms',
    },
  ]);

  // ============================================
  // MULTI-YEAR AUDIT PLAN
  // ============================================
  const [multiYearPlan] = useState([
    // 2024
    { id: 'PLAN-001', year: 2024, quarter: 'Q1', clientId: 'SAF', auditName: 'M-Pesa Controls Review', estimatedHours: 280, leadRole: 'senior1', status: 'In Progress', priority: 'Critical' },
    { id: 'PLAN-002', year: 2024, quarter: 'Q1', clientId: 'KCB', auditName: 'AML Compliance Review', estimatedHours: 320, leadRole: 'senior1', status: 'In Progress', priority: 'Critical' },
    { id: 'PLAN-003', year: 2024, quarter: 'Q1', clientId: 'KCB', auditName: 'Credit Risk Assessment', estimatedHours: 400, leadRole: 'senior_manager', status: 'Review', priority: 'Critical' },
    { id: 'PLAN-004', year: 2024, quarter: 'Q1', clientId: 'EABL', auditName: 'Excise Compliance', estimatedHours: 180, leadRole: 'senior2', status: 'In Progress', priority: 'High' },
    { id: 'PLAN-005', year: 2024, quarter: 'Q1', clientId: 'BAM', auditName: 'Environmental Compliance', estimatedHours: 160, leadRole: 'senior3', status: 'Review', priority: 'High' },
    { id: 'PLAN-006', year: 2024, quarter: 'Q2', clientId: 'SAF', auditName: 'Network Security Assessment', estimatedHours: 200, leadRole: 'senior_manager', status: 'Planning', priority: 'High' },
    { id: 'PLAN-007', year: 2024, quarter: 'Q2', clientId: 'KPLC', auditName: 'Billing Systems Audit', estimatedHours: 350, leadRole: 'senior2', status: 'Planning', priority: 'Critical' },
    { id: 'PLAN-008', year: 2024, quarter: 'Q2', clientId: 'KPLC', auditName: 'Procurement Review', estimatedHours: 280, leadRole: 'm1', status: 'In Progress', priority: 'Critical' },
    { id: 'PLAN-009', year: 2024, quarter: 'Q3', clientId: 'SAF', auditName: 'Revenue Assurance', estimatedHours: 240, leadRole: 'senior1', status: 'Scheduled', priority: 'High' },
    { id: 'PLAN-010', year: 2024, quarter: 'Q3', clientId: 'KCB', auditName: 'Treasury Operations', estimatedHours: 300, leadRole: 'senior_manager', status: 'Scheduled', priority: 'High' },
    { id: 'PLAN-011', year: 2024, quarter: 'Q4', clientId: 'SAF', auditName: 'Customer Data Privacy', estimatedHours: 220, leadRole: 'senior1', status: 'Scheduled', priority: 'Critical' },
    { id: 'PLAN-012', year: 2024, quarter: 'Q4', clientId: 'EABL', auditName: 'Inventory Management', estimatedHours: 180, leadRole: 'senior2', status: 'Scheduled', priority: 'High' },
    // 2025
    { id: 'PLAN-013', year: 2025, quarter: 'Q1', clientId: 'SAF', auditName: 'M-Pesa Controls (Annual)', estimatedHours: 300, leadRole: 'senior1', status: 'Planned', priority: 'Critical' },
    { id: 'PLAN-014', year: 2025, quarter: 'Q1', clientId: 'KCB', auditName: 'AML Compliance (Annual)', estimatedHours: 340, leadRole: 'senior1', status: 'Planned', priority: 'Critical' },
    { id: 'PLAN-015', year: 2025, quarter: 'Q2', clientId: 'SAF', auditName: 'ESG Readiness Assessment', estimatedHours: 180, leadRole: 'senior_manager', status: 'Planned', priority: 'Medium' },
    { id: 'PLAN-016', year: 2025, quarter: 'Q2', clientId: 'KCB', auditName: 'IFRS 9 Implementation Review', estimatedHours: 400, leadRole: 'senior_manager', status: 'Planned', priority: 'High' },
    { id: 'PLAN-017', year: 2025, quarter: 'Q3', clientId: 'EABL', auditName: 'Supply Chain Audit', estimatedHours: 220, leadRole: 'senior2', status: 'Planned', priority: 'Medium' },
    { id: 'PLAN-018', year: 2025, quarter: 'Q3', clientId: 'KPLC', auditName: 'Billing Systems (Annual)', estimatedHours: 380, leadRole: 'senior2', status: 'Planned', priority: 'Critical' },
    { id: 'PLAN-019', year: 2025, quarter: 'Q4', clientId: 'BAM', auditName: 'Health & Safety Audit', estimatedHours: 200, leadRole: 'senior3', status: 'Planned', priority: 'High' },
    // 2026
    { id: 'PLAN-020', year: 2026, quarter: 'Q1', clientId: 'SAF', auditName: 'M-Pesa Controls (Annual)', estimatedHours: 300, leadRole: 'senior1', status: 'Draft', priority: 'Critical' },
    { id: 'PLAN-021', year: 2026, quarter: 'Q2', clientId: 'KCB', auditName: 'Cybersecurity Audit', estimatedHours: 350, leadRole: 'senior_manager', status: 'Draft', priority: 'Critical' },
    { id: 'PLAN-022', year: 2026, quarter: 'Q3', clientId: 'KPLC', auditName: 'Grid Infrastructure Audit', estimatedHours: 280, leadRole: 'senior2', status: 'Draft', priority: 'High' },
  ]);

  // ============================================
  // DATA ANALYTICS DATA
  // ============================================
  const [analyticsTests] = useState([
    { id: 'DA-001', name: 'Benford\'s Law Analysis', description: 'Detect anomalies in transaction amounts', type: 'benford', category: 'Financial', auditId: 'AUD-SAF-2024-001' },
    { id: 'DA-002', name: 'Duplicate Transaction Detection', description: 'Identify potentially duplicate payments', type: 'duplicate', category: 'Financial', auditId: 'AUD-KCB-2024-001' },
    { id: 'DA-003', name: 'Journal Entry Anomaly Detection', description: 'Flag unusual journal entries', type: 'journal', category: 'Financial', auditId: 'AUD-KCB-2024-002' },
    { id: 'DA-004', name: 'Weekend/Holiday Transactions', description: 'Transactions outside business hours', type: 'timing', category: 'Operational', auditId: 'AUD-SAF-2024-001' },
    { id: 'DA-005', name: 'Vendor Duplicate Analysis', description: 'Identify duplicate vendors (name/bank)', type: 'vendor', category: 'Procurement', auditId: 'AUD-KPLC-2024-002' },
    { id: 'DA-006', name: 'Round Number Analysis', description: 'Unusual frequency of round amounts', type: 'round', category: 'Financial', auditId: 'AUD-EABL-2024-001' },
  ]);

  // Benford's Law expected distribution (first digit)
  const benfordExpected = [
    { digit: 1, expected: 30.1, observed: 29.4 },
    { digit: 2, expected: 17.6, observed: 18.2 },
    { digit: 3, expected: 12.5, observed: 11.8 },
    { digit: 4, expected: 9.7, observed: 8.9 },
    { digit: 5, expected: 7.9, observed: 12.3 }, // anomaly
    { digit: 6, expected: 6.7, observed: 5.4 },
    { digit: 7, expected: 5.8, observed: 6.1 },
    { digit: 8, expected: 5.1, observed: 4.2 },
    { digit: 9, expected: 4.6, observed: 3.7 },
  ];

  // Sample duplicate findings
  const duplicateFindings = [
    { id: 1, type: 'Exact Duplicate', count: 3, amount: 450000, risk: 'High', description: 'Same amount, vendor, and date' },
    { id: 2, type: 'Similar Amounts', count: 12, amount: 2340000, risk: 'Medium', description: 'Near-duplicate amounts within 1% variance' },
    { id: 3, type: 'Split Transactions', count: 5, amount: 890000, risk: 'High', description: 'Transactions split to avoid approval threshold' },
    { id: 4, type: 'Same Day Duplicates', count: 8, amount: 670000, risk: 'Medium', description: 'Same vendor, same day, different amounts' },
  ];

  // ============================================
  // NOTIFICATIONS
  // ============================================
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'warning', title: 'Finding Due in 3 Days', message: 'F-SAF-001 (Critical) target date approaching', time: '10 min ago', read: false, client: 'SAF' },
    { id: 2, type: 'info', title: 'AI Insight Available', message: 'AI detected pattern: 3 clients show procurement weaknesses', time: '1 hour ago', read: false, client: 'all' },
    { id: 3, type: 'success', title: 'Working Paper Approved', message: 'WP-002 approved by Grace Wanjiku', time: '2 hours ago', read: false, client: 'SAF' },
    { id: 4, type: 'error', title: 'PBC Request Overdue', message: 'PBC-KCB-002 is 5 days overdue', time: '3 hours ago', read: false, client: 'KCB' },
    { id: 5, type: 'info', title: 'New ORCT Template Added', message: 'Environmental Compliance template by Anne Chebet', time: '1 day ago', read: true, client: 'all' },
    { id: 6, type: 'warning', title: 'IIA Standard Update', message: 'New 2025 Standard on Technology Governance effective', time: '2 days ago', read: true, client: 'all' },
  ]);

  // ============================================
  // IIA STANDARDS CONFORMANCE
  // ============================================
  const iiaStandards = [
    { id: '1', domain: 'Purpose of Internal Auditing', standards: [
      { id: '1.1', title: 'Purpose of Internal Auditing', conformance: 95, status: 'Conforms', evidence: 4, gaps: 0 },
    ]},
    { id: '2', domain: 'Ethics and Professionalism', standards: [
      { id: '2.1', title: 'Integrity', conformance: 100, status: 'Conforms', evidence: 6, gaps: 0 },
      { id: '2.2', title: 'Objectivity', conformance: 92, status: 'Conforms', evidence: 8, gaps: 1 },
      { id: '2.3', title: 'Professional Competence', conformance: 88, status: 'Conforms', evidence: 12, gaps: 2 },
      { id: '2.4', title: 'Due Professional Care', conformance: 94, status: 'Conforms', evidence: 10, gaps: 1 },
      { id: '2.5', title: 'Confidentiality', conformance: 98, status: 'Conforms', evidence: 5, gaps: 0 },
    ]},
    { id: '3', domain: 'Governing Internal Audit', standards: [
      { id: '3.1', title: 'Authorized by the Board', conformance: 100, status: 'Conforms', evidence: 3, gaps: 0 },
      { id: '3.2', title: 'Board Approved IA Mandate', conformance: 90, status: 'Conforms', evidence: 4, gaps: 1 },
    ]},
    { id: '4', domain: 'Managing Internal Audit', standards: [
      { id: '4.1', title: 'Internal Audit Strategy', conformance: 85, status: 'Generally Conforms', evidence: 6, gaps: 2 },
      { id: '4.2', title: 'Internal Audit Plan', conformance: 92, status: 'Conforms', evidence: 15, gaps: 1 },
      { id: '4.3', title: 'Financial Resource Mgmt', conformance: 88, status: 'Conforms', evidence: 8, gaps: 1 },
      { id: '4.4', title: 'Human Resource Mgmt', conformance: 82, status: 'Generally Conforms', evidence: 10, gaps: 3 },
      { id: '4.5', title: 'Technology Resource Mgmt', conformance: 75, status: 'Partially Conforms', evidence: 6, gaps: 4 },
    ]},
    { id: '5', domain: 'Performing Internal Audit Services', standards: [
      { id: '5.1', title: 'Engagement Communication', conformance: 96, status: 'Conforms', evidence: 20, gaps: 0 },
      { id: '5.2', title: 'Engagement Risk Assessment', conformance: 94, status: 'Conforms', evidence: 18, gaps: 1 },
      { id: '5.3', title: 'Engagement Objectives & Scope', conformance: 98, status: 'Conforms', evidence: 22, gaps: 0 },
      { id: '5.4', title: 'Engagement Resources', conformance: 90, status: 'Conforms', evidence: 15, gaps: 2 },
      { id: '5.5', title: 'Engagement Work Program', conformance: 95, status: 'Conforms', evidence: 25, gaps: 1 },
    ]},
  ];

  // ============================================
  // APP STATE
  // ============================================
  const [activeModule, setActiveModule] = useState('dashboard');
  const [selectedClient, setSelectedClient] = useState('all');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showClientSelector, setShowClientSelector] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [viewMode, setViewMode] = useState('bdo');
  const [language, setLanguage] = useState('en');
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedDATest, setSelectedDATest] = useState('benford');
  const [selectedORCT, setSelectedORCT] = useState(null);
  const [selectedYear, setSelectedYear] = useState(2024);

  // AI Assistant
  const [aiOpen, setAiOpen] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    { role: 'assistant', content: '👋 Hello! I\'m your BDO Audit AI Assistant powered by Claude.\n\n**V5.0 New Capabilities:**\n• 📊 Analyze data analytics results & flag anomalies\n• 📅 Suggest multi-year audit plans based on risk trends\n• 📚 Recommend ORCT templates for new engagements\n• 🎯 Map engagements to IIA Standards\n• 🌍 Translate findings to Swahili\n• ✍️ Draft findings using IIA format\n\nWhat would you like help with?' }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const aiScrollRef = useRef(null);

  const t = translations[language]; // current translations

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (aiScrollRef.current) aiScrollRef.current.scrollTop = aiScrollRef.current.scrollHeight;
  }, [aiMessages, aiLoading]);

  // ============================================
  // HELPERS
  // ============================================
  const getUserRole = (userId) => {
    const u = users.find(x => x.id === userId);
    return userRoles.find(r => r.id === u?.role);
  };
  const getChargeOutRate = (userId) => getUserRole(userId)?.rate || 0;
  const calculateBilledAmount = (entry) => entry.billable ? entry.hours * getChargeOutRate(entry.userId) : 0;

  const currentClientData = useMemo(() => {
    if (selectedClient === 'all') {
      return {
        auditUniverse: Object.values(clientData).flatMap(d => d.auditUniverse),
        audits: Object.values(clientData).flatMap(d => d.audits),
        findings: Object.values(clientData).flatMap(d => d.findings),
        timeEntries: Object.values(clientData).flatMap(d => d.timeEntries),
      };
    }
    return clientData[selectedClient] || { auditUniverse: [], audits: [], findings: [], timeEntries: [] };
  }, [selectedClient, clientData]);

  const unreadCount = notifications.filter(n => !n.read).length;

  // ============================================
  // AI INTEGRATION
  // ============================================
  const sendAIMessage = async (prompt) => {
    setAiLoading(true);
    const newMessages = [...aiMessages, { role: 'user', content: prompt }];
    setAiMessages(newMessages);
    setAiInput('');

    try {
      const systemPrompt = `You are an expert internal audit AI assistant for BDO East Africa, an audit advisory firm serving Kenyan clients (Safaricom, KCB, EABL, KPLC, Bamburi Cement).

Your V5.0 capabilities:
- Draft audit findings using IIA standards format (Condition, Criteria, Cause, Consequence, Recommendation)
- Analyze data analytics results (Benford's Law, duplicate detection, journal entry anomalies)
- Suggest multi-year audit plans based on risk trends
- Recommend ORCT templates (Objectives/Risks/Controls/Tests)
- Map engagements to IIA Global Internal Audit Standards 2024/2025
- Translate audit content between English and Swahili (professional business context)
- Suggest root causes using 5-Why analysis
- Generate executive summaries
- Kenyan regulatory context: CBK, NSE, KRA, NEMA, CMA, IRA

Keep responses professional, concise, and practical. Use KES for monetary amounts. Follow BDO methodology and IIA standards.`;

      const apiMessages = newMessages.filter(m => m.role !== 'system').map(m => ({ role: m.role, content: m.content }));

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 2000,
          system: systemPrompt,
          messages: apiMessages,
        })
      });

      const data = await response.json();
      const aiText = data.content.filter(b => b.type === 'text').map(b => b.text).join('\n');
      setAiMessages([...newMessages, { role: 'assistant', content: aiText || 'Sorry, I could not generate a response.' }]);
    } catch (error) {
      setAiMessages([...newMessages, { role: 'assistant', content: `Error: ${error.message}. Please check your connection.` }]);
    } finally {
      setAiLoading(false);
    }
  };

  // ============================================
  // UI COMPONENTS
  // ============================================
  const BDOLogo = ({ size = 'default' }) => (
    <div className={`${size === 'small' ? 'h-8' : 'h-10'} flex items-center gap-2`}>
      <div className="bg-[#ED1C24] text-white font-bold px-2 py-1 rounded text-lg tracking-wider">BDO</div>
      {size !== 'small' && (
        <div className="text-xs text-gray-400 leading-tight">
          <div className="font-semibold text-white">East Africa</div>
          <div>Internal Audit Services</div>
        </div>
      )}
    </div>
  );

  const Badge = ({ type, size = 'default' }) => {
    const styles = {
      Critical: 'bg-red-500/20 text-red-400 border-red-500/30',
      High: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      Low: 'bg-green-500/20 text-green-400 border-green-500/30',
      Open: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'In Progress': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'In Remediation': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      Closed: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      Planning: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
      Review: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
      Scheduled: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
      Planned: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
      Draft: 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30',
      Conforms: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      'Generally Conforms': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Partially Conforms': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      'Does Not Conform': 'bg-red-500/20 text-red-400 border-red-500/30',
    };
    const cls = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';
    return <span className={`${cls} font-medium rounded-full border ${styles[type] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>{type}</span>;
  };

  const StatCard = ({ icon: Icon, label, value, subValue, color, prefix = '', suffix = '' }) => (
    <div className="bg-[#1a1f2e] rounded-xl p-5 border border-gray-800/50">
      <div className={`p-2.5 rounded-lg ${color} inline-block`}><Icon size={20} /></div>
      <div className="mt-4">
        <div className="text-2xl font-bold text-white">{prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}</div>
        <div className="text-sm text-gray-400 mt-1">{label}</div>
        {subValue && <div className="text-xs text-gray-500 mt-1">{subValue}</div>}
      </div>
    </div>
  );

  // Client Selector
  const ClientSelector = () => {
    const currentClient = selectedClient === 'all' ? null : clients.find(c => c.id === selectedClient);
    return (
      <div className="relative">
        <button onClick={() => setShowClientSelector(!showClientSelector)} className="flex items-center gap-3 px-4 py-2.5 bg-[#1a1f2e] border border-gray-700 rounded-xl hover:border-gray-600 min-w-64">
          {selectedClient === 'all' ? (
            <>
              <div className="w-8 h-8 bg-gradient-to-br from-[#ED1C24] to-[#B91C1C] rounded-lg flex items-center justify-center text-white"><Building2 size={18} /></div>
              <div className="text-left flex-1">
                <div className="text-white font-medium">{t.allClients}</div>
                <div className="text-xs text-gray-500">{t.portfolioView}</div>
              </div>
            </>
          ) : (
            <>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xl" style={{ backgroundColor: `${currentClient?.color}20` }}>{currentClient?.logo}</div>
              <div className="text-left flex-1">
                <div className="text-white font-medium">{currentClient?.name}</div>
                <div className="text-xs text-gray-500">{currentClient?.industry}</div>
              </div>
            </>
          )}
          <ChevronDown size={18} className={`text-gray-400 ${showClientSelector ? 'rotate-180' : ''}`} />
        </button>
        {showClientSelector && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowClientSelector(false)} />
            <div className="absolute top-full left-0 mt-2 w-80 bg-[#1a1f2e] border border-gray-700 rounded-xl shadow-2xl z-50 overflow-hidden">
              <div className="p-2">
                <button onClick={() => { setSelectedClient('all'); setShowClientSelector(false); }} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg ${selectedClient === 'all' ? 'bg-[#ED1C24]/20 border border-[#ED1C24]/30' : 'hover:bg-gray-800'}`}>
                  <div className="w-10 h-10 bg-gradient-to-br from-[#ED1C24] to-[#B91C1C] rounded-lg flex items-center justify-center text-white"><Building2 size={20} /></div>
                  <div className="text-left flex-1"><div className="text-white font-medium">{t.allClients}</div><div className="text-xs text-gray-500">{t.portfolioView}</div></div>
                  {selectedClient === 'all' && <Check size={18} className="text-[#ED1C24]" />}
                </button>
              </div>
              <div className="border-t border-gray-800 p-2">
                {clients.map(c => (
                  <button key={c.id} onClick={() => { setSelectedClient(c.id); setShowClientSelector(false); }} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg ${selectedClient === c.id ? 'bg-blue-500/20 border border-blue-500/30' : 'hover:bg-gray-800'}`}>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl" style={{ backgroundColor: `${c.color}20` }}>{c.logo}</div>
                    <div className="text-left flex-1"><div className="text-white font-medium">{c.name}</div><div className="text-xs text-gray-500">{c.industry}</div></div>
                    {selectedClient === c.id && <Check size={18} className="text-blue-400" />}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    );
  };

  // ============================================
  // DATA ANALYTICS MODULE (CAATs)
  // ============================================
  const DataAnalyticsModule = () => {
    const benfordDeviation = benfordExpected.map(b => ({
      ...b,
      deviation: Math.abs(b.observed - b.expected),
      flagged: Math.abs(b.observed - b.expected) > 2
    }));

    const runAIAnalysis = (testType) => {
      setAiOpen(true);
      const prompts = {
        benford: 'I ran a Benford\'s Law analysis on M-Pesa transaction amounts. Digit 5 shows 12.3% observed vs 7.9% expected — that\'s a 4.4 percentage point deviation. Can you explain what this could indicate and suggest follow-up audit procedures? Use IIA methodology.',
        duplicate: 'Data analytics identified 28 potential duplicate transactions totaling KES 4.35M at KCB: 3 exact duplicates, 12 similar amounts, 5 split transactions, 8 same-day duplicates. What are the top risks and recommended follow-up procedures?',
        journal: 'Journal entry analysis at KCB flagged 47 unusual entries: posted on weekends, round amounts, users outside normal patterns. How should I prioritize which to investigate first?'
      };
      sendAIMessage(prompts[testType] || prompts.benford);
    };

    return (
      <div className="space-y-6">
        {/* Header with AI banner */}
        <div className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 rounded-xl p-5 border border-purple-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <BrainCircuit size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Data Analytics & CAATs</h2>
                <p className="text-sm text-gray-300">Computer-Aided Audit Tools powered by AI pattern detection</p>
              </div>
            </div>
            <button onClick={() => runAIAnalysis(selectedDATest)} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:opacity-90">
              <Sparkles size={16} /> AI Explain Results
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard icon={ScanLine} label="Tests Available" value={150} subValue="Industry-standard CAATs" color="bg-blue-500/20 text-blue-400" />
          <StatCard icon={Activity} label="Transactions Tested" value="2.4M" subValue="Across all clients" color="bg-emerald-500/20 text-emerald-400" />
          <StatCard icon={AlertOctagon} label="Anomalies Detected" value={47} subValue="Requiring review" color="bg-red-500/20 text-red-400" />
          <StatCard icon={Sparkles} label="AI Insights" value={12} subValue="Pattern-based" color="bg-purple-500/20 text-purple-400" />
        </div>

        {/* Test Selector */}
        <div className="bg-[#1a1f2e] rounded-xl border border-gray-800/50 overflow-hidden">
          <div className="p-4 border-b border-gray-800/50 flex items-center gap-2 overflow-x-auto">
            <button onClick={() => setSelectedDATest('benford')} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap ${selectedDATest === 'benford' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>
              <BarIcon size={16} /> Benford's Law
            </button>
            <button onClick={() => setSelectedDATest('duplicate')} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap ${selectedDATest === 'duplicate' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>
              <Copy size={16} /> Duplicates
            </button>
            <button onClick={() => setSelectedDATest('journal')} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap ${selectedDATest === 'journal' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>
              <FileText size={16} /> Journal Entries
            </button>
            <button onClick={() => setSelectedDATest('outlier')} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap ${selectedDATest === 'outlier' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>
              <Target size={16} /> Outlier Detection
            </button>
          </div>

          <div className="p-6">
            {/* Benford's Law */}
            {selectedDATest === 'benford' && (
              <div>
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-white">Benford's Law Analysis — M-Pesa Transactions</h3>
                  <p className="text-sm text-gray-400 mt-1">First-digit frequency distribution. Significant deviations may indicate manipulation.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={benfordDeviation}>
                          <XAxis dataKey="digit" stroke="#6b7280" fontSize={12} />
                          <YAxis stroke="#6b7280" fontSize={12} />
                          <Tooltip contentStyle={{ backgroundColor: '#1a1f2e', border: '1px solid #374151', borderRadius: '8px' }} />
                          <Bar dataKey="expected" fill="#3b82f6" name="Expected %" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="observed" fill="#22c55e" name="Observed %" radius={[4, 4, 0, 0]} />
                          <Line type="monotone" dataKey="expected" stroke="#60a5fa" strokeWidth={2} dot={false} />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="bg-[#0f1219] rounded-xl p-4 border border-gray-800">
                    <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                      <AlertOctagon size={16} className="text-red-400" /> Anomalies Detected
                    </h4>
                    <div className="space-y-3">
                      {benfordDeviation.filter(b => b.flagged).map(b => (
                        <div key={b.digit} className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-white">Digit {b.digit}</span>
                            <span className="text-xs text-red-400">Δ {b.deviation.toFixed(1)}pp</span>
                          </div>
                          <div className="text-xs text-gray-400">Observed {b.observed}% vs expected {b.expected}%</div>
                        </div>
                      ))}
                      <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 mt-4">
                        <div className="flex items-start gap-2">
                          <Sparkles size={14} className="text-purple-400 flex-shrink-0 mt-0.5" />
                          <div className="text-xs text-gray-300">
                            <span className="text-purple-400 font-medium">AI Insight:</span> Digit 5 shows significant positive deviation, often indicating rounded thresholds (e.g., KES 50K, 500K transactions clustering below approval limits).
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Duplicate Detection */}
            {selectedDATest === 'duplicate' && (
              <div>
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-white">Duplicate Transaction Analysis — KCB Payments</h3>
                  <p className="text-sm text-gray-400 mt-1">Multi-dimensional duplicate detection (vendor, amount, date, reference)</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {duplicateFindings.map(d => (
                    <div key={d.id} className="bg-[#0f1219] border border-gray-800 rounded-xl p-4 hover:border-red-500/30 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-semibold">{d.type}</h4>
                        <Badge type={d.risk} size="sm" />
                      </div>
                      <div className="grid grid-cols-2 gap-3 mt-3">
                        <div>
                          <div className="text-xs text-gray-500">Count</div>
                          <div className="text-xl font-bold text-white">{d.count}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500">Total Amount</div>
                          <div className="text-xl font-bold text-emerald-400">KES {(d.amount / 1000).toFixed(0)}K</div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 mt-3">{d.description}</p>
                      <button className="mt-3 w-full px-3 py-1.5 bg-blue-500/20 text-blue-400 rounded-lg text-xs font-medium hover:bg-blue-500/30">
                        Investigate {d.count} items →
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Journal Entry Analysis */}
            {selectedDATest === 'journal' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Journal Entry Anomaly Detection</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-[#0f1219] border border-gray-800 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar size={18} className="text-orange-400" />
                      <h4 className="text-white font-medium">Weekend/Holiday Entries</h4>
                    </div>
                    <div className="text-3xl font-bold text-white">18</div>
                    <div className="text-xs text-gray-400 mt-1">Entries outside business hours</div>
                    <div className="mt-3 text-xs text-orange-400">Requires justification</div>
                  </div>
                  <div className="bg-[#0f1219] border border-gray-800 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Hash size={18} className="text-red-400" />
                      <h4 className="text-white font-medium">Round Number Entries</h4>
                    </div>
                    <div className="text-3xl font-bold text-white">23</div>
                    <div className="text-xs text-gray-400 mt-1">Unusual concentration of round amounts</div>
                    <div className="mt-3 text-xs text-red-400">High risk pattern</div>
                  </div>
                  <div className="bg-[#0f1219] border border-gray-800 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <UserCircle size={18} className="text-amber-400" />
                      <h4 className="text-white font-medium">Unusual Users</h4>
                    </div>
                    <div className="text-3xl font-bold text-white">6</div>
                    <div className="text-xs text-gray-400 mt-1">Entries by non-typical posters</div>
                    <div className="mt-3 text-xs text-amber-400">Segregation of duties review</div>
                  </div>
                </div>
              </div>
            )}

            {/* Outlier Detection */}
            {selectedDATest === 'outlier' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Outlier Detection — Statistical Analysis</h3>
                <div className="h-64 bg-[#0f1219] rounded-xl border border-gray-800 p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart>
                      <XAxis dataKey="x" type="number" name="Amount (KES)" stroke="#6b7280" fontSize={12} />
                      <YAxis dataKey="y" type="number" name="Frequency" stroke="#6b7280" fontSize={12} />
                      <Tooltip contentStyle={{ backgroundColor: '#1a1f2e', border: '1px solid #374151' }} cursor={{ strokeDasharray: '3 3' }} />
                      <Scatter data={[
                        ...Array.from({length: 40}, () => ({ x: Math.random() * 800000 + 100000, y: Math.random() * 10 + 2, fill: '#3b82f6' })),
                        { x: 4500000, y: 1, fill: '#ef4444' },
                        { x: 6200000, y: 1, fill: '#ef4444' },
                        { x: 5800000, y: 1, fill: '#ef4444' },
                      ]} fill="#3b82f6" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                  <div className="text-sm text-red-400 font-medium">3 statistical outliers detected</div>
                  <div className="text-xs text-gray-400 mt-1">Transactions exceeding 3 standard deviations from mean. Recommend substantive testing.</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // MULTI-YEAR PLAN MODULE
  // ============================================
  const MultiYearPlanModule = () => {
    const yearPlans = multiYearPlan.filter(p => p.year === selectedYear);
    const quarterStats = ['Q1', 'Q2', 'Q3', 'Q4'].map(q => {
      const qPlans = yearPlans.filter(p => p.quarter === q);
      return {
        quarter: q,
        count: qPlans.length,
        hours: qPlans.reduce((s, p) => s + p.estimatedHours, 0),
        critical: qPlans.filter(p => p.priority === 'Critical').length,
      };
    });

    const totalYearHours = yearPlans.reduce((s, p) => s + p.estimatedHours, 0);
    const clientsInYear = new Set(yearPlans.map(p => p.clientId)).size;

    const askAIAboutPlan = () => {
      setAiOpen(true);
      sendAIMessage(`Review my ${selectedYear} multi-year audit plan: ${yearPlans.length} audits totaling ${totalYearHours} hours across ${clientsInYear} clients. Q1 has ${quarterStats[0].count} audits, Q2 has ${quarterStats[1].count}, Q3 has ${quarterStats[2].count}, Q4 has ${quarterStats[3].count}. Suggest: 1) Resource allocation concerns, 2) Risk coverage gaps, 3) Recommendations for rebalancing.`);
    };

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 rounded-xl p-5 border border-indigo-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
              <CalendarRange size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Multi-Year Audit Plan</h2>
              <p className="text-sm text-gray-300">Rolling 3-year strategic audit planning</p>
            </div>
          </div>
          <button onClick={askAIAboutPlan} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium">
            <Sparkles size={16} /> AI Review Plan
          </button>
        </div>

        {/* Year Selector */}
        <div className="flex items-center gap-2">
          {[2024, 2025, 2026].map(y => (
            <button key={y} onClick={() => setSelectedYear(y)} className={`px-5 py-2.5 rounded-xl font-medium ${selectedYear === y ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-[#1a1f2e] text-gray-400 hover:text-white border border-gray-800'}`}>
              FY {y}
              {y === 2024 && <span className="ml-2 text-xs px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 rounded">Current</span>}
            </button>
          ))}
        </div>

        {/* Year Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard icon={Briefcase} label="Audits Planned" value={yearPlans.length} color="bg-blue-500/20 text-blue-400" />
          <StatCard icon={Clock} label="Total Hours" value={totalYearHours.toLocaleString()} color="bg-purple-500/20 text-purple-400" />
          <StatCard icon={Building2} label="Clients Covered" value={clientsInYear} color="bg-emerald-500/20 text-emerald-400" />
          <StatCard icon={AlertCircle} label="Critical Audits" value={yearPlans.filter(p => p.priority === 'Critical').length} color="bg-red-500/20 text-red-400" />
        </div>

        {/* Quarterly View */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {quarterStats.map(q => (
            <div key={q.quarter} className="bg-[#1a1f2e] rounded-xl p-4 border border-gray-800/50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">{q.quarter}</h3>
                <span className="text-xs text-gray-500">{q.hours} hrs</span>
              </div>
              <div className="space-y-2">
                {yearPlans.filter(p => p.quarter === q.quarter).map(plan => {
                  const client = clients.find(c => c.id === plan.clientId);
                  return (
                    <div key={plan.id} className="bg-[#0f1219] rounded-lg p-3 border border-gray-800 hover:border-gray-700">
                      <div className="flex items-start justify-between mb-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm">{client?.logo}</span>
                          <span className="text-xs text-gray-500">{plan.clientId}</span>
                        </div>
                        <Badge type={plan.priority} size="sm" />
                      </div>
                      <div className="text-sm text-white font-medium truncate">{plan.auditName}</div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500">{plan.estimatedHours} hrs</span>
                        <Badge type={plan.status} size="sm" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline View */}
        <div className="bg-[#1a1f2e] rounded-xl p-6 border border-gray-800/50">
          <h3 className="text-lg font-semibold text-white mb-4">3-Year Timeline</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { year: '2024 Q1', Critical: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q1' && p.priority === 'Critical').length, High: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q1' && p.priority === 'High').length, Medium: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q1' && p.priority === 'Medium').length },
                { year: '2024 Q2', Critical: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q2' && p.priority === 'Critical').length, High: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q2' && p.priority === 'High').length, Medium: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q2' && p.priority === 'Medium').length },
                { year: '2024 Q3', Critical: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q3' && p.priority === 'Critical').length, High: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q3' && p.priority === 'High').length, Medium: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q3' && p.priority === 'Medium').length },
                { year: '2024 Q4', Critical: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q4' && p.priority === 'Critical').length, High: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q4' && p.priority === 'High').length, Medium: multiYearPlan.filter(p => p.year === 2024 && p.quarter === 'Q4' && p.priority === 'Medium').length },
                { year: '2025 Q1', Critical: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q1' && p.priority === 'Critical').length, High: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q1' && p.priority === 'High').length, Medium: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q1' && p.priority === 'Medium').length },
                { year: '2025 Q2', Critical: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q2' && p.priority === 'Critical').length, High: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q2' && p.priority === 'High').length, Medium: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q2' && p.priority === 'Medium').length },
                { year: '2025 Q3', Critical: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q3' && p.priority === 'Critical').length, High: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q3' && p.priority === 'High').length, Medium: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q3' && p.priority === 'Medium').length },
                { year: '2025 Q4', Critical: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q4' && p.priority === 'Critical').length, High: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q4' && p.priority === 'High').length, Medium: multiYearPlan.filter(p => p.year === 2025 && p.quarter === 'Q4' && p.priority === 'Medium').length },
                { year: '2026 Q1', Critical: multiYearPlan.filter(p => p.year === 2026 && p.quarter === 'Q1' && p.priority === 'Critical').length, High: multiYearPlan.filter(p => p.year === 2026 && p.quarter === 'Q1' && p.priority === 'High').length, Medium: multiYearPlan.filter(p => p.year === 2026 && p.quarter === 'Q1' && p.priority === 'Medium').length },
                { year: '2026 Q2', Critical: multiYearPlan.filter(p => p.year === 2026 && p.quarter === 'Q2' && p.priority === 'Critical').length, High: multiYearPlan.filter(p => p.year === 2026 && p.quarter === 'Q2' && p.priority === 'High').length, Medium: multiYearPlan.filter(p => p.year === 2026 && p.quarter === 'Q2' && p.priority === 'Medium').length },
                { year: '2026 Q3', Critical: multiYearPlan.filter(p => p.year === 2026 && p.quarter === 'Q3' && p.priority === 'Critical').length, High: multiYearPlan.filter(p => p.year === 2026 && p.quarter === 'Q3' && p.priority === 'High').length, Medium: multiYearPlan.filter(p => p.year === 2026 && p.quarter === 'Q3' && p.priority === 'Medium').length },
              ]}>
                <XAxis dataKey="year" stroke="#6b7280" fontSize={11} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#1a1f2e', border: '1px solid #374151', borderRadius: '8px' }} />
                <Bar dataKey="Critical" stackId="a" fill="#dc2626" />
                <Bar dataKey="High" stackId="a" fill="#f97316" />
                <Bar dataKey="Medium" stackId="a" fill="#eab308" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-4 mt-3 text-xs">
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-600 rounded" /><span className="text-gray-400">Critical</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-orange-500 rounded" /><span className="text-gray-400">High</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-yellow-500 rounded" /><span className="text-gray-400">Medium</span></div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // ORCT LIBRARY MODULE
  // ============================================
  const ORCTLibraryModule = () => {
    const [orctFilter, setOrctFilter] = useState('All');
    const categories = ['All', ...new Set(orctLibrary.map(o => o.category))];
    const filtered = orctFilter === 'All' ? orctLibrary : orctLibrary.filter(o => o.category === orctFilter);

    const applyORCT = (orct) => {
      setAiOpen(true);
      sendAIMessage(`I want to apply the ORCT template "${orct.title}" (${orct.category}) to my new audit engagement. Please help me:\n1. Customize the test procedures for Kenyan regulatory context\n2. Suggest appropriate sample sizes\n3. Identify any additional risks specific to this engagement\n\nTemplate content:\nObjective: ${orct.objective}\nKey Risks: ${orct.risks.join(', ')}\nControls: ${orct.controls.join(', ')}\nTests: ${orct.tests.join(', ')}`);
    };

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-emerald-900/40 to-teal-900/40 rounded-xl p-5 border border-emerald-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center">
              <Library size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">ORCT Library</h2>
              <p className="text-sm text-gray-300">Reusable Objectives, Risks, Controls & Tests across engagements</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium">
            <Plus size={16} /> New Template
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard icon={Library} label="Templates" value={orctLibrary.length} color="bg-emerald-500/20 text-emerald-400" />
          <StatCard icon={RefreshCw} label="Times Applied" value={orctLibrary.reduce((s, o) => s + o.timesUsed, 0)} color="bg-blue-500/20 text-blue-400" />
          <StatCard icon={Target} label="Categories" value={categories.length - 1} color="bg-purple-500/20 text-purple-400" />
          <StatCard icon={Award} label="Top Used" value={orctLibrary[0].title.substring(0, 15) + '...'} color="bg-amber-500/20 text-amber-400" />
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map(c => (
            <button key={c} onClick={() => setOrctFilter(c)} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${orctFilter === c ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'text-gray-400 hover:text-white hover:bg-gray-800/50 border border-transparent'}`}>
              {c}
            </button>
          ))}
        </div>

        {/* ORCT Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map(orct => (
            <div key={orct.id} className="bg-[#1a1f2e] rounded-xl border border-gray-800/50 overflow-hidden hover:border-emerald-500/30 transition-colors">
              <div className="p-5 border-b border-gray-800/50">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-emerald-400">{orct.id}</span>
                      <span className="text-xs px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded">{orct.category}</span>
                      <span className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded">{orct.industry}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-white">{orct.title}</h3>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <RefreshCw size={12} /> Used {orct.timesUsed}x
                  </div>
                </div>
                <p className="text-sm text-gray-400 mt-2">{orct.objective}</p>
              </div>
              <div className="p-5 space-y-3">
                <div>
                  <div className="text-xs text-red-400 font-medium mb-1 flex items-center gap-1">
                    <AlertCircle size={12} /> Risks ({orct.risks.length})
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {orct.risks.map((r, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 bg-red-500/10 text-red-300 rounded">{r}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-blue-400 font-medium mb-1 flex items-center gap-1">
                    <ShieldCheck size={12} /> Controls ({orct.controls.length})
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {orct.controls.map((c, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 bg-blue-500/10 text-blue-300 rounded">{c}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-emerald-400 font-medium mb-1 flex items-center gap-1">
                    <ListChecks size={12} /> Tests ({orct.tests.length})
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {orct.tests.map((tst, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 bg-emerald-500/10 text-emerald-300 rounded">{tst}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-gray-800/50">
                  <button onClick={() => applyORCT(orct)} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 text-white rounded-lg text-sm font-medium">
                    <Sparkles size={14} /> AI Customize
                  </button>
                  <button className="flex items-center gap-2 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium">
                    <Plus size={14} /> Apply
                  </button>
                  <button className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg">
                    <Eye size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ============================================
  // IIA CONFORMANCE MODULE
  // ============================================
  const IIAConformanceModule = () => {
    const totalStandards = iiaStandards.flatMap(d => d.standards).length;
    const conformingStandards = iiaStandards.flatMap(d => d.standards).filter(s => s.status === 'Conforms').length;
    const avgConformance = Math.round(iiaStandards.flatMap(d => d.standards).reduce((s, x) => s + x.conformance, 0) / totalStandards);
    const totalGaps = iiaStandards.flatMap(d => d.standards).reduce((s, x) => s + x.gaps, 0);

    const radarData = iiaStandards.map(d => ({
      domain: `Domain ${d.id}`,
      conformance: Math.round(d.standards.reduce((s, x) => s + x.conformance, 0) / d.standards.length),
      fullMark: 100,
    }));

    const mapEngagementWithAI = () => {
      setAiOpen(true);
      sendAIMessage('Review our IIA Global Internal Audit Standards 2024 conformance. We are at 92% overall with key gaps in: Domain 4.5 Technology Resource Management (75%), Domain 4.4 Human Resource Management (82%), Domain 4.1 IA Strategy (85%). Suggest specific actions to close these gaps.');
    };

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-900/40 to-cyan-900/40 rounded-xl p-5 border border-blue-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center">
              <AwardIcon size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">IIA Global Internal Audit Standards Conformance</h2>
              <p className="text-sm text-gray-300">2024/2025 Standards — Self-Assessment Dashboard</p>
            </div>
          </div>
          <button onClick={mapEngagementWithAI} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium">
            <Sparkles size={16} /> AI Gap Analysis
          </button>
        </div>

        {/* Overall Score */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard icon={Gauge} label="Overall Conformance" value={avgConformance} suffix="%" subValue="Generally Conforms" color="bg-emerald-500/20 text-emerald-400" />
          <StatCard icon={CheckCircle} label="Fully Conforming" value={conformingStandards} subValue={`of ${totalStandards} standards`} color="bg-blue-500/20 text-blue-400" />
          <StatCard icon={AlertCircle} label="Total Gaps" value={totalGaps} subValue="Require remediation" color="bg-orange-500/20 text-orange-400" />
          <StatCard icon={FileCheck} label="Evidence Items" value={iiaStandards.flatMap(d => d.standards).reduce((s, x) => s + x.evidence, 0)} color="bg-purple-500/20 text-purple-400" />
        </div>

        {/* Radar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-[#1a1f2e] rounded-xl p-6 border border-gray-800/50">
            <h3 className="text-lg font-semibold text-white mb-4">Domain Conformance</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#374151" />
                  <PolarAngleAxis dataKey="domain" stroke="#6b7280" fontSize={12} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" fontSize={10} />
                  <Radar name="Conformance" dataKey="conformance" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                  <Tooltip contentStyle={{ backgroundColor: '#1a1f2e', border: '1px solid #374151', borderRadius: '8px' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            {iiaStandards.map(domain => (
              <div key={domain.id} className="bg-[#1a1f2e] rounded-xl border border-gray-800/50 overflow-hidden">
                <div className="p-4 border-b border-gray-800/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 font-bold">
                      {domain.id}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{domain.domain}</h3>
                      <p className="text-xs text-gray-500">{domain.standards.length} standards</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">
                      {Math.round(domain.standards.reduce((s, x) => s + x.conformance, 0) / domain.standards.length)}%
                    </div>
                  </div>
                </div>
                <div className="divide-y divide-gray-800/50">
                  {domain.standards.map(std => (
                    <div key={std.id} className="p-3 flex items-center gap-3 hover:bg-gray-800/20">
                      <span className="text-xs font-mono text-blue-400 w-12">{std.id}</span>
                      <div className="flex-1">
                        <div className="text-sm text-white">{std.title}</div>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${std.conformance >= 95 ? 'bg-emerald-500' : std.conformance >= 85 ? 'bg-blue-500' : std.conformance >= 75 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${std.conformance}%` }} />
                          </div>
                          <span className="text-xs text-gray-400 w-10 text-right">{std.conformance}%</span>
                        </div>
                      </div>
                      <Badge type={std.status} size="sm" />
                      {std.gaps > 0 && <span className="text-xs text-orange-400">{std.gaps} gap{std.gaps > 1 ? 's' : ''}</span>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // NOTIFICATIONS PANEL
  // ============================================
  const NotificationsPanel = () => (
    <div className={`fixed right-0 top-0 h-full w-96 bg-[#1a1f2e] border-l border-gray-800 shadow-2xl transform transition-transform z-50 ${showNotifications ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="p-5 border-b border-gray-800 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Bell size={20} className="text-blue-400" />
          {t.notifications}
          {unreadCount > 0 && <span className="px-2 py-0.5 bg-[#ED1C24] text-white text-xs rounded-full">{unreadCount}</span>}
        </h3>
        <button onClick={() => setShowNotifications(false)} className="p-2 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white"><X size={18} /></button>
      </div>
      <div className="p-4 space-y-3 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 80px)' }}>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">{unreadCount} unread</span>
          <button onClick={() => setNotifications(notifications.map(n => ({...n, read: true})))} className="text-xs text-blue-400 hover:text-blue-300">Mark all as read</button>
        </div>
        {notifications.map(notif => (
          <div key={notif.id} className={`p-4 rounded-xl border cursor-pointer hover:border-gray-600 ${notif.read ? 'bg-[#0f1219] border-gray-800' : 'bg-blue-500/10 border-blue-500/30'}`}>
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${notif.type === 'warning' ? 'bg-orange-500/20 text-orange-400' : notif.type === 'error' ? 'bg-red-500/20 text-red-400' : notif.type === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'}`}>
                {notif.type === 'warning' ? <AlertTriangle size={16} /> : notif.type === 'error' ? <AlertCircle size={16} /> : notif.type === 'success' ? <CheckCircle size={16} /> : <Bell size={16} />}
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium text-white">{notif.title}</h4>
                <p className="text-xs text-gray-400 mt-1">{notif.message}</p>
                <p className="text-xs text-gray-500 mt-2">{notif.time}</p>
              </div>
              {!notif.read && <div className="w-2 h-2 bg-blue-400 rounded-full" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ============================================
  // PORTFOLIO DASHBOARD
  // ============================================
  const PortfolioDashboard = () => {
    const clientMetrics = clients.map(client => {
      const data = clientData[client.id];
      const totalBilled = data.timeEntries.reduce((s, e) => s + calculateBilledAmount(e), 0);
      return {
        ...client,
        totalBilled,
        utilization: (totalBilled / client.engagementBudget) * 100,
        activeAudits: data.audits.filter(a => a.status === 'In Progress').length,
        openFindings: data.findings.filter(f => f.status !== 'Closed').length,
        criticalFindings: data.findings.filter(f => f.severity === 'Critical' && f.status !== 'Closed').length,
      };
    });

    const totalBilled = clientMetrics.reduce((s, c) => s + c.totalBilled, 0);
    const totalBudget = clientMetrics.reduce((s, c) => s + c.engagementBudget, 0);

    return (
      <div className="space-y-6">
        {/* AI Insights Banner */}
        <div className="bg-gradient-to-r from-purple-900/40 via-blue-900/40 to-purple-900/40 rounded-xl p-5 border border-purple-500/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">AI-Powered Portfolio Insights</h3>
              <p className="text-xs text-gray-400">Pattern detection across all engagements</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-[#0f1219] rounded-lg p-3 border border-gray-800">
              <div className="flex items-center gap-2 text-xs text-amber-400 mb-1">
                <AlertTriangle size={12} /> Pattern Detected
              </div>
              <p className="text-sm text-gray-300">3 of 5 clients show procurement control weaknesses — consider thematic audit</p>
            </div>
            <div className="bg-[#0f1219] rounded-lg p-3 border border-gray-800">
              <div className="flex items-center gap-2 text-xs text-blue-400 mb-1">
                <TrendingUp size={12} /> Emerging Risk
              </div>
              <p className="text-sm text-gray-300">Digital banking risks increased 23% YoY — update KCB audit scope</p>
            </div>
            <div className="bg-[#0f1219] rounded-lg p-3 border border-gray-800">
              <div className="flex items-center gap-2 text-xs text-emerald-400 mb-1">
                <ThumbsUp size={12} /> Efficiency Win
              </div>
              <p className="text-sm text-gray-300">ORCT reuse saved est. 124 hours in Q1 — KES 520K in billing efficiency</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard icon={Briefcase} label={t.activeAudits} value={clientMetrics.reduce((s, c) => s + c.activeAudits, 0)} color="bg-blue-500/20 text-blue-400" />
          <StatCard icon={Banknote} label={t.feesBilled} value={(totalBilled / 1000000).toFixed(1)} prefix="KES " suffix="M" subValue={`${Math.round((totalBilled / totalBudget) * 100)}% of budget`} color="bg-emerald-500/20 text-emerald-400" />
          <StatCard icon={AlertTriangle} label={t.openFindings} value={clientMetrics.reduce((s, c) => s + c.openFindings, 0)} subValue={`${clientMetrics.reduce((s, c) => s + c.criticalFindings, 0)} critical`} color="bg-orange-500/20 text-orange-400" />
          <StatCard icon={AwardIcon} label="IIA Conformance" value="92%" subValue="Generally Conforms" color="bg-purple-500/20 text-purple-400" />
        </div>

        {/* Client Cards */}
        <div className="bg-[#1a1f2e] rounded-xl border border-gray-800/50">
          <div className="p-5 border-b border-gray-800/50"><h3 className="text-lg font-semibold text-white">Client Engagements</h3></div>
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {clientMetrics.map(client => (
              <div key={client.id} onClick={() => setSelectedClient(client.id)} className="bg-[#0f1219] rounded-xl p-5 border border-gray-800 hover:border-gray-700 cursor-pointer group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ backgroundColor: `${client.color}20` }}>{client.logo}</div>
                    <div>
                      <h4 className="text-white font-semibold group-hover:text-blue-400">{client.name}</h4>
                      <p className="text-xs text-gray-500">{client.industry}</p>
                    </div>
                  </div>
                  <ChevronRight className="text-gray-600 group-hover:text-blue-400" size={20} />
                </div>
                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">Budget Utilization</span>
                    <span className="text-emerald-400">{client.utilization.toFixed(0)}%</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400" style={{ width: `${Math.min(client.utilization, 100)}%` }} />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-gray-800/50 rounded p-2">
                    <div className="text-lg font-bold text-white">{client.activeAudits}</div>
                    <div className="text-[10px] text-gray-500">Audits</div>
                  </div>
                  <div className="bg-gray-800/50 rounded p-2">
                    <div className="text-lg font-bold text-white">{client.openFindings}</div>
                    <div className="text-[10px] text-gray-500">Findings</div>
                  </div>
                  <div className="bg-gray-800/50 rounded p-2">
                    <div className="text-lg font-bold text-white">{Math.round(client.totalBilled / 1000)}K</div>
                    <div className="text-[10px] text-gray-500">KES Billed</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // OTHER MODULES (condensed for V5)
  // ============================================
  const FindingsModule = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={AlertCircle} label={t.critical} value={currentClientData.findings.filter(f => f.severity === 'Critical').length} color="bg-red-500/20 text-red-400" />
        <StatCard icon={AlertTriangle} label={t.high} value={currentClientData.findings.filter(f => f.severity === 'High').length} color="bg-orange-500/20 text-orange-400" />
        <StatCard icon={Clock} label="Open" value={currentClientData.findings.filter(f => f.status === 'Open').length} color="bg-blue-500/20 text-blue-400" />
        <StatCard icon={CheckCircle} label="Closed" value={currentClientData.findings.filter(f => f.status === 'Closed').length} color="bg-emerald-500/20 text-emerald-400" />
      </div>
      <div className="bg-[#1a1f2e] rounded-xl border border-gray-800/50 overflow-hidden">
        <div className="p-5 border-b border-gray-800/50 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{t.findings}</h3>
          <div className="flex items-center gap-2">
            <button onClick={() => { setAiOpen(true); sendAIMessage(`Translate these findings to Swahili:\n${currentClientData.findings.map(f => `${f.id}: ${f.title} - ${f.description}`).join('\n')}`); }} className="flex items-center gap-2 px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-medium">
              <Languages size={14} /> Translate (SW)
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm"><Plus size={16} /> {t.newFinding}</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-400 text-sm border-b border-gray-800/50">
                <th className="px-5 py-3 font-medium">ID</th>
                <th className="px-5 py-3 font-medium">Finding</th>
                <th className="px-5 py-3 font-medium">Severity</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Owner</th>
                <th className="px-5 py-3 font-medium">Due</th>
                <th className="px-5 py-3 font-medium">AI</th>
              </tr>
            </thead>
            <tbody>
              {currentClientData.findings.map(f => (
                <tr key={f.id} className="border-b border-gray-800/30 hover:bg-gray-800/20">
                  <td className="px-5 py-4 text-blue-400 font-mono text-sm">{f.id}</td>
                  <td className="px-5 py-4 text-white">{f.title}</td>
                  <td className="px-5 py-4"><Badge type={f.severity} /></td>
                  <td className="px-5 py-4"><Badge type={f.status} /></td>
                  <td className="px-5 py-4 text-gray-300">{f.owner}</td>
                  <td className="px-5 py-4 text-gray-400">{f.dueDate}</td>
                  <td className="px-5 py-4">
                    <button onClick={() => { setAiOpen(true); sendAIMessage(`Complete this audit finding with IIA format (Condition, Criteria, Cause, Consequence, Recommendation):\n\nTitle: ${f.title}\nDescription: ${f.description}\nSeverity: ${f.severity}`); }} className="p-1.5 hover:bg-purple-900/30 rounded-lg text-purple-400">
                      <Sparkles size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const AuditUniverseModule = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={Globe} label="Entities" value={currentClientData.auditUniverse.length} color="bg-blue-500/20 text-blue-400" />
        <StatCard icon={AlertCircle} label="Critical Risk" value={currentClientData.auditUniverse.filter(a => a.riskRating === 'Critical').length} color="bg-red-500/20 text-red-400" />
        <StatCard icon={AlertTriangle} label="High Risk" value={currentClientData.auditUniverse.filter(a => a.riskRating === 'High').length} color="bg-orange-500/20 text-orange-400" />
        <StatCard icon={Shield} label="Avg Score" value={Math.round(currentClientData.auditUniverse.reduce((s, a) => s + a.riskScore, 0) / (currentClientData.auditUniverse.length || 1))} color="bg-purple-500/20 text-purple-400" />
      </div>
      <div className="bg-[#1a1f2e] rounded-xl border border-gray-800/50 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-left text-gray-400 text-sm border-b border-gray-800/50">
              <th className="px-5 py-3 font-medium">Entity</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Risk Score</th>
              <th className="px-5 py-3 font-medium">Rating</th>
              <th className="px-5 py-3 font-medium">Owner</th>
            </tr>
          </thead>
          <tbody>
            {currentClientData.auditUniverse.map(e => (
              <tr key={e.id} className="border-b border-gray-800/30 hover:bg-gray-800/20">
                <td className="px-5 py-4 text-white">{e.name}</td>
                <td className="px-5 py-4"><span className="px-2.5 py-1 bg-gray-700/50 text-gray-300 rounded-full text-xs">{e.category}</span></td>
                <td className="px-5 py-4 text-white font-mono">{e.riskScore}</td>
                <td className="px-5 py-4"><Badge type={e.riskRating} /></td>
                <td className="px-5 py-4 text-gray-300">{e.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const TimeBillingModule = () => {
    const billingSummary = useMemo(() => {
      const summary = {};
      currentClientData.timeEntries.forEach(entry => {
        const user = users.find(u => u.id === entry.userId);
        const role = getUserRole(entry.userId);
        if (!summary[entry.userId]) summary[entry.userId] = { user, role, hours: 0, amount: 0 };
        summary[entry.userId].hours += entry.hours;
        if (entry.billable) summary[entry.userId].amount += entry.hours * (role?.rate || 0);
      });
      return Object.values(summary);
    }, [currentClientData.timeEntries]);
    const totalBilled = billingSummary.reduce((s, r) => s + r.amount, 0);

    return (
      <div className="space-y-6">
        <div className="bg-[#1a1f2e] rounded-xl border border-emerald-500/30">
          <div className="p-5 border-b border-gray-800/50 bg-emerald-500/10">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2"><Receipt className="text-emerald-400" size={20} /> Billing Summary</h3>
          </div>
          <div className="p-5">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 text-sm border-b border-gray-800/50">
                  <th className="pb-3 font-medium">Team Member</th>
                  <th className="pb-3 font-medium">Role</th>
                  <th className="pb-3 font-medium text-right">Rate</th>
                  <th className="pb-3 font-medium text-right">Hours</th>
                  <th className="pb-3 font-medium text-right">Amount (KES)</th>
                </tr>
              </thead>
              <tbody>
                {billingSummary.map((row, i) => (
                  <tr key={i} className="border-b border-gray-800/30">
                    <td className="py-3 text-white">{row.user?.name}</td>
                    <td className="py-3 text-gray-400 text-sm">{row.role?.title}</td>
                    <td className="py-3 text-right text-gray-400 font-mono">{row.role?.rate.toLocaleString()}</td>
                    <td className="py-3 text-right text-blue-400 font-mono">{row.hours.toFixed(1)}</td>
                    <td className="py-3 text-right text-emerald-400 font-mono font-medium">{row.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-gray-700">
                  <td colSpan={4} className="pt-3 text-right text-white font-semibold">Total:</td>
                  <td className="pt-3 text-right text-emerald-400 font-mono font-bold text-lg">KES {totalBilled.toLocaleString()}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const TeamModule = () => (
    <div className="bg-[#1a1f2e] rounded-xl border border-gray-800/50 overflow-hidden">
      <div className="p-5 border-b border-gray-800/50"><h3 className="text-lg font-semibold text-white">{t.team} & Charge-Out Rates</h3></div>
      <table className="w-full">
        <thead>
          <tr className="text-left text-gray-400 text-sm border-b border-gray-800/50">
            <th className="px-5 py-3 font-medium">Name</th>
            <th className="px-5 py-3 font-medium">Role</th>
            <th className="px-5 py-3 font-medium text-right">Rate (KES/hr)</th>
            <th className="px-5 py-3 font-medium">Clients</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => {
            const role = getUserRole(u.id);
            return (
              <tr key={u.id} className="border-b border-gray-800/30 hover:bg-gray-800/20">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-medium">{u.avatar}</div>
                    <span className="text-white">{u.name}</span>
                  </div>
                </td>
                <td className="px-5 py-4"><span className="px-2.5 py-1 rounded-full text-xs" style={{ backgroundColor: `${role?.color}20`, color: role?.color }}>{role?.title}</span></td>
                <td className="px-5 py-4 text-right text-emerald-400 font-mono">{role?.rate.toLocaleString()}</td>
                <td className="px-5 py-4 text-gray-300 text-sm">{u.clients.includes('all') ? 'All' : u.clients.join(', ')}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  // ============================================
  // AI ASSISTANT PANEL
  // ============================================
  const AIAssistantPanel = () => {
    const [aiExpanded, setAiExpanded] = useState(false);
    const quickActions = [
      { label: '✍️ Draft a finding', prompt: 'Help me draft an audit finding using IIA format. Ask me for the key details.' },
      { label: '📊 Analyze data', prompt: 'Help me interpret data analytics results. What anomaly should I look at?' },
      { label: '📅 Review my audit plan', prompt: 'Review my 2024 audit plan. Are there risk coverage gaps?' },
      { label: '🌍 Translate to Swahili', prompt: 'Translate my latest audit finding description to Swahili.' },
      { label: '📚 Suggest ORCT template', prompt: 'I\'m starting a new engagement. Which ORCT template should I use?' },
      { label: '🎯 IIA Standard guidance', prompt: 'What does IIA Standard 4.5 Technology Resource Management require?' },
    ];

    return (
      <>
        {!aiOpen && (
          <button onClick={() => setAiOpen(true)} className="fixed bottom-6 right-6 z-50 group">
            <div className="relative">
              <div className="absolute inset-0 bg-purple-500 rounded-full blur-lg opacity-50 group-hover:opacity-75 animate-pulse" />
              <div className="relative w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110">
                <Sparkles size={24} className="text-white" />
              </div>
              <div className="absolute -top-2 -right-2 bg-emerald-500 w-4 h-4 rounded-full border-2 border-[#0f1219] animate-pulse" />
            </div>
          </button>
        )}

        {aiOpen && (
          <div className={`fixed z-50 bg-[#1a1f2e] border border-purple-500/30 rounded-2xl shadow-2xl flex flex-col transition-all ${aiExpanded ? 'top-6 right-6 bottom-6 w-[600px]' : 'bottom-6 right-6 w-96 h-[600px]'}`}>
            <div className="p-4 border-b border-gray-800/50 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                  <Sparkles size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold flex items-center gap-2">
                    BDO Audit AI
                    <span className="px-1.5 py-0.5 bg-purple-500/20 text-purple-400 text-[10px] rounded font-medium">V5</span>
                  </h3>
                  <p className="text-xs text-gray-400">Powered by Claude</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => setAiExpanded(!aiExpanded)} className="p-1.5 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white">
                  {aiExpanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                </button>
                <button onClick={() => setAiOpen(false)} className="p-1.5 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white"><X size={16} /></button>
              </div>
            </div>

            <div ref={aiScrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
              {aiMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-[#0f1219] border border-gray-800 text-gray-200'}`}>
                    {msg.role === 'assistant' && (
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Sparkles size={12} className="text-purple-400" />
                        <span className="text-[10px] text-purple-400 font-medium uppercase tracking-wider">AI Assistant</span>
                      </div>
                    )}
                    <div className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#0f1219] border border-gray-800 rounded-2xl px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Loader2 size={14} className="text-purple-400 animate-spin" />
                      <span className="text-xs text-gray-400">Claude is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {aiMessages.length <= 1 && (
              <div className="p-3 border-t border-gray-800/50">
                <div className="text-xs text-gray-500 mb-2">Quick Actions:</div>
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((action, idx) => (
                    <button key={idx} onClick={() => sendAIMessage(action.prompt)} className="px-3 py-2 bg-[#0f1219] hover:bg-gray-800 border border-gray-800 rounded-lg text-xs text-left text-gray-300 hover:text-white">
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="p-3 border-t border-gray-800/50">
              <div className="flex items-end gap-2">
                <textarea
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      if (aiInput.trim() && !aiLoading) sendAIMessage(aiInput);
                    }
                  }}
                  placeholder="Ask about audits, findings, data analytics..."
                  className="flex-1 bg-[#0f1219] border border-gray-800 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none resize-none"
                  rows={2}
                  disabled={aiLoading}
                />
                <button onClick={() => aiInput.trim() && !aiLoading && sendAIMessage(aiInput)} disabled={!aiInput.trim() || aiLoading} className="p-2.5 bg-gradient-to-br from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 rounded-xl text-white">
                  <SendIcon size={16} />
                </button>
              </div>
              <div className="text-[10px] text-gray-600 mt-1.5">AI can make mistakes. Verify outputs against BDO methodology.</div>
            </div>
          </div>
        )}
      </>
    );
  };

  // ============================================
  // MAIN LAYOUT
  // ============================================
  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: Home },
    { id: 'universe', label: t.universe, icon: Globe },
    { id: 'findings', label: t.findings, icon: AlertTriangle },
    { id: 'analytics', label: t.analytics, icon: BrainCircuit, badge: 'V5', badgeColor: 'bg-purple-500/20 text-purple-400' },
    { id: 'planning', label: t.planning, icon: CalendarRange, badge: 'V5', badgeColor: 'bg-purple-500/20 text-purple-400' },
    { id: 'orct', label: t.orct, icon: Library, badge: 'V5', badgeColor: 'bg-purple-500/20 text-purple-400' },
    { id: 'conformance', label: t.conformance, icon: AwardIcon, badge: 'V5', badgeColor: 'bg-purple-500/20 text-purple-400' },
    { id: 'time', label: t.time, icon: Clock },
    { id: 'team', label: t.team, icon: Users },
  ];

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard': return <PortfolioDashboard />;
      case 'universe': return <AuditUniverseModule />;
      case 'findings': return <FindingsModule />;
      case 'analytics': return <DataAnalyticsModule />;
      case 'planning': return <MultiYearPlanModule />;
      case 'orct': return <ORCTLibraryModule />;
      case 'conformance': return <IIAConformanceModule />;
      case 'time': return <TimeBillingModule />;
      case 'team': return <TeamModule />;
      default: return <PortfolioDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1219] text-white flex">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #1a1f2e; }
        ::-webkit-scrollbar-thumb { background: #374151; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #4b5563; }
      `}</style>

      <aside className={`${sidebarCollapsed ? 'w-20' : 'w-64'} bg-[#1a1f2e] border-r border-gray-800/50 flex flex-col fixed h-full z-40`}>
        <div className="p-4 border-b border-gray-800/50">
          {sidebarCollapsed ? <div className="bg-[#ED1C24] text-white font-bold px-2 py-1 rounded text-center text-sm">BDO</div> : <BDOLogo />}
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActiveModule(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl ${activeModule === item.id ? 'bg-[#ED1C24]/20 text-[#ED1C24] border border-[#ED1C24]/30' : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'}`}>
              <item.icon size={20} className="flex-shrink-0" />
              {!sidebarCollapsed && (
                <div className="flex-1 flex items-center justify-between">
                  <span className="font-medium truncate">{item.label}</span>
                  {item.badge && <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded ${item.badgeColor}`}>{item.badge}</span>}
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-gray-800/50">
          {!sidebarCollapsed && (
            <div className="p-3 bg-[#0f1219] rounded-xl mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#ED1C24] to-[#B91C1C] rounded-full flex items-center justify-center text-white font-medium">{currentUser.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{currentUser.name}</div>
                  <div className="text-xs text-gray-500 truncate">{getUserRole(currentUser.id)?.title}</div>
                </div>
              </div>
            </div>
          )}
          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="w-full flex items-center justify-center gap-2 px-4 py-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg">
            {sidebarCollapsed ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>
      </aside>

      <main className={`flex-1 flex flex-col ${sidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        <header className="h-16 bg-[#1a1f2e] border-b border-gray-800/50 flex items-center justify-between px-6 sticky top-0 z-30">
          <ClientSelector />
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button onClick={() => setLanguage(language === 'en' ? 'sw' : 'en')} className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-sm font-medium">
              <Languages size={14} /> {language === 'en' ? 'EN' : 'SW'}
            </button>

            {/* Connection */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${isOnline ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
              {isOnline ? <><Wifi size={14} /> {t.online}</> : <><WifiOff size={14} /> {t.offline}</>}
            </div>

            {/* AI */}
            <button onClick={() => setAiOpen(!aiOpen)} className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-600/20 to-blue-600/20 hover:from-purple-600/30 hover:to-blue-600/30 border border-purple-500/30 rounded-full text-purple-400 text-sm font-medium">
              <Sparkles size={14} /> {t.aiAssistant}
            </button>

            {/* Notifications */}
            <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white">
              <Bell size={20} />
              {unreadCount > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#ED1C24] rounded-full text-xs flex items-center justify-center text-white font-medium">{unreadCount}</span>}
            </button>

            <button className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white"><Settings size={20} /></button>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-auto">{renderModule()}</div>

        <footer className="h-10 bg-[#1a1f2e] border-t border-gray-800/50 flex items-center justify-between px-6 text-xs text-gray-500">
          <span>© 2024 BDO East Africa. Internal Audit Platform v5.0 — AI · Analytics · Multi-Year · ORCT · IIA Conformance</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Sparkles size={12} className="text-purple-400" /> AI-Powered</span>
            <span className="flex items-center gap-1"><BrainCircuit size={12} className="text-blue-400" /> CAATs</span>
            <span className="flex items-center gap-1"><Languages size={12} className="text-amber-400" /> EN/SW</span>
          </div>
        </footer>
      </main>

      <NotificationsPanel />
      {showNotifications && <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowNotifications(false)} />}
      <AIAssistantPanel />
    </div>
  );
};

export default BDOAuditPlatformV5;

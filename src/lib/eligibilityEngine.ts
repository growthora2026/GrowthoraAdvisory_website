import schemesData from '@/data/eligibilitySchemes.json';

export interface SchemeItem {
  schemeId: string;
  name: string;
  category: string;
  level: string;
  ministryAgency?: string;
  ministry?: string;
  targetApplicant?: string;
  eligibleEntity: string[];
  sectorFit: string[];
  promoterCategoryFit: string[];
  promoterFit?: string[];
  stageFit: string[];
  stateFilter: string;
  mustHaveRegn: string;
  mustHaveReg?: string;
  preferredRegn: string;
  preferredReg?: string;
  fundingFit: string[];
  minProject?: number;
  maxProject?: number;
  baseWeight?: number;
  docsNotes?: string;
  notes?: string;
  benefits?: string[];
  documentsRequired?: string[];
  officialUrl?: string;
  isActive?: boolean;
  isPublished?: boolean;
  isComplete?: boolean;
  minBusinessAge?: number;
  requiresGeM?: boolean;
}

export interface IntakeProfile {
  clientName: string;
  businessName?: string;
  mobile: string;
  email?: string;
  entityType: string;
  businessStage: string;
  promoterCategory: string;
  sector: string;
  state: string;
  district?: string;
  fundingPurpose: string;
  udyam: 'Yes' | 'No';
  dpiit: 'Yes' | 'No';
  gst: 'Yes' | 'No';
  iec: 'Yes' | 'No';
  gem: 'Yes' | 'No';
  fssai: 'Yes' | 'No';
  businessAge: number;
  annualTurnover: number;
  projectCost: number;
  website?: string;
  social?: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
    youtube?: string;
    x?: string;
  };
  documents?: string[];
  consent?: boolean;
}

export interface SchemeScoreBreakdown {
  base: number;
  entity: number;
  stage: number;
  promoter: number;
  sector: number;
  state: number;
  mustReg: number;
  preferredReg: number;
  funding: number;
  project: number;
}

export interface SchemeMatchResult {
  schemeId: string;
  name: string;
  category: string;
  level: string;
  description?: string;
  benefits: string[];
  subsidyPercent?: string | number;
  officialUrl?: string;
  documentsRequired: string[];
  howToApply?: string[];
  baseWeight: number;
  score: number;
  maxScore: number;
  breakdown: SchemeScoreBreakdown;
  status: 'Eligible Now' | 'Eligible After Action' | 'Low Fit';
  missingRegistration: string | null;
  actions: string[];
  why: string;
}

export interface EligibilityAssessment {
  results: SchemeMatchResult[];
  top15: SchemeMatchResult[];
  counts: {
    eligibleNow: number;
    afterAction: number;
    lowFit: number;
  };
  readinessFlags: Record<string, { missing: boolean; unlocks: number }>;
  schemeReadiness: number;
  overallReadiness: number;
  potential: {
    additionalSchemes: number;
    readinessAfter: number;
  };
  digitalAudit?: {
    websiteScore?: number | null;
    socialScore?: number | null;
  };
}

export const DEFAULT_RULES = {
  points: {
    entity: 3,
    stage: 3,
    promoter: 3,
    sector: 2,
    state: 2,
    mustReg: 2,
    preferredReg: 1,
    funding: 2,
    project: 2,
  },
  thresholds: {
    eligibleNow: 20,
    afterAction: 14,
  },
  gates: {
    missingMustRegCapsAtAfterAction: true,
    stateMismatchIsLowFit: true,
    entityMismatchIsLowFit: true,
  },
  sectorAliases: {
    Agri: ['General'],
    Textile: ['Manufacturing'],
    'Pharma/MedTech': ['Manufacturing', 'Technology'],
    Electronics: ['Manufacturing', 'Technology'],
    Export: ['General'],
  } as Record<string, string[]>,
  readinessWeights: {
    scheme: 60,
    website: 20,
    social: 20,
  },
};

const REG_FIELD: Record<string, keyof IntakeProfile> = {
  Udyam: 'udyam',
  DPIIT: 'dpiit',
  IEC: 'iec',
  FSSAI: 'fssai',
  GST: 'gst',
  GeM: 'gem',
};

const lc = (s: unknown) => String(s ?? '').trim().toLowerCase();
const has = (list: string[] = [], v: string) => list.some((x) => lc(x) === lc(v));
const isYes = (v: unknown) => lc(v) === 'yes';

export function scoreScheme(
  p: IntakeProfile,
  s: SchemeItem,
  rules = DEFAULT_RULES
): SchemeMatchResult {
  const pts = rules.points;
  const g = rules.gates;
  const aliases = rules.sectorAliases[p.sector] || [];
  const promoterFit = s.promoterCategoryFit || s.promoterFit || [];
  const mustHaveReg = s.mustHaveRegn || s.mustHaveReg || 'None';
  const preferredReg = s.preferredRegn || s.preferredReg || 'None';

  const entityOk = has(s.eligibleEntity, p.entityType);
  const stateOk = lc(s.stateFilter || 'All') === 'all' || lc(s.stateFilter) === lc(p.state);

  const mustField = REG_FIELD[mustHaveReg];
  const mustOk = mustHaveReg === 'None' || !mustField ? true : isYes(p[mustField]);
  const prefOk =
    preferredReg === 'GST'
      ? isYes(p.gst)
      : preferredReg === 'Udyam'
      ? isYes(p.udyam)
      : true;

  const c: SchemeScoreBreakdown = {
    base: s.baseWeight || 0,
    entity: entityOk ? pts.entity : 0,
    stage: has(s.stageFit, p.businessStage) ? pts.stage : 0,
    promoter:
      has(promoterFit, 'General') || has(promoterFit, p.promoterCategory) ? pts.promoter : 0,
    sector:
      has(s.sectorFit, 'General') ||
      has(s.sectorFit, p.sector) ||
      aliases.some((a) => has(s.sectorFit, a))
        ? pts.sector
        : 0,
    state: stateOk ? pts.state : 0,
    mustReg: mustOk ? pts.mustReg : 0,
    preferredReg: prefOk ? pts.preferredReg : 0,
    funding: has(s.fundingFit, p.fundingPurpose) ? pts.funding : 0,
    project:
      !s.minProject ||
      (Number(p.projectCost) >= s.minProject &&
        (!s.maxProject || Number(p.projectCost) <= s.maxProject))
        ? pts.project
        : 0,
  };

  const total = Object.values(c).reduce((a, b) => a + b, 0);
  let status: 'Eligible Now' | 'Eligible After Action' | 'Low Fit' =
    total >= rules.thresholds.eligibleNow
      ? 'Eligible Now'
      : total >= rules.thresholds.afterAction
      ? 'Eligible After Action'
      : 'Low Fit';

  const actions: string[] = [];
  if (!mustOk) {
    actions.push(`Complete ${mustHaveReg} registration`);
    if (g.missingMustRegCapsAtAfterAction && status === 'Eligible Now') {
      status = 'Eligible After Action';
    }
  }
  if (!prefOk) {
    actions.push('Register on GST portal');
  }
  if (!stateOk && g.stateMismatchIsLowFit) {
    status = 'Low Fit';
  }
  if (!entityOk && g.entityMismatchIsLowFit) {
    status = 'Low Fit';
  }
  if (s.minBusinessAge && Number(p.businessAge) < s.minBusinessAge) {
    actions.push(`Requires at least ${s.minBusinessAge} years of operational history`);
  }
  if (s.requiresGeM && !isYes(p.gem)) {
    actions.push('Register on Government e-Marketplace (GeM)');
  }

  const why =
    status === 'Eligible Now'
      ? 'Strong profile alignment with sector, stage, and criteria.'
      : status === 'Eligible After Action'
      ? 'High potential match; completing pending registrations or documentation will unlock full eligibility.'
      : 'Low match based on current stage, entity type, or location criteria.';

  return {
    schemeId: s.schemeId,
    name: s.name,
    category: s.category,
    level: s.level,
    description: s.docsNotes || s.targetApplicant,
    benefits: s.benefits || [],
    officialUrl: s.officialUrl,
    documentsRequired: s.documentsRequired || [],
    baseWeight: s.baseWeight || 0,
    score: total,
    maxScore: (s.baseWeight || 0) + 20,
    breakdown: c,
    status,
    missingRegistration: mustOk ? null : mustHaveReg,
    actions,
    why,
  };
}

const LEVEL_RANK: Record<string, number> = { Central: 0, 'Central/State': 1, State: 2 };

export function runEligibility(
  profile: IntakeProfile,
  schemes: SchemeItem[] = schemesData as SchemeItem[],
  rules = DEFAULT_RULES
): EligibilityAssessment {
  const active = schemes.filter((s) => s.isActive !== false && s.isPublished !== false);
  const results = active.map((s) => scoreScheme(profile, s, rules));

  results.sort(
    (a, b) =>
      b.score - a.score ||
      b.baseWeight - a.baseWeight ||
      (LEVEL_RANK[a.level] ?? 3) - (LEVEL_RANK[b.level] ?? 3) ||
      a.schemeId.localeCompare(b.schemeId)
  );

  const counts = { eligibleNow: 0, afterAction: 0, lowFit: 0 };
  results.forEach((r) => {
    if (r.status === 'Eligible Now') counts.eligibleNow++;
    else if (r.status === 'Eligible After Action') counts.afterAction++;
    else counts.lowFit++;
  });

  const nowIds = new Set(results.filter((r) => r.status === 'Eligible Now').map((r) => r.schemeId));

  const readinessFlags: Record<string, { missing: boolean; unlocks: number }> = {};
  for (const [reg, field] of Object.entries(REG_FIELD)) {
    const missing = !isYes(profile[field]);
    const simProfile: IntakeProfile = { ...profile, [field]: 'Yes' };
    const unlocks = missing
      ? active.filter(
          (s) => !nowIds.has(s.schemeId) && scoreScheme(simProfile, s, rules).status === 'Eligible Now'
        ).length
      : 0;
    readinessFlags[reg] = { missing, unlocks };
  }

  const schemeReadiness = results.length
    ? Math.round(
        (results.reduce((a, r) => a + Math.min(r.score / r.maxScore, 1), 0) / results.length) * 100
      )
    : 0;

  // Digital audit heuristic (website + social presence)
  let websiteScore: number | null = null;
  if (profile.website && profile.website.trim().length > 3) {
    websiteScore = profile.website.includes('.') ? 78 : 50;
  }
  let socialScore: number | null = null;
  if (profile.social) {
    const filledSocials = Object.values(profile.social).filter(
      (v) => typeof v === 'string' && v.trim().length > 0
    ).length;
    if (filledSocials > 0) {
      socialScore = Math.min(95, 45 + filledSocials * 15);
    }
  }

  // Calculate overall readiness
  let weightedTotal = schemeReadiness * (rules.readinessWeights.scheme / 100);
  let totalWeight = rules.readinessWeights.scheme;

  if (websiteScore !== null) {
    weightedTotal += websiteScore * (rules.readinessWeights.website / 100);
    totalWeight += rules.readinessWeights.website;
  }
  if (socialScore !== null) {
    weightedTotal += socialScore * (rules.readinessWeights.social / 100);
    totalWeight += rules.readinessWeights.social;
  }

  const overallReadiness = Math.round((weightedTotal / totalWeight) * 100);

  // Simulation: all missing registrations completed
  const simulatedAll: IntakeProfile = {
    ...profile,
    udyam: 'Yes',
    dpiit: 'Yes',
    gst: 'Yes',
    iec: 'Yes',
    gem: 'Yes',
    fssai: 'Yes',
  };
  const simResults = active.map((s) => scoreScheme(simulatedAll, s, rules));
  const simNow = simResults.filter((r) => r.status === 'Eligible Now').length;
  const simSchemeReadiness = simResults.length
    ? Math.round(
        (simResults.reduce((a, r) => a + Math.min(r.score / r.maxScore, 1), 0) / simResults.length) * 100
      )
    : 0;

  const potential = {
    additionalSchemes: Math.max(simNow - counts.eligibleNow, 0),
    readinessAfter: Math.min(100, Math.max(overallReadiness + 15, simSchemeReadiness)),
  };

  const top15 = results.filter((r) => r.status !== 'Low Fit').slice(0, 15);

  return {
    results,
    top15: top15.length ? top15 : results.slice(0, 10),
    counts,
    readinessFlags,
    schemeReadiness,
    overallReadiness: Math.min(100, Math.max(12, overallReadiness)),
    potential,
    digitalAudit: {
      websiteScore,
      socialScore,
    },
  };
}

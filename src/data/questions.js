// Zero Trust Maturity assessment content.
// Pillars and maturity stages are aligned with the CISA Zero Trust Maturity
// Model (ZTMM v2.0): Identity, Devices, Networks, Applications & Workloads, Data.
//
// Each pillar has two questions. Every answer option carries a maturity value
// from 1 (Traditional) to 5 (Optimal+). A pillar's score is the average of its
// two answers; the overall score is the average across pillars.

export const PILLARS = [
  {
    id: 'identity',
    name: 'Identity',
    short: 'IAM',
    accent: '#22d3ee',
    icon: 'identity',
    blurb: 'Authenticating and authorizing the right people and services.',
  },
  {
    id: 'device',
    name: 'Device',
    short: 'Endpoint',
    accent: '#34d399',
    icon: 'device',
    blurb: 'Knowing and trusting the endpoints requesting access.',
  },
  {
    id: 'network',
    name: 'Network',
    short: 'Network',
    accent: '#a78bfa',
    icon: 'network',
    blurb: 'Segmenting, encrypting, and inspecting all traffic.',
  },
  {
    id: 'application',
    name: 'Application',
    short: 'Workloads',
    accent: '#f472b6',
    icon: 'application',
    blurb: 'Securing how applications and workloads are accessed and built.',
  },
  {
    id: 'data',
    name: 'Data',
    short: 'Data',
    accent: '#fbbf24',
    icon: 'data',
    blurb: 'Classifying, governing, and protecting data everywhere.',
  },
]

// Maturity stage labels by score band. CISA defines four stages; we add a
// "Leading" tier for organizations operating at the top of the Optimal range.
export const STAGES = [
  { min: 1.0, max: 1.74, label: 'Traditional', tone: '#f87171' },
  { min: 1.75, max: 2.74, label: 'Initial', tone: '#fb923c' },
  { min: 2.75, max: 3.74, label: 'Advanced', tone: '#facc15' },
  { min: 3.75, max: 4.49, label: 'Optimal', tone: '#34d399' },
  { min: 4.5, max: 5.0, label: 'Leading', tone: '#22d3ee' },
]

export const QUESTIONS = [
  // ---------------------------------------------------------------- Identity
  {
    id: 'id-auth',
    pillar: 'identity',
    prompt: 'How does your organization authenticate users?',
    context: 'Authentication strength & phishing resistance',
    options: [
      { value: 1, label: 'Passwords only — no multi-factor authentication.' },
      { value: 2, label: 'MFA is available but optional, or only on a few apps.' },
      { value: 3, label: 'MFA is enforced for most users through a central identity provider.' },
      { value: 4, label: 'Phishing-resistant MFA (FIDO2 / WebAuthn) for privileged users.' },
      { value: 5, label: 'Passwordless, phishing-resistant MFA org-wide with continuous re-authentication.' },
    ],
  },
  {
    id: 'id-authz',
    pillar: 'identity',
    prompt: 'How is access to resources authorized?',
    context: 'Least privilege & risk-based access',
    options: [
      { value: 1, label: 'Static, role-based access that is rarely reviewed.' },
      { value: 2, label: 'Role-based access with periodic manual access reviews.' },
      { value: 3, label: 'Centralized IdP enforcing group-based least privilege.' },
      { value: 4, label: 'Just-in-time / just-enough access for privileged roles.' },
      { value: 5, label: 'Continuous, context- and risk-aware authorization adjusted in real time.' },
    ],
  },

  // ------------------------------------------------------------------ Device
  {
    id: 'dev-posture',
    pillar: 'device',
    prompt: 'How do you verify device security posture before granting access?',
    context: 'Device trust at access time',
    options: [
      { value: 1, label: 'No device visibility or posture checks.' },
      { value: 2, label: 'Basic asset inventory with manual, occasional checks.' },
      { value: 3, label: 'MDM / EDR deployed; compliance verified at enrollment.' },
      { value: 4, label: 'Real-time posture (patch, compliance, EDR health) enforced at access.' },
      { value: 5, label: 'Continuous device-trust scoring that feeds every access decision.' },
    ],
  },
  {
    id: 'dev-inventory',
    pillar: 'device',
    prompt: 'How is your device and asset inventory managed?',
    context: 'Asset visibility & coverage',
    options: [
      { value: 1, label: 'No formal inventory of devices.' },
      { value: 2, label: 'Manual spreadsheet-based inventory.' },
      { value: 3, label: 'Automated inventory covering managed corporate devices.' },
      { value: 4, label: 'Automated inventory including unmanaged / IoT with risk classification.' },
      { value: 5, label: 'Real-time, fully automated inventory integrated with access policy.' },
    ],
  },

  // ----------------------------------------------------------------- Network
  {
    id: 'net-segmentation',
    pillar: 'network',
    prompt: 'How is your network segmented?',
    context: 'Segmentation & blast-radius control',
    options: [
      { value: 1, label: 'Flat network protected by a perimeter firewall only.' },
      { value: 2, label: 'VLAN segmentation by department or site.' },
      { value: 3, label: 'Macro-segmentation between major trust zones.' },
      { value: 4, label: 'Micro-segmentation around critical workloads.' },
      { value: 5, label: 'Identity-aware micro-segmentation / software-defined perimeter.' },
    ],
  },
  {
    id: 'net-encryption',
    pillar: 'network',
    prompt: 'How is network traffic encrypted and inspected?',
    context: 'Encryption in transit & traffic analysis',
    options: [
      { value: 1, label: 'Limited encryption; internal traffic is implicitly trusted.' },
      { value: 2, label: 'TLS for external traffic; internal traffic mostly cleartext.' },
      { value: 3, label: 'Encryption in transit for most internal traffic.' },
      { value: 4, label: 'Encrypted internal traffic with inspection at key boundaries.' },
      { value: 5, label: 'Ubiquitous encryption with continuous, ML-driven traffic analysis.' },
    ],
  },

  // ------------------------------------------------------------- Application
  {
    id: 'app-access',
    pillar: 'application',
    prompt: 'How do users access internal applications?',
    context: 'Application access model (VPN vs. ZTNA)',
    options: [
      { value: 1, label: 'VPN grants broad, flat network access once connected.' },
      { value: 2, label: 'VPN with some downstream access controls.' },
      { value: 3, label: 'Per-application access through a reverse proxy.' },
      { value: 4, label: 'ZTNA / identity-aware proxy per app — no implicit network access.' },
      { value: 5, label: 'Continuous, context-aware per-session access to every application.' },
    ],
  },
  {
    id: 'app-secdev',
    pillar: 'application',
    prompt: 'How is security integrated into application development?',
    context: 'DevSecOps & workload assurance',
    options: [
      { value: 1, label: 'Security tested manually, if at all, before release.' },
      { value: 2, label: 'Periodic vulnerability scans against production apps.' },
      { value: 3, label: 'SAST / DAST runs in the CI pipeline.' },
      { value: 4, label: 'Automated security testing and dependency scanning gate releases.' },
      { value: 5, label: 'Continuous testing, threat modeling, and runtime protection (DevSecOps).' },
    ],
  },

  // -------------------------------------------------------------------- Data
  {
    id: 'data-classification',
    pillar: 'data',
    prompt: 'How is your data classified and inventoried?',
    context: 'Data discovery & classification',
    options: [
      { value: 1, label: 'Data is not classified.' },
      { value: 2, label: 'Some data is classified manually.' },
      { value: 3, label: 'A defined classification scheme is applied to key repositories.' },
      { value: 4, label: 'Automated discovery and classification (DLP-tagged).' },
      { value: 5, label: 'Continuous automated classification with data lineage across environments.' },
    ],
  },
  {
    id: 'data-protection',
    pillar: 'data',
    prompt: 'How is sensitive data protected?',
    context: 'Encryption & access governance',
    options: [
      { value: 1, label: 'Minimal encryption and broad, unrestricted access.' },
      { value: 2, label: 'Encryption at rest on some systems.' },
      { value: 3, label: 'Encryption at rest and in transit, with access controls on sensitive data.' },
      { value: 4, label: 'Granular access plus DLP enforcement on sensitive data.' },
      { value: 5, label: 'Encryption everywhere with automated, tag-driven access governance.' },
    ],
  },
]

// Per-pillar guidance keyed by maturity stage. Shown on the results page to
// turn a score into a concrete next move.
export const RECOMMENDATIONS = {
  identity: {
    Traditional:
      'Stand up a central identity provider and enforce MFA for all users — this is the single highest-leverage Zero Trust control.',
    Initial:
      'Make MFA mandatory everywhere and begin rolling out phishing-resistant factors (FIDO2 / passkeys) for admins.',
    Advanced:
      'Introduce just-in-time privileged access and start feeding risk signals into authorization decisions.',
    Optimal:
      'Move toward fully passwordless auth and continuous, risk-adaptive authorization across every session.',
    Leading:
      'Sustain continuous verification and red-team your identity fabric for session-hijacking and token-theft paths.',
  },
  device: {
    Traditional:
      'Build an authoritative asset inventory and deploy EDR/MDM — you cannot trust devices you cannot see.',
    Initial:
      'Automate inventory and require device compliance (encryption, patch level, EDR) before access is granted.',
    Advanced:
      'Enforce real-time posture checks at the point of access and extend coverage to unmanaged and IoT devices.',
    Optimal:
      'Implement continuous device-trust scoring that dynamically adjusts access as posture changes.',
    Leading:
      'Integrate device trust with identity and network signals for unified, real-time policy decisions.',
  },
  network: {
    Traditional:
      'Move beyond a single perimeter — begin segmenting the network and encrypting internal traffic.',
    Initial:
      'Progress from VLANs to macro-segmentation between trust zones and expand encryption in transit.',
    Advanced:
      'Micro-segment around critical workloads and add inspection at internal boundaries.',
    Optimal:
      'Adopt identity-aware micro-segmentation and continuous, analytics-driven traffic monitoring.',
    Leading:
      'Operate a software-defined perimeter with ML anomaly detection and automated containment.',
  },
  application: {
    Traditional:
      'Replace broad VPN access with per-application access and introduce basic security testing.',
    Initial:
      'Adopt a reverse proxy or ZTNA broker and add SAST/DAST to your CI pipeline.',
    Advanced:
      'Eliminate implicit network access with identity-aware proxies and gate releases on security checks.',
    Optimal:
      'Deliver continuous, context-aware per-session access and add runtime application protection.',
    Leading:
      'Mature DevSecOps with threat modeling, supply-chain assurance, and automated runtime defense.',
  },
  data: {
    Traditional:
      'Establish a data classification scheme and encrypt sensitive data at rest and in transit.',
    Initial:
      'Apply your classification scheme to key repositories and begin automating data discovery.',
    Advanced:
      'Deploy automated classification with DLP tagging and tighten access to sensitive data.',
    Optimal:
      'Enforce granular, tag-driven access governance with encryption everywhere.',
    Leading:
      'Achieve continuous classification with data lineage and policy-as-code across all environments.',
  },
}

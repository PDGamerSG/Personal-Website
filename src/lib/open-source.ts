export interface Contribution {
  org: string
  repo: string
  /** What the merged pull requests changed */
  summary: string
  /** Merged pull requests, counted on GitHub in Dec 2026 */
  merged: number
  /** GitHub list of my pull requests in that repo */
  url: string
}

const myPulls = (repo: string) => `https://github.com/${repo}/pulls?q=author%3APDGamerSG`

export const contributions: Contribution[] = [
  {
    org: 'Lexsi Labs',
    repo: 'SafeTune',
    summary: 'Multilingual jailbreak benchmarks, and a better way to rank layers in a safety circuit.',
    merged: 2,
    url: myPulls('Lexsi-Labs/SafeTune'),
  },
  {
    org: 'Lexsi Labs',
    repo: 'AuditKIT',
    summary: 'A refusal scorer that works in seven languages, plus loaders for three safety datasets.',
    merged: 2,
    url: myPulls('Lexsi-Labs/AuditKIT'),
  },
  {
    org: 'Lexsi Labs',
    repo: 'CircuitKIT',
    summary: 'A multilingual task for finding the refusal circuit of a chat model.',
    merged: 1,
    url: myPulls('Lexsi-Labs/CircuitKIT'),
  },
  {
    org: 'Lexsi Labs',
    repo: 'CuratorKIT',
    summary: 'Train and test splits that keep related samples together, with a leakage check.',
    merged: 1,
    url: myPulls('Lexsi-Labs/CuratorKIT'),
  },
  {
    org: 'MetaBrainz',
    repo: 'ListenBrainz',
    summary: 'Fixes to the music player, listen navigation and import cancelling.',
    merged: 4,
    url: myPulls('metabrainz/listenbrainz-server'),
  },
  {
    org: 'Flagsmith',
    repo: 'Flagsmith',
    summary: 'Project tags in the MCP server, and an audit log fix.',
    merged: 2,
    url: myPulls('Flagsmith/flagsmith'),
  },
  {
    org: 'HydraDB',
    repo: 'SelfGraph',
    summary: 'Two fixes that make the citation checker stricter and less noisy.',
    merged: 2,
    url: myPulls('hydra-db/selfgraph'),
  },
]

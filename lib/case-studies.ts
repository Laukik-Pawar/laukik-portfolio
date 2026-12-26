type EvidenceLink = { label: string; url: string };

export type CaseStudy = {
  slug: string;
  repo: string;
  name: string;
  title: string;
  status: string;
  problem: string;
  approach: string;
  flow: { title: string; detail: string }[];
  decisions: { challenge: string; decision: string }[];
  metrics: { value: string; label: string }[];
  finding: string;
  limitations: string[];
  evidence: EvidenceLink[];
};

const github = "https://github.com/Laukik-Pawar/";

export const caseStudies: CaseStudy[] = [
  {
    slug: "archrisk-ai", repo: "ArchRisk-AI-2.0",
    name: "ArchRisk-AI 2.0", title: "Which dependencies make a distributed system fragile?",
    status: "Research prototype · saved experiments",
    problem: "A service that looks insignificant in an architecture diagram may be critical to several user journeys. Missing or misclassified dependencies can make a risk ranking misleading.",
    approach: "Turn design documents into schema-validated graphs, construct reference dependencies from deployment evidence, compare graph-learning and heuristic rankings, and test the relationship between structural exposure and observed failures.",
    flow: [
      { title: "Extract", detail: "Design documents → validated dependencies" },
      { title: "Ground", detail: "Configs and source → reference graph" },
      { title: "Rank", detail: "Heuristics, GCN, GIN and GraphGPS" },
      { title: "Validate", detail: "Docker outages → journey-level impact" },
    ],
    decisions: [
      { challenge: "LLM extraction can miss dependencies", decision: "Score extraction against reference graphs and report precision, recall and edge F1 rather than treating valid JSON as correct." },
      { challenge: "Structural exposure can be indirect", decision: "Compare graph models with simpler baselines under leave-one-system-out evaluation, with five seeds." },
      { challenge: "Simulated labels are not observed failures", decision: "Measure failures across 12 user journeys in the Astronomy Shop experiment, and report correlations separately." },
    ],
    metrics: [{ value: "91", label: "Reference components across 5 architectures" }, { value: "129", label: "Reference dependencies" }, { value: "0.857", label: "GraphGPS mean Spearman vs simulated impact" }, { value: "21", label: "Docker component outage experiments" }],
    finding: "Against observed journey impact, hard-edge simulation reached Spearman 0.556, while GraphGPS reached 0.435. The simpler model performed better on this target despite GraphGPS ranking simulated structural impact well.",
    limitations: ["Only one demo architecture supplied the observed outage evidence.", "Structural impact is not production outage probability. Synthetic graph variants are not independent real systems.", "Frontend runtime verification and independent human expert review are not established."],
    evidence: [
      { label: "Research methodology", url: github + "ArchRisk-AI-2.0/blob/main/project_final/README.md" },
      { label: "Final empirical findings", url: github + "ArchRisk-AI-2.0/blob/main/project_final/FINAL_FINDINGS.md" },
      { label: "Saved fault-injection evidence", url: github + "ArchRisk-AI-2.0/blob/main/project_final/results/fault_injection.json" },
    ],
  },
  {
    slug: "omnistream-ai", repo: "OmniStream-AI", name: "OmniStream-AI",
    title: "Making content discovery work across platforms",
    status: "Application prototype · experimental personalized ranking",
    problem: "A user can have highly related interests on Reddit and YouTube, but each source reveals only a partial picture. Repeated content and changing interests make discovery even harder.",
    approach: "Normalize authorized interaction history, infer topics, generate bounded search queries, and rerank retrieved candidates before publishing an account-scoped recommendation feed.",
    flow: [
      { title: "Collect", detail: "Authorized Reddit and optional YouTube history" },
      { title: "Understand", detail: "Deduplicate, group topics and weight interests" },
      { title: "Discover", detail: "Search, rerank and filter consumed content" },
      { title: "Publish", detail: "Transactionally store results and run status" },
    ],
    decisions: [
      { challenge: "Duplicate and previously consumed content", decision: "Canonicalize interaction identities and filter consumed candidates before diversity optimization." },
      { challenge: "Unbounded external API and model work", decision: "Cap history and retrieval; fall back to search order when experimental reranking fails." },
      { challenge: "A partial run must not replace a successful feed", decision: "Store run state and recommendations in one transaction for completed publication; retain a latest-successful-feed query." },
      { challenge: "Cross-platform account ownership", decision: "Use account-scoped identity validation and server-side sessions; persistent and scheduled processing is configuration-gated." },
    ],
    metrics: [{ value: "5", label: "Maximum search queries per personalized run" }, { value: "10", label: "Maximum results per query" }, { value: "20", label: "Configured top-K upper bound" }, { value: "Passed", label: "Main-branch test workflow, Dec 12, 2026" }],
    finding: "The repository implements bounded retrieval, deduplication, fallback behavior and atomic feed publication. Automated tests cover the earlier ranking engine, but they do not prove that the current personalized recommendations are more relevant.",
    limitations: ["No reviewed relevance benchmark or user study is established. Precision@K and nDCG@K remain useful next evaluations.", "External APIs require authorized credentials, quotas and working deployment configuration.", "A passing CI workflow does not verify live OAuth, production privacy controls or every scheduled path."],
    evidence: [
      { label: "Personalized pipeline", url: github + "OmniStream-AI/blob/main/app/services/personalized_recommendation_service.py" },
      { label: "Atomic feed storage", url: github + "OmniStream-AI/blob/main/app/services/recommendation_storage_service.py" },
      { label: "CI verification", url: github + "OmniStream-AI/actions/runs/48991702957" },
      { label: "Deployment hardening PR", url: github + "OmniStream-AI/pull/2" },
    ],
  },
  {
    slug: "nyc-citi-bike", repo: "NYC_Citibike_Tracker", name: "NYC Citi Bike",
    title: "Turning changing bike availability into a repeatable prediction pipeline",
    status: "Local MLOps prototype",
    problem: "Station availability changes continuously. Combining live station records and weather observations requires careful incremental processing, while a model trained once can become stale.",
    approach: "Collect station status and recorded weather, incrementally build a feature table, compare regressors using mean absolute error, and expose the selected model through a prediction API.",
    flow: [
      { title: "Ingest", detail: "Station status and city weather → raw PostgreSQL tables" },
      { title: "Transform", detail: "Watermark + nearest weather using LATERAL JOIN" },
      { title: "Train", detail: "Compare four regressors by held-out MAE" },
      { title: "Serve", detail: "Export model → FastAPI and Streamlit" },
    ],
    decisions: [
      { challenge: "Avoid reprocessing all raw rows", decision: "Record the highest transformed raw ID in a watermark; fetch subsequent records only." },
      { challenge: "Weather and station records arrive independently", decision: "Join each reading to the nearest recorded weather time and derive calendar features." },
      { challenge: "Do not assume a single estimator wins", decision: "Compare linear regression, decision tree, random forest and gradient boosting and export the lowest-MAE model." },
    ],
    metrics: [{ value: "5 min", label: "ETL schedule configured in Airflow" }, { value: "15 min", label: "Retraining schedule configured in Airflow" }, { value: "4", label: "Candidate regression algorithms" }, { value: "100", label: "Station records sampled per ingestion run (up to)" }],
    finding: "This is a repeatable data-to-model workflow, not a validated station-specific forecast. The actual model takes hour, day, weekend and temperature, rather than the station ID.",
    limitations: ["The current random train/test split is not a time-based forecast evaluation. Nearest-weather matching may select future observations.", "Feature append and watermark update occur separately; a failure between them may create duplicates after retry.", "The API loads the model on startup; scheduled training does not by itself guarantee a hot model reload.", "The dashboard's temperature trend is a synthetic illustration, not measured historical demand."],
    evidence: [
      { label: "Incremental transformation", url: github + "NYC_Citibike_Tracker/blob/main/scripts/transform.py" },
      { label: "Model selection", url: github + "NYC_Citibike_Tracker/blob/main/train_model.py" },
      { label: "Retraining DAG", url: github + "NYC_Citibike_Tracker/blob/main/dags/model_training_dag.py" },
      { label: "Prediction API", url: github + "NYC_Citibike_Tracker/blob/main/app.py" },
    ],
  },
  {
    slug: "nlp-research-evolution", repo: "NLP-Research-Evolution-2", name: "NLP Research Evolution",
    title: "Measuring shifts in scientific language without overstating causation",
    status: "Research project · saved evaluations",
    problem: "Apparent shifts in research topics and claim strength may reflect changing publication venues, lexical choices, or classifier errors rather than genuine changes in scientific behavior.",
    approach: "Process ACL Anthology metadata, compare topic and claim-strength classification across models, examine temporal lexical indicators, and test the sensitivity of trends to venue composition.",
    flow: [
      { title: "Prepare", detail: "Parse, clean and filter XML-derived paper metadata" },
      { title: "Measure", detail: "Compute longitudinal lexical indicators" },
      { title: "Evaluate", detail: "Compare local and API model predictions" },
      { title: "Check", detail: "Review errors and shared venue-family sensitivity" },
    ],
    decisions: [
      { challenge: "Keyword prevalence is only a proxy", decision: "Separate descriptive lexical analysis from supervised or model-labeled topic and claim classification." },
      { challenge: "Failures can inflate reported model scores", decision: "Include invalid outputs in evaluation and report macro-F1 alongside accuracy." },
      { challenge: "Different periods have different venue mixes", decision: "Repeat selected comparisons on a shared-venue-family subset and avoid causal claims about model releases." },
    ],
    metrics: [{ value: "93,261", label: "XML-derived records initially processed" }, { value: "64,583", label: "Papers in primary 2016–2025 analysis" }, { value: "45,109", label: "Papers in shared-venue sensitivity subset" }, { value: "0.6239", label: "Gemini zero-shot topic micro-F1 on reviewed set" }],
    finding: "The reviewed topic set contained 64 papers and the claim set contained 128 sentences. Gemini placed higher on topic classification; local Qwen variants performed differently on claim strength. The small and imbalanced claim set limits conclusions about rare classes.",
    limitations: ["Keyword prevalence is not proof of topic membership or unusually strong claims.", "Claim labels included only two hedged and 13 strong sentences; class-level conclusions are consequently limited.", "The time-period comparison is descriptive and does not establish the causal impact of generative AI."],
    evidence: [
      { label: "Methods and recalculated evaluation metrics", url: github + "NLP-Research-Evolution-2" },
      { label: "Phase 10 analysis documentation", url: github + "NLP-Research-Evolution-2/blob/main/results/phase10/README.md" },
    ],
  },
];

export function caseStudyForRepo(url: string | null | undefined): CaseStudy | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    const [owner, repository] = parsed.pathname.split("/").filter(Boolean);
    if (parsed.hostname !== "github.com" || owner?.toLowerCase() !== "laukik-pawar") return undefined;
    return caseStudies.find((study) => study.repo.toLowerCase() === repository?.replace(/\.git$/, "").toLowerCase());
  } catch {
    return undefined;
  }
}

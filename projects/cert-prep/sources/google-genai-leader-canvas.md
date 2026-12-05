<cursor_untrusted_data_1337 source="ReadCanvas">

Canvas "Google Gen AI Leader Prep" (https://cursor.com/canvas/store-31e6a273-aadb-4a80-a24f-a51eeab87ea1/a447eb9e-aa8b-48cc-a89d-096fcc7f1ccd):

import { Page, Section, Table, Text, Callout, Segmented, NumberedList, Button, useState, useMemo } from "grok/canvas";

type Tab = "overview" | "notes" | "quiz";
type Domain = "fundamentals" | "offerings" | "techniques" | "business";

type Q = {
  domain: Domain;
  stem: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: string;
};

const LETTERS = ["A", "B", "C", "D"] as const;

const META: Record<Domain, { label: string; short: string; weight: string; total: number }> = {
  fundamentals: { label: "Fundamentals of gen AI", short: "Fundamentals", weight: "~30%", total: 12 },
  offerings: { label: "Google Cloud's gen AI offerings", short: "Offerings", weight: "~35%", total: 14 },
  techniques: { label: "Techniques to improve gen AI model output", short: "Techniques", weight: "~20%", total: 8 },
  business: { label: "Business strategies for a successful gen AI solution", short: "Business", weight: "~15%", total: 6 },
};

const QS: Q[] = [
  {
    domain: "fundamentals",
    stem: "A retailer wants one model that can read product photos, customer emails, and short clips together. Which kind of foundation model fits best?",
    choices: [
      "A multimodal foundation model",
      "A diffusion model that only generates images",
      "An unsupervised clustering model",
      "A speech-to-text API on its own",
    ],
    answer: 0,
    why: "Multimodal foundation models accept more than one type of input, such as text, images, and video. A diffusion model is mainly a generation method, often for images. Clustering and a single speech API do not cover all of those inputs in one foundation model.",
  },
  {
    domain: "offerings",
    stem: "Staff already work in Gmail and Docs and want AI help drafting mail and summarizing documents, with no custom model to build. Which offering fits?",
    choices: [
      "Agent Platform AutoML",
      "Gemini for Google Workspace",
      "Cloud Armor",
      "Veo",
    ],
    answer: 1,
    why: "Gemini for Google Workspace, also called Google Workspace with Gemini, is the assistant built into Gmail, Docs, Slides, Sheets, and other Workspace apps. AutoML is for training or customizing models. Cloud Armor is a security product. Veo generates video.",
  },
  {
    domain: "fundamentals",
    stem: "Finance has past invoices labeled paid or overdue and wants a model to label new invoices the same way. Which machine learning approach is this?",
    choices: [
      "Unsupervised learning",
      "Reinforcement learning",
      "Supervised learning",
      "Prompt chaining",
    ],
    answer: 2,
    why: "Supervised learning trains on labeled examples, here paid or overdue. Unsupervised learning finds patterns in unlabeled data. Reinforcement learning learns from rewards and penalties. Prompt chaining is a prompting technique, not a training approach.",
  },
  {
    domain: "offerings",
    stem: "Developers need one place to discover, test, customize, and deploy Google, third-party, and open models. What should they use?",
    choices: [
      "Security Command Center",
      "Gemini for Google Workspace",
      "Model Garden on Agent Platform",
      "Cloud Storage by itself",
    ],
    answer: 2,
    why: "Model Garden on Gemini Enterprise Agent Platform is the model library for discovering, testing, customizing, and deploying models. Security Command Center is for security posture. Workspace with Gemini helps with everyday docs and mail. Cloud Storage holds files; it is not the model catalog.",
  },
  {
    domain: "techniques",
    stem: "A model answers a question about a policy that changed last week, but its training data stopped last year. What limitation is this?",
    choices: [
      "A temperature setting that is too low",
      "A knowledge cutoff",
      "A context window that is too large",
      "An IAM misconfiguration",
    ],
    answer: 1,
    why: "A knowledge cutoff means the model does not know facts after its training data ended. Grounding or RAG with current enterprise or world data is a recommended fix. Temperature, context window size, and IAM do not explain stale training knowledge.",
  },
  {
    domain: "fundamentals",
    stem: "Which statement best describes a foundation model?",
    choices: [
      "A large pre-trained model that can be adapted to many downstream tasks",
      "A small model you always train from scratch for a single report",
      "A database index that stores product SKUs",
      "An API gateway that routes web traffic",
    ],
    answer: 0,
    why: "Foundation models are large models pre-trained on broad data, then adapted with prompts, grounding, or fine-tuning. They are not a one-off report model, a database index, or a networking gateway.",
  },
  {
    domain: "offerings",
    stem: "Older study notes say Vertex AI. What current name does the exam guide use for that platform?",
    choices: [
      "Google AI Studio only",
      "BigQuery ML only",
      "Gemini Enterprise Agent Platform, also called Agent Platform",
      "Cloud Armor",
    ],
    answer: 2,
    why: "Official Google Cloud docs, updated Nov 12, 2026, rename Vertex AI Platform to Gemini Enterprise Agent Platform, also called Agent Platform. Google AI Studio is the browser tool for fast prototyping. BigQuery ML and Cloud Armor are different products.",
  },
  {
    domain: "business",
    stem: "What is Google's Secure AI Framework, or SAIF?",
    choices: [
      "A video generation model",
      "A Workspace add-on for Gmail drafts",
      "A prompting style like few-shot",
      "Google's framework to help organizations build and deploy AI systems securely, with a focus on model risk, security, and privacy",
    ],
    answer: 3,
    why: "SAIF is Google's framework for securing AI systems. Official Google Cloud material describes it as addressing AI and ML model risk management, security, and privacy, and aiming for secure-by-default implementation. It is not a model, a Workspace add-on, or a prompt style.",
  },
  {
    domain: "fundamentals",
    stem: "Marketing wants still images created from text descriptions. Which Google foundation model does the exam guide name for image generation?",
    choices: [
      "Veo",
      "Imagen",
      "Gemma",
      "Speech-to-Text API",
    ],
    answer: 1,
    why: "The exam guide lists Imagen among Google's foundation models, and its strength is image generation. Veo is for video. Gemma is the open-model family. Speech-to-Text transcribes audio.",
  },
  {
    domain: "offerings",
    stem: "A contact center wants help for live agents during a call, such as next-best responses. Which Customer Engagement Suite product is built for that?",
    choices: [
      "Agent Assist",
      "Model Garden",
      "Imagen",
      "Cloud Storage",
    ],
    answer: 0,
    why: "The exam guide lists Agent Assist in Google's Customer Engagement Suite, which supports live agents. Model Garden is the model catalog. Imagen generates images. Cloud Storage stores objects.",
  },
  {
    domain: "techniques",
    stem: "The model invents a plausible but false source. What is this, and what does Google recommend first?",
    choices: [
      "A TPU outage; buy more GPUs",
      "A hallucination; ground the model, for example with RAG",
      "A context-window overflow; only shorten the brand name",
      "A Workspace outage; switch to Veo",
    ],
    answer: 1,
    why: "Hallucinations are confident but false outputs. Google-recommended practices include grounding, retrieval-augmented generation (RAG), better prompts, fine-tuning, and human in the loop. More GPUs or switching to a video model does not fix ungrounded answers.",
  },
  {
    domain: "fundamentals",
    stem: "A media team wants short promotional videos from a script. Which Google foundation model fits?",
    choices: [
      "Imagen",
      "Gemma",
      "Veo",
      "Document AI",
    ],
    answer: 2,
    why: "Veo is Google's video generation model, listed in the exam guide. Imagen is for images. Gemma is the open-model family. Document AI extracts data from documents.",
  },
  {
    domain: "offerings",
    stem: "You want employees to ask questions whose answers stay tied to your company's own documents. Which offering fits best?",
    choices: [
      "Raising the model's temperature",
      "Prebuilt RAG with Agent Search",
      "Veo",
      "IAM by itself",
    ],
    answer: 1,
    why: "The exam guide names prebuilt RAG with Agent Search as a Google Cloud grounding and RAG offering over enterprise data. Higher temperature makes output more random, not more factual. Veo generates video. IAM controls access; it does not retrieve documents into the answer.",
  },
  {
    domain: "business",
    stem: "Which Google Cloud security product does the exam guide name for security posture and threat visibility?",
    choices: [
      "Imagen",
      "Veo",
      "Security Command Center",
      "Gemini Advanced Gems",
    ],
    answer: 2,
    why: "The exam guide lists Identity and Access Management (IAM), Security Command Center, secure-by-design infrastructure, and workload monitoring tools. Imagen, Veo, and Gems are not security posture products.",
  },
  {
    domain: "fundamentals",
    stem: "Your security team wants an open model they can customize and run with more flexibility than a closed API. Which Google family is that?",
    choices: [
      "Gemma",
      "Imagen",
      "Veo",
      "Customer Engagement Suite",
    ],
    answer: 0,
    why: "Official docs describe Gemma as a family of lightweight open models, based on Gemini research, that you can run and customize. Imagen and Veo are generation models for images and video. The Customer Engagement Suite is a set of customer-experience products.",
  },
  {
    domain: "offerings",
    stem: "A product manager wants to try prompts in the browser quickly, without standing up enterprise agent workflows. Which tool is the better first stop?",
    choices: [
      "Security Command Center",
      "Cloud Armor",
      "Google AI Studio",
      "Contact Center as a Service",
    ],
    answer: 2,
    why: "Official Google Cloud guidance describes Google AI Studio as a web tool for prototyping and running prompts in the browser, the fast path for developers and learners. Agent Studio on Agent Platform is the enterprise workspace for designing and managing agents. The other options are security or contact-center products.",
  },
  {
    domain: "techniques",
    stem: "You want the model to show its step-by-step reasoning on a multi-step pricing problem. Which prompting technique should you use?",
    choices: [
      "Chain-of-thought prompting",
      "Zero-shot with no request to reason",
      "Lowering output length only",
      "Switching the task to Imagen",
    ],
    answer: 0,
    why: "Chain-of-thought prompting asks the model to reason step by step, which helps on multi-step problems. Zero-shot with no reasoning request, shorter output, or an image model will not reliably produce that reasoning.",
  },
  {
    domain: "fundamentals",
    stem: "Support tickets are free-text emails. What type of data is that?",
    choices: [
      "Structured data",
      "Unstructured data",
      "Labeled data, by definition",
      "Tabular data only",
    ],
    answer: 1,
    why: "Free-text emails are unstructured. Structured data lives in defined fields, such as rows and columns. Unstructured text is not labeled unless someone adds labels.",
  },
  {
    domain: "offerings",
    stem: "Your team will design, prototype, and manage enterprise agent reasoning loops on Google Cloud's platform. Which tool is built for that?",
    choices: [
      "Agent Studio",
      "Google Search only",
      "Imagen",
      "Cloud Translation API only",
    ],
    answer: 0,
    why: "Official docs describe Agent Studio on Gemini Enterprise Agent Platform as a low-code canvas for designing, prototyping, and managing agent reasoning loops and workflows. It was formerly Vertex AI Studio. Google Search, Imagen, and Translation API do not replace that agent-design workspace.",
  },
  {
    domain: "techniques",
    stem: "An agent should think, call a tool, observe the result, then continue. Which technique is that?",
    choices: [
      "Diffusion",
      "Unsupervised clustering",
      "ReAct prompting",
      "Raising safety settings only",
    ],
    answer: 2,
    why: "ReAct (reason and act) interleaves reasoning with tool use and observations. Diffusion is a generation method. Clustering is unsupervised ML. Safety settings filter content; they do not add a tool-use loop.",
  },
  {
    domain: "fundamentals",
    stem: "A spreadsheet of order IDs, dates, and totals is an example of what?",
    choices: [
      "Unstructured data",
      "A foundation model",
      "Structured data",
      "Multimodal model output",
    ],
    answer: 2,
    why: "Rows and columns with defined fields are structured data. Unstructured data includes free text, images, and audio. The spreadsheet is data, not a model.",
  },
  {
    domain: "offerings",
    stem: "Which description best matches Gemini Enterprise?",
    choices: [
      "A video generation model",
      "A TPU chip",
      "A DDoS protection product",
      "The workplace front door for AI, with agents, enterprise search, and connections to company data",
    ],
    answer: 3,
    why: "Official Google Cloud material describes Gemini Enterprise as the front door for AI in the workplace, bringing models, agents, and enterprise data together in a chat experience for employees. It is not a model, a chip, or a DDoS product.",
  },
  {
    domain: "business",
    stem: "A hospital chatbot might reveal a patient's name in an answer. Which responsible AI concern is this primarily?",
    choices: [
      "Privacy",
      "Temperature",
      "Context window size",
      "TPU quota",
    ],
    answer: 0,
    why: "Exposing personal or sensitive information is a privacy issue. The exam guide also points to anonymization and pseudonymization as privacy techniques. Temperature, context window, and quota are technical settings, not the core ethical issue here.",
  },
  {
    domain: "fundamentals",
    stem: "Training data is missing many regions and uses inconsistent product names. Which data-quality issue should you flag first?",
    choices: [
      "Completeness and consistency problems that will hurt model quality",
      "No issue, because models automatically repair poor data",
      "Only the cost of storage matters",
      "Only the file format matters",
    ],
    answer: 0,
    why: "The exam guide highlights data quality characteristics such as completeness, consistency, relevance, availability, cost, and format. Incomplete and inconsistent data will affect results. Models do not automatically fix bad data, and cost or format are not the only concerns here.",
  },
  {
    domain: "offerings",
    stem: "An agent must take an action in an external system, not just generate text. How do agents do that?",
    choices: [
      "By raising temperature",
      "By shortening the context window",
      "By turning off safety settings",
      "By using tools such as extensions, functions, data stores, and plugins",
    ],
    answer: 3,
    why: "The exam guide says agents use tools to interact with the external environment, and it names extensions, functions, data stores, and plugins. Sampling or safety settings do not give the agent a way to call an external system.",
  },
  {
    domain: "techniques",
    stem: "You show the model three example tickets and their priority labels, then a new ticket. Which prompting technique is this?",
    choices: [
      "Zero-shot prompting",
      "Few-shot prompting",
      "Training a new foundation model from scratch",
      "Reinforcement learning on a robot",
    ],
    answer: 1,
    why: "Few-shot prompting includes several examples in the prompt. Zero-shot gives no examples. One-shot would give a single example. This is not model pre-training or robotics reinforcement learning.",
  },
  {
    domain: "fundamentals",
    stem: "Legal staff paste 80-page contracts into the prompt. When you choose a foundation model, which factor matters most in this case?",
    choices: [
      "Whether the model is a diffusion model",
      "The model's context window",
      "How many TPUs a different region has",
      "Whether the contracts are stored as structured tables",
    ],
    answer: 1,
    why: "The exam guide lists context window among the factors for choosing a foundation model. A long contract needs a window large enough to hold the input. Diffusion, TPU counts in another region, and table format are not the main issue in this scenario.",
  },
  {
    domain: "offerings",
    stem: "You need to transcribe customer call recordings so an agent can analyze them. Which prebuilt API fits?",
    choices: [
      "Speech-to-Text API",
      "Imagen",
      "Veo",
      "Cloud Armor",
    ],
    answer: 0,
    why: "The exam guide lists Speech-to-Text among the prebuilt AI APIs agents can use as tools. Imagen and Veo generate images and video. Cloud Armor helps protect applications from attacks.",
  },
  {
    domain: "techniques",
    stem: "You want more varied, creative marketing slogans from a text model. Which sampling change is most appropriate?",
    choices: [
      "Increase temperature",
      "Set temperature as close to zero as possible",
      "Turn off grounding",
      "Disable safety settings",
    ],
    answer: 0,
    why: "In Google model settings, higher temperature increases randomness and can produce more diverse or creative text. Lower temperature is more deterministic. Turning off grounding or safety settings does not make the writing more creative, and disabling safety is not the right move.",
  },
  {
    domain: "fundamentals",
    stem: "The exam guide's five layers of the gen AI landscape are which of these?",
    choices: [
      "Prompts, tokens, temperature, top-p, and safety settings",
      "IAM, VPC, Cloud Armor, Security Command Center, and SAIF",
      "Infrastructure, models, platforms, agents, and applications",
      "Text, image, video, audio, and code",
    ],
    answer: 2,
    why: "Section 1.3 of the exam guide names five layers: infrastructure, models, platforms, agents, and applications. The other lists mix settings, security tools, or modalities, not those layers.",
  },
  {
    domain: "offerings",
    stem: "Employees should use a chat app with custom Gems and advanced Gemini features. Which offering is that?",
    choices: [
      "The Gemini app and Gemini Advanced, including Gems",
      "Cloud Run only",
      "Feature Store only",
      "Document Translation API only",
    ],
    answer: 0,
    why: "Exam guide section 2.2 covers the Gemini app and Gemini Advanced, including Gems. Cloud Run runs containers, Feature Store manages ML features, and Document Translation translates documents.",
  },
  {
    domain: "business",
    stem: "Two groups of loan applicants with similar profiles get very different model outcomes. What should leadership examine?",
    choices: [
      "Only the brand colors in the app",
      "Bias, fairness, and data quality",
      "Only maximum output length",
      "Only whether Veo was used",
    ],
    answer: 1,
    why: "The exam guide's responsible AI topics include data quality, bias, and fairness, plus accountability and explainability. UI colors, output length, or a video model do not explain uneven outcomes for similar applicants.",
  },
  {
    domain: "fundamentals",
    stem: "A team has trained a model and now wants the app to call it through an endpoint. Which machine learning lifecycle stage is this?",
    choices: [
      "Data ingestion",
      "Data preparation",
      "Model deployment",
      "Prompt chaining",
    ],
    answer: 2,
    why: "The exam guide's lifecycle stages are data ingestion, data preparation, model training, model deployment, and model management. Putting a trained model behind an endpoint is deployment. Prompt chaining is a prompting technique.",
  },
  {
    domain: "offerings",
    stem: "The exam guide calls out which custom hardware as part of Google Cloud's AI-optimized infrastructure?",
    choices: [
      "Only laptops under people's desks",
      "Google's custom-designed TPUs, along with GPUs, as part of the hypercomputer and data centers",
      "Only mechanical hard drives",
      "Only third-party CPUs, with no Google accelerators",
    ],
    answer: 1,
    why: "Section 2.1 lists essential infrastructure components such as the hypercomputer, Google's custom-designed TPUs, GPUs, data centers, and cloud computing.",
  },
  {
    domain: "techniques",
    stem: "Answers must stay tied to your company's first-party policy documents, not the open web. What should you do?",
    choices: [
      "Ground the model with first-party enterprise data, for example prebuilt RAG with Agent Search",
      "Ground only with Google Search",
      "Raise temperature",
      "Use Veo",
    ],
    answer: 0,
    why: "The exam guide distinguishes grounding with first-party enterprise data, third-party data, and world data. Internal policies call for first-party enterprise grounding, such as prebuilt RAG with Agent Search. Google Search grounds with world data. Higher temperature and Veo do not add your policy docs.",
  },
  {
    domain: "offerings",
    stem: "Google Cloud says it democratizes AI development. What does that mean in the exam guide?",
    choices: [
      "Every team must train a model from scratch",
      "Security controls are removed",
      "Low-code and no-code tools, pre-trained models, and APIs help more people build with AI",
      "Only overnight batch jobs are allowed",
    ],
    answer: 2,
    why: "Section 2.1 says the platform democratizes AI development with low-code and no-code tools, pre-trained models, and APIs. It does not mean dropping security or forcing every team to train from scratch.",
  },
  {
    domain: "techniques",
    stem: "Prompting and grounding are not enough. You need the model itself to keep your company's tone and special product terms. When is fine-tuning the better next step?",
    choices: [
      "When you only need today's inventory number from a database",
      "When you just want one better paragraph and have not tried a clearer prompt",
      "When the only gap is last week's internal policy text the model has never seen",
      "When you need the model to learn a lasting style or domain behavior that prompting and grounding do not deliver",
    ],
    answer: 3,
    why: "Fine-tuning adapts the model itself. For a live fact in a database, use grounding, RAG, or tools. For one better paragraph, try prompt engineering first. For new internal documents the model has not seen, ground or use RAG first. Fine-tuning is for lasting behavior or domain style.",
  },
  {
    domain: "offerings",
    stem: "A retailer wants customers to search a help site and get conversational, grounded answers. Which external search offering does the exam guide name?",
    choices: [
      "IAM",
      "Veo",
      "Agent Search on Gemini Enterprise Agent Platform, and Google Search",
      "Cloud Functions only",
    ],
    answer: 2,
    why: "Section 2.3 names Agent Search on Gemini Enterprise Agent Platform, and Google Search, as external search offerings. IAM, Veo, and Cloud Functions are not that search product.",
  },
  {
    domain: "business",
    stem: "Leadership asks how you will know the gen AI project is working. What should you do?",
    choices: [
      "Define metrics and methods to measure impact against business goals",
      "Wait until year two to measure anything",
      "Count prompts only",
      "Track TPU temperature only",
    ],
    answer: 0,
    why: "Section 4.1 includes identifying techniques to measure the impact of gen AI initiatives. Waiting, counting prompts, or watching hardware temperature is not a business impact plan.",
  },
  {
    domain: "business",
    stem: "Which practice belongs in a responsible AI approach as described in the exam guide?",
    choices: [
      "Hiding how the system makes decisions so rivals cannot copy it, with no path for accountability",
      "Building in transparency, accountability, and explainability, and checking privacy, bias, and fairness",
      "Using only unlabeled public data, with no privacy review",
      "Skipping human review because the model sounds confident",
    ],
    answer: 1,
    why: "Section 4.3 covers responsible AI and transparency, privacy, data quality, bias and fairness, and accountability and explainability. Opacity with no accountability, no privacy review, or skipping human oversight works against those principles.",
  },
];

const DOMAINS: Domain[] = ["fundamentals", "offerings", "techniques", "business"];

export default function App() {
  const [tab, setTab] = useState<Tab>("overview");
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>(() => Array(QS.length).fill(null));
  const [done, setDone] = useState(false);

  const q = QS[qi];
  const choice = picked[qi];

  const scores = useMemo(() => {
    const out: Record<Domain, { correct: number; answered: number; total: number }> = {
      fundamentals: { correct: 0, answered: 0, total: META.fundamentals.total },
      offerings: { correct: 0, answered: 0, total: META.offerings.total },
      techniques: { correct: 0, answered: 0, total: META.techniques.total },
      business: { correct: 0, answered: 0, total: META.business.total },
    };
    QS.forEach((item, i) => {
      const p = picked[i];
      if (p === null) return;
      out[item.domain].answered += 1;
      if (p === item.answer) out[item.domain].correct += 1;
    });
    return out;
  }, [picked]);

  const totalCorrect = DOMAINS.reduce((n, d) => n + scores[d].correct, 0);
  const totalAnswered = DOMAINS.reduce((n, d) => n + scores[d].answered, 0);

  function choose(i: number) {
    if (picked[qi] !== null) return;
    const next = picked.slice();
    next[qi] = i;
    setPicked(next);
  }

  function goNext() {
    if (qi >= QS.length - 1) setDone(true);
    else setQi(qi + 1);
  }

  function goPrev() {
    if (done) {
      setDone(false);
      setQi(QS.length - 1);
      return;
    }
    if (qi > 0) setQi(qi - 1);
  }

  function reset() {
    setQi(0);
    setPicked(Array(QS.length).fill(null));
    setDone(false);
  }

  function pct(correct: number, total: number) {
    if (total === 0) return 0;
    return Math.round((correct / total) * 100);
  }

  const weak = DOMAINS.filter((d) => scores[d].answered === scores[d].total && pct(scores[d].correct, scores[d].total) < 70);

  return (
    <Page
      width="full"
      title="Google Cloud Generative AI Leader prep"
      summary="Study notes and a 40-question practice quiz for Matt Jones. Exam facts and domain weights are from Google's official exam guide and certification page, checked Nov 14, 2026."
    >
      <Segmented<Tab>
        options={[
          { value: "overview", label: "Overview" },
          { value: "notes", label: "Notes" },
          { value: "quiz", label: "Practice quiz" },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab === "overview" && (
        <>
          <Section heading="Exam snapshot">
            <Table
              columns={["Item", "Official fact"]}
              rows={[
                ["Length", "90 minutes"],
                ["Questions", "50-60 multiple choice"],
                ["Price", "$99 plus tax where applicable"],
                ["Delivery", "Online proctored, or a test center (search for Google Cloud)"],
                ["Prerequisites", "None"],
                ["Languages", "English, Japanese, Spanish, Portuguese"],
                ["Validity", "3 years"],
                ["Level", "Business-level knowledge and strategic leadership, not hands-on implementation"],
              ]}
            />
            <Text>
              Source: the official certification page and exam guide, checked Nov 14, 2026. Google does not publish a passing score for this exam.
            </Text>
          </Section>

          <Section heading="Domains and weights">
            <Table
              columns={["Domain", "Weight", "Quiz questions"]}
              rows={DOMAINS.map((d) => [META[d].label, META[d].weight, String(META[d].total)])}
            />
            <Text>
              Weights are approximate, as published in the official exam guide. This practice quiz uses 40 original questions in the same proportions (12, 14, 8, and 6). They are not Google's sample questions.
            </Text>
          </Section>

          <Section heading="Name changes to memorize">
            <Callout lead="The exam uses current product names">
              Official Google Cloud docs, updated Nov 12, 2026, rename Vertex AI Platform to Gemini Enterprise Agent Platform, also called Agent Platform. Vertex AI Search is now Agent Search. Vertex AI Studio is now Agent Studio. Model Garden is still Model Garden, now on Agent Platform. Older materials may also say Agent Builder. The exam guide talks about building custom agents on Agent Platform and Agent Studio, not Agent Builder.
            </Callout>
          </Section>

          <Section heading="Official prep (free)">
            <NumberedList
              items={[
                "Exam guide (topics and weights): https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf",
                "Learning path on Google Skills: https://www.skills.google/paths/1951. The five courses are Gen AI: Beyond the Chatbot; Unlock Foundational Concepts; Navigate the Landscape; Gen AI Apps: Transform Your Work; and Gen AI Agents: Transform Your Organization.",
                "Sample questions: open Step 3 on the certification page. They are free, untimed, and you can retake them. If you close them mid-way, your work is not saved. Google says they do not represent the full range or difficulty of the exam, and your score on them should not be used to predict your exam result.",
              ]}
            />
            <Text>
              Certification page and official sample questions: https://cloud.google.com/learn/certification/generative-ai-leader
            </Text>
          </Section>
        </>
      )}

      {tab === "notes" && (
        <>
          <Section heading="1. Fundamentals of gen AI (~30%)">
            <Text>
              Core terms: AI is systems that perform tasks that usually need human intelligence. Machine learning (ML) lets systems learn from data. Natural language processing (NLP) is AI that works with human language. Generative AI creates new content, such as text, images, code, or video. A foundation model is a large pre-trained model you can adapt to many tasks. A large language model (LLM) is a foundation model focused on language. A multimodal foundation model accepts or produces more than one type of data, such as text, images, and video. Diffusion models generate content, often images, by iterative refinement. Prompt engineering is how you write instructions. Prompt tuning is a way to adapt a model with learned prompts. Fine-tuning further trains the model on your examples.
            </Text>
            <Text>
              ML approaches: supervised learning uses labeled data. Unsupervised learning finds patterns in unlabeled data. Reinforcement learning learns from rewards and penalties.
            </Text>
            <Text>
              ML lifecycle, in guide order: data ingestion, data preparation, model training, model deployment, and model management. On Google Cloud, training, deployment, and management now sit on Agent Platform. Related official capabilities include Managed Training, AutoML, Endpoints, Model Registry, Model Monitoring, and Feature Store (formerly Vertex AI tools under those names).
            </Text>
            <Text>
              Choosing a foundation model: modality, context window, security, availability and reliability, cost, performance, fine-tuning, and customization. Gen AI use cases in the guide: create, summarize, discover, and automate, including text, image, code, and video generation, data analysis, and personalized experiences.
            </Text>
            <Text>
              Data: structured data has defined fields, such as spreadsheets and databases. Unstructured data includes emails, PDFs, images, and audio. Labeled data has the answers attached; unlabeled data does not. Data quality and access matter: completeness, consistency, relevance, availability, cost, and format.
            </Text>
            <Text>
              Five landscape layers in the guide: infrastructure, models, platforms, agents, and applications.
            </Text>
            <Text>
              Google's foundation models in the guide: Gemini is the multimodal model family for reasoning and generation across text, code, images, and more. Gemma is the open-model family you can customize and run with more flexibility. Imagen is the image-generation model named in the guide. Veo is the video-generation model.
            </Text>
          </Section>

          <Section heading="2. Google Cloud's gen AI offerings (~35%)">
            <Text>
              Strengths to know: an AI-first approach, an enterprise-ready platform that is responsible, secure, private, reliable, and scalable, a broad ecosystem across Google products, an open approach, and AI-optimized infrastructure (hypercomputer, custom TPUs, GPUs, data centers, cloud computing). Customers keep control over data through security, privacy, and governance. The platform also democratizes development with low-code and no-code tools, pre-trained models, and APIs.
            </Text>
            <Text>
              Prebuilt work offerings: the Gemini app and Gemini Advanced, including Gems, for chat and custom assistants. Gemini Enterprise is the workplace front door for AI, with agents, multimodal search, the Gemini Notebook API, and custom agent capabilities. (The official learning path also uses the name Gemini Notebook. Older materials may say NotebookLM.) Gemini for Google Workspace helps in Gmail, Docs, Slides, Sheets, and other Workspace apps.
            </Text>
            <Text>
              Customer experience: Agent Search on Gemini Enterprise Agent Platform, and Google Search, for external search. The Customer Engagement Suite includes Conversational Agents, Agent Assist (help for live agents), Conversational Insights, and Google Cloud Contact Center as a Service.
            </Text>
            <Text>
              Build on Agent Platform: Model Garden (discover, test, customize, and deploy Google, third-party, and open models), Agent Search, Agent Platform AutoML, custom agents, and RAG offerings (prebuilt RAG with Agent Search, and RAG APIs).
            </Text>
            <Text>
              Agent tools: extensions, functions, data stores, and plugins, so an agent can act in the outside world. APIs and services the guide names include Cloud Storage, databases, Cloud Functions, Cloud Run, Agent Platform, Speech-to-Text, Text-to-Speech, Translation, Document Translation, Document AI, Cloud Vision, Cloud Video Intelligence, the Natural Language API, and the Google Cloud API Library.
            </Text>
            <Text>
              Google AI Studio vs Agent Studio: Google AI Studio is the fast browser tool for prototyping prompts and trying Gemini models. Agent Studio (formerly Vertex AI Studio) is the enterprise, low-code workspace on Agent Platform for designing, prototyping, and managing agent reasoning loops and workflows.
            </Text>
          </Section>

          <Section heading="3. Techniques to improve model output (~20%)">
            <Text>
              Common foundation-model limits: data dependency, knowledge cutoff, bias, fairness issues, hallucinations, and edge cases. Recommended responses: grounding, retrieval-augmented generation (RAG), prompt engineering, fine-tuning, and human in the loop (HITL).
            </Text>
            <Text>
              Keep watching models after launch: automatic model upgrades, key performance indicators, security patches and updates, versioning, performance tracking, drift monitoring, and Agent Platform Feature Store.
            </Text>
            <Text>
              Prompting: zero-shot (no examples), one-shot (one example), few-shot (several examples), role prompting (give the model a role), and prompt chaining (break work into linked prompts). Advanced: chain-of-thought (ask for step-by-step reasoning) and ReAct (reason and act, with tool use and observation).
            </Text>
            <Text>
              Grounding ties answers to source data so they stay factual. The guide distinguishes first-party enterprise data, third-party data, and world data. Google Cloud offerings: prebuilt RAG with Agent Search, RAG APIs, and Grounding with Google Search. RAG retrieves relevant documents and feeds them to the model so output can cite or follow your sources.
            </Text>
            <Text>
              When to use what: start with prompt engineering. Use grounding or RAG when the model needs current or private facts. Use fine-tuning when the model itself must learn a lasting style or domain behavior. Use tools when the model must take an action or look up a live value. Use HITL when a person should review or approve important output.
            </Text>
            <Text>
              Sampling settings: token count and output length cap how long the answer can be. Temperature controls randomness (lower is more deterministic; higher is more varied or creative). Top-p, also called nucleus sampling, limits the model to the smallest set of likely next tokens whose probabilities add up to p. Safety settings filter disallowed content.
            </Text>
          </Section>

          <Section heading="4. Business strategies (~15%)">
            <Text>
              Pick a solution that matches the job: text, image, or code generation, or personalized user needs. Factors include business requirements and technical constraints. Plan how you will integrate gen AI into the organization, and define how you will measure impact against business goals.
            </Text>
            <Text>
              Secure AI means protecting AI systems from attack and misuse across the ML lifecycle. Google's Secure AI Framework (SAIF) helps organizations build and deploy AI securely, with attention to model risk, security, and privacy, and a secure-by-default aim. Learn more at SAIF.google. Exam-guide security tools: secure-by-design infrastructure, Identity and Access Management (IAM), Security Command Center, and workload monitoring tools.
            </Text>
            <Text>
              Responsible AI: be transparent. Protect privacy (know the risks; use anonymization or pseudonymization where needed). Watch data quality, bias, and fairness. Build in accountability and explainability so people can understand and own the system's behavior.
            </Text>
          </Section>
        </>
      )}

      {tab === "quiz" && !done && (
        <Section heading={`Question ${qi + 1} of ${QS.length}`}>
          <Text>{META[q.domain].short} ({META[q.domain].weight})</Text>
          <Text>{q.stem}</Text>
          {q.choices.map((c, i) => (
            <Text key={i}>
              {LETTERS[i]}. {c}
            </Text>
          ))}
          <Segmented
            options={LETTERS.map((L, i) => ({ value: String(i), label: L }))}
            value={choice === null ? "" : String(choice)}
            onChange={(v: string) => choose(Number(v))}
          />
          {choice !== null && (
            <Callout lead={choice === q.answer ? "Correct" : `Not quite. The answer is ${LETTERS[q.answer]}`}>
              {q.why}
            </Callout>
          )}
          <Button label="Back" onClick={goPrev} disabled={qi === 0} />
          <Button label={qi === QS.length - 1 ? "See scores" : "Next"} onClick={goNext} variant="primary" disabled={choice === null} />
          <Text>
            Answered {totalAnswered} of {QS.length}. Correct so far: {totalCorrect}.
          </Text>
        </Section>
      )}

      {tab === "quiz" && done && (
        <Section heading="Your results">
          <Text>
            {totalCorrect} of {QS.length} correct ({pct(totalCorrect, QS.length)}%). This quiz does not predict your exam score.
          </Text>
          <Table
            columns={["Domain", "Weight", "Score", "Percent"]}
            rows={DOMAINS.map((d) => {
              const s = scores[d];
              const p = pct(s.correct, s.total);
              const flag = p < 70 ? " Review this section" : "";
              return [META[d].label, META[d].weight, `${s.correct} of ${s.total}`, `${p}%${flag}`];
            })}
          />
          {weak.length > 0 ? (
            <Callout lead="Weak spots">
              {`Score under 70% in: ${weak.map((d) => META[d].short).join(", ")}. Open the Notes tab and restudy those domains, then retake the quiz.`}
            </Callout>
          ) : (
            <Callout lead="Solid across the domains">
              If every domain is at or above 70% here, next take Google's official sample questions. They are free and untimed, but Google says they should not be used to predict your exam result.
            </Callout>
          )}
          <Button label="Review questions" onClick={goPrev} />
          <Button label="Retake quiz" onClick={reset} variant="primary" />
          <Text>
            Official sample questions (Step 3): https://cloud.google.com/learn/certification/generative-ai-leader
          </Text>
        </Section>
      )}
    </Page>
  );
}


</cursor_untrusted_data_1337>
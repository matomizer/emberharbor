# NOTES

## [g1] Core concepts: AI, machine learning and generative AI (domain d1)
### Nested ideas
FLOW: Artificial intelligence > Machine learning > Deep learning > Generative AI
- **AI**: machines doing tasks that usually need human intelligence
- **Machine learning (ML)**: systems learn from data for specific tasks
- **Deep learning**: ML with many-layer neural networks
- **Generative AI**: ML that creates new content
- **NLP**: AI that works with human language
### Models
- **Foundation model**: large model trained on massive, diverse (often unlabeled) data, adaptable to many tasks
- **LLM**: a foundation model for language
- **Multimodal model**: takes or makes more than one type of data (text, images, video)
- **Diffusion model**: makes content, often images, by step-by-step refinement
### Prompting words
- **Prompt engineering**: crafting good inputs
- **Prompt tuning**: adapting a model with learned prompts
- **Fine-tuning**: further training on your examples
### What gen AI does for business
FLOW: Create > Summarize > Discover > Automate

## [g2] ML approaches, data and the ML lifecycle (domain d1)
### Three learning approaches
- **Supervised**: labeled data, predict outputs for new inputs (paid or overdue invoices)
- **Unsupervised**: unlabeled data, find natural groupings
- **Reinforcement**: learn from rewards and penalties
### Data
- **Structured**: organised, easy to search, often relational databases
- **Unstructured**: emails, PDFs, images, audio
- **Labeled**: has tags or answers attached. **Unlabeled**: raw, untagged
- **Quality data**: accurate, complete, consistent, relevant
- **Accessible data**: readily available, usable, right format. Cost also matters
### ML lifecycle
FLOW: Data ingestion and preparation > Model training > Model deployment > Model management
On Google Cloud these stages now sit on Agent Platform (formerly Vertex AI).

## [g3] The gen AI landscape and Google foundation models (domain d1)
### Five layers (bottom to top)
FLOW: Infrastructure > Models > Platforms > Agents > Applications
- **Infrastructure**: servers, GPUs, TPUs, plus software to train, store and run models
- **Models**: algorithms trained on vast data
- **Platforms**: APIs, data management, model deployment tools
- **Agents**: software that works toward a goal using inputs and tools
- **Applications**: the user-facing layer
### Google foundation models in the exam guide
- **Gemini**: multimodal understanding, conversation, content creation
- **Gemma**: customizable, good for local deployments and specialised apps
- **Imagen**: text-to-image diffusion model
- **Veo**: video from text descriptions or still images

## [g4] Choosing a foundation model for a business use case (domain d1)
### Factors from the exam guide
- **Modality**: input and output types fit the app (text, image, audio, video)
- **Context window**: more input helps coherence but raises compute cost
- **Security**
- **Availability and reliability**: uptime, redundancy, performance under load
- **Cost** and **performance** (accuracy, speed, efficiency) trade off
- **Fine-tuning and customization** options
NOTE: Match the model to the job. The biggest model is not always the right one.

## [g5] Why Google Cloud: strengths and infrastructure (domain d2)
### Strengths the guide names
- **AI-first**: gen AI integrated across Google products, with ongoing innovation
- **Enterprise-ready**: responsible, secure, private, reliable, scalable
- **Ecosystem**: gen AI woven into many Google products
- **Open approach**: flexibility and choice, including open and third-party models
- **AI-optimized infrastructure**: hypercomputer, custom TPUs, GPUs, data centers
- **Control over data**: security, privacy, governance
- **Democratizes AI**: low-code and no-code tools, pre-trained models, APIs
### Name changes to know
Google name-change documentation: **Vertex AI** is now **Gemini Enterprise Agent Platform** (also called Agent Platform). **Vertex AI Search** is now **Agent Search**. **Vertex AI Studio** is now **Agent Studio**. The exam guide uses the new names.

## [g6] Prebuilt AI for work (domain d2)
### Pick by who uses it and where
- **Gemini app**: Google gen AI chatbot for writing, summarizing, translating, creating images. **Gemini Advanced** adds extra features and enterprise-grade protections. **Gems** are custom assistants
- **Gemini Enterprise**: customised search and conversation agents over internal data, with multimodal search and custom agents
- **Gemini Notebook**: upload your files, get a research assistant grounded in your sources (older name NotebookLM)
- **Google Workspace with Gemini**: gen AI in Gmail, Docs, Slides, Sheets, Meet
- **Gemini for Google Cloud**: AI assistant for cloud work, such as writing and debugging code and analysing data in BigQuery
NOTE: Clue words: "inside Gmail or Docs" means Workspace with Gemini. "Upload my files and ask questions" means Gemini Notebook. "Company-wide agents over our data" means Gemini Enterprise.

## [g7] Customer experience: Agent Search and the Customer Engagement Suite (domain d2)
### External search
- **Agent Search** on Agent Platform: search and recommendation for your business, supports prebuilt RAG
- **Google Search**: grounding and search from the open web
### Customer Engagement Suite
- **Conversational Agents** (CX agents): chatbots for customers
- **Agent Assist**: supports live human agents
- **Conversational Insights**: insights from all customer communications
- **Contact Center as a Service (CCaaS)**: cloud-native contact center the others can build on
The study guide groups these under the name Gemini Enterprise for Customer Experience. The exam guide uses the Customer Engagement Suite names.

## [g8] Build with Agent Platform (domain d2)
### Agent Platform building blocks
- **Model Garden**: pick Google, third-party or open models
- **Model Builder**: train and use your own models. **AutoML** trains models with minimal technical effort
- **Agent Search**: search and prebuilt RAG
- **RAG APIs**: build your own RAG
- **Custom agents**: build agents on the platform
### Google AI Studio vs Agent Studio
- **Google AI Studio**: free, quick prototyping with Gemini
- **Agent Studio**: building and deploying production-ready AI applications at scale, low-code
FLOW: Try an idea in Google AI Studio > Build for production in Agent Studio > Deploy and manage on Agent Platform

## [g9] Agents, tools and prebuilt APIs (domain d2)
### Agents
- **Components**: reasoning loop (observe, interpret, reason, act), tools, model
- **Deterministic**: predefined paths. **Generative**: defined in natural language with LLMs. **Hybrid**: both
### Tooling
- **Extensions**: connect to external services via APIs
- **Functions**: define specific actions
- **Data stores**: access to information
- **Plugins**: add skills and integrations
### Prebuilt APIs (match the need)
- **Speech-to-Text**: audio to text
- **Text-to-Speech**: text to natural speech
- **Translation**: text, documents, sites, audio, video. **Document Translation** keeps layout
- **Document AI**: extract data from documents
- **Cloud Vision**: tag objects and text in images, moderation
- **Cloud Video Intelligence**: analyse video
- **Natural Language API**: sentiment, classification, entities
### Reaching the Gemini API
Through developer tools like Cloud Run and Cloud Run functions, or low-code tools like Apps Script and AppSheet. For edge devices, LiteRT helps deploy models and Gemini Nano is the compact on-device model.

## [g10] Foundation model limits and how to fix them (domain d3)
### Common limitations
- **Data dependency**: biased or incomplete data affects output
- **Knowledge cutoff**: no knowledge after training ended
- **Bias** and **fairness**
- **Hallucinations**: outputs that are not accurate or based on real information
- **Edge cases**: rare scenarios expose weaknesses
### Recommended responses
- **Grounding** and **RAG** for current or private facts
- **Prompt engineering** first
- **Fine-tuning** for lasting style or domain behavior
- **Human in the loop (HITL)** for sensitive uses such as healthcare and finance
### Keep watching after launch
- KPIs and performance tracking
- Drift monitoring
- Versioning, automatic model upgrades, security patches

## [g11] Prompting techniques (domain d3)
### Basic
- **Zero-shot**: no examples
- **One-shot**: one example
- **Few-shot**: several examples
- **Role**: assign a persona
- **Prompt chaining**: linked prompts or a conversation that carries context
### Advanced
- **Chain-of-thought (CoT)**: examples with intermediate reasoning steps
- **ReAct**: reason and act, using tools and observing results
- **Metaprompting**: prompts that make or improve prompts
FLOW: Zero-shot > One-shot > Few-shot
Workflow helpers: reuse prompts as templates, keep context in one chat, and use Gems.

## [g12] Grounding, RAG and sampling settings (domain d3)
### Grounding
Grounding connects output to verifiable sources. Three kinds of data: **first-party enterprise**, **third-party**, **world**.
- **Prebuilt RAG with Agent Search**
- **RAG APIs**
- **Grounding with Google Search**
### RAG flow
FLOW: Retrieval > Augmentation > Generation > Iteration (optional)
### Sampling settings
- **Token count**: chunks of text
- **Temperature**: lower is more predictable, higher is more varied
- **Top-p (nucleus)**: cumulative probability of likely tokens considered
- **Output length**: maximum answer length
- **Safety settings**: filter harmful content
NOTE: Need current or private facts? Ground it. Need a lasting style? Fine-tune. Need consistent output? Lower the temperature.

## [g13] Planning a successful gen AI solution (domain d4)
### Needs
- Secure AI, **scale**, **customization**, **user interaction**, **privacy**, **latency**, **connectivity**
### Resources
- **People** (AI expertise), **money** (budget), **time** (timelines)
### Strategy
- **Top-down** vision plus **bottom-up** ideas from employees
- **Strategic focus** on clear business value
- **Exploration**, **responsible AI**, **resourcing**
- **Impact**: measure against business goals
- **Continuous improvement** from feedback and data
FLOW: Clear vision > Prioritize use cases > Invest in capabilities > Manage change > Measure value

## [g14] Secure AI and responsible AI (domain d4)
### Secure AI
- Protect AI systems from attack and misuse across the ML lifecycle
- **SAIF** (Secure AI Framework): helps manage AI and ML model risk and secure by default
- **IAM**: who can access what
- **Security Command Center**: security posture visibility
- **Workload monitoring tools** and secure-by-design infrastructure
### Responsible AI
- Transparency
- Privacy: risks, **anonymization** and **pseudonymization**
- Data quality, bias and fairness
- **Accountability** and **explainability**
- Consider it through the **whole lifecycle**

# CHEAT SHEETS

[d1] Fundamentals of gen AI (~30%)
- AI > ML > deep learning. Gen AI = ML that **creates** content.
- Foundation model: trained on massive, mostly unlabeled data, adapts to many tasks. LLM = language.
- Supervised = labeled. Unsupervised = unlabeled groupings. Reinforcement = rewards.
- Structured (tables) vs unstructured (email, PDF, images, audio). Quality = accurate, complete, consistent, relevant.
- ML lifecycle: ingest and prepare, train, deploy, manage.
- Landscape: infrastructure, models, platforms, agents, applications.
- Gemini = multimodal. Gemma = open and customizable. Imagen = image. Veo = video.
- Choose a model: modality, context window, security, reliability, cost, performance, fine-tuning.
- Gen AI does: create, summarize, discover, automate.

[d2] Google Cloud's gen AI offerings (~35%)
- New names: Agent Platform (was Vertex AI), Agent Search (was Vertex AI Search), Agent Studio (was Vertex AI Studio).
- Work: Gemini app (Gems, Advanced), Gemini Enterprise, Gemini Notebook, Workspace with Gemini, Gemini for Google Cloud.
- Customer experience: Conversational Agents, Agent Assist, Conversational Insights, CCaaS.
- Agent Platform: Model Garden (pick models), Model Builder and AutoML (train), Agent Search, RAG APIs.
- Google AI Studio = free quick prototyping. Agent Studio = production at scale.
- Agents: reasoning loop, tools, model. Types: deterministic, generative, hybrid.
- Tools: extensions, functions, data stores, plugins.
- APIs: Speech-to-Text, Text-to-Speech, Translation, Document Translation, Document AI, Vision, Video Intelligence, Natural Language.
- Infrastructure: hypercomputer, TPUs, GPUs. Edge: LiteRT, Gemini Nano.

[d3] Techniques to improve output (~20%)
- Limits: data dependency, knowledge cutoff, bias, fairness, hallucinations, edge cases.
- Fixes: prompt engineering, grounding, RAG, fine-tuning, human in the loop.
- Prompts: zero-shot, one-shot, few-shot, role, prompt chaining. Advanced: chain-of-thought, ReAct, metaprompting.
- Grounding data: first-party, third-party, world. Offerings: prebuilt RAG with Agent Search, RAG APIs, Grounding with Google Search.
- RAG: retrieval, augmentation, generation.
- Settings: temperature (randomness), top-p, token count, output length, safety settings.
- Monitor: KPIs, drift, versioning, upgrades, patches.

[d4] Business strategies (~15%)
- Needs: scale, customization, user interaction, privacy, latency, connectivity.
- Resources: people, money, time.
- Strategy: top-down plus bottom-up, focus on value, measure impact, keep improving.
- Secure AI: SAIF, IAM, Security Command Center, workload monitoring, secure-by-design.
- Responsible AI: transparency, privacy (anonymization, pseudonymization), bias and fairness, accountability, explainability.
- Responsible AI applies across the whole lifecycle.

# FLASHCARDS
f1 [d1] Foundation model => Large model trained on massive, diverse data, adaptable to many tasks.
f2 [d1] LLM => A foundation model built to understand and generate human language.
f3 [d1] Multimodal model => Takes or produces more than one data type, such as text, images, video.
f4 [d1] Diffusion model => Makes content, often images, by iterative refinement.
f5 [d1] Supervised learning => Trains on labeled data to predict outputs for new inputs.
f6 [d1] Unsupervised learning => Finds groupings and patterns in unlabeled data.
f7 [d1] Reinforcement learning => Learns from rewards and penalties through interaction.
f8 [d1] Structured vs unstructured => Tables and databases vs emails, PDFs, images, audio.
f9 [d1] ML lifecycle => Ingest and prepare data, train, deploy, manage.
f10 [d1] Five landscape layers => Infrastructure, models, platforms, agents, applications.
f11 [d1] Gemini => Google multimodal model family.
f12 [d1] Gemma => Customizable models, good for local deployment.
f13 [d1] Imagen => Text-to-image diffusion model.
f14 [d1] Veo => Video from text descriptions or still images.
f15 [d1] Create, summarize, discover, automate => The four things gen AI does for business.
f16 [d2] Agent Platform => Gemini Enterprise Agent Platform, formerly Vertex AI.
f17 [d2] Agent Search => Search and recommendation, formerly Vertex AI Search. Supports prebuilt RAG.
f18 [d2] Agent Studio => Production-ready low-code AI building, formerly Vertex AI Studio.
f19 [d2] Google AI Studio => Free, quick prototyping with Gemini.
f20 [d2] Model Garden => Catalog of Google, third-party and open models.
f21 [d2] AutoML => Trains custom models with minimal technical effort.
f22 [d2] Gemini Enterprise => Company agents and search over internal data.
f23 [d2] Gemini Notebook => Research assistant grounded in files you upload.
f24 [d2] Workspace with Gemini => Gen AI inside Gmail, Docs, Slides, Sheets, Meet.
f25 [d2] Gemini for Google Cloud => AI assistant for cloud work: code, BigQuery, security.
f26 [d2] Agent Assist => Supports live human contact center agents.
f27 [d2] Conversational Insights => Insights from customer communications.
f28 [d2] Agent tools => Extensions, functions, data stores, plugins.
f29 [d2] Document AI => Extracts data from documents.
f30 [d2] Gemini Nano => Compact on-device model.
f31 [d3] Hallucination => Output that is not accurate or based on real information.
f32 [d3] Knowledge cutoff => Model lacks info after its training date.
f33 [d3] Grounding => Connects output to verifiable sources.
f34 [d3] RAG => Retrieval, augmentation, generation.
f35 [d3] Few-shot => Several examples in the prompt.
f36 [d3] Chain-of-thought => Examples with intermediate reasoning steps.
f37 [d3] ReAct => Reason and act with tools.
f38 [d3] Temperature => Lower is predictable, higher is varied.
f39 [d3] Top-p => Cumulative probability of likely tokens considered.
f40 [d3] HITL => Human in the loop: people review sensitive output.
f41 [d4] SAIF => Secure AI Framework: manage AI model risk and security.
f42 [d4] IAM => Controls who can access which resources.
f43 [d4] Security Command Center => Security posture visibility.
f44 [d4] Anonymization vs pseudonymization => Remove identity vs replace it with a placeholder.
f45 [d4] Top-down and bottom-up => Leadership vision plus employee-found uses.
f46 [d4] Needs checklist => Scale, customization, user interaction, privacy, latency, connectivity.

# QUESTIONS (correct option marked with *)

g001 [d1, medium] A retailer wants one model that can read product photos, customer emails, and short clips together. Which kind of foundation model fits best?
  A*) A multimodal foundation model
  B ) A diffusion model that only generates images
  C ) An unsupervised clustering model
  D ) A speech-to-text API on its own
  WHY: Multimodal foundation models accept more than one type of input, such as text, images, and video. A diffusion model is mainly a generation method, often for images. Clustering and a single speech API do not cover all of those inputs in one foundation model.

g002 [d2, medium] Staff already work in Gmail and Docs and want AI help drafting mail and summarizing documents, with no custom model to build. Which offering fits?
  A ) Agent Platform AutoML
  B*) Gemini for Google Workspace
  C ) Cloud Armor
  D ) Veo
  WHY: Gemini for Google Workspace, also called Google Workspace with Gemini, is the assistant built into Gmail, Docs, Slides, Sheets, and other Workspace apps. AutoML is for training or customizing models. Cloud Armor is a security product. Veo generates video.

g003 [d1, medium] Finance has past invoices labeled paid or overdue and wants a model to label new invoices the same way. Which machine learning approach is this?
  A ) Unsupervised learning
  B ) Reinforcement learning
  C*) Supervised learning
  D ) Prompt chaining
  WHY: Supervised learning trains on labeled examples, here paid or overdue. Unsupervised learning finds patterns in unlabeled data. Reinforcement learning learns from rewards and penalties. Prompt chaining is a prompting technique, not a training approach.

g004 [d2, medium] Developers need one place to discover, test, customize, and deploy Google, third-party, and open models. What should they use?
  A ) Security Command Center
  B ) Gemini for Google Workspace
  C*) Model Garden on Agent Platform
  D ) Cloud Storage by itself
  WHY: Model Garden on Gemini Enterprise Agent Platform is the model library for discovering, testing, customizing, and deploying models. Security Command Center is for security posture. Workspace with Gemini helps with everyday docs and mail. Cloud Storage holds files; it is not the model catalog.

g005 [d3, medium] A model answers a question about a policy that changed last week, but its training data stopped last year. What limitation is this?
  A ) A temperature setting that is too low
  B*) A knowledge cutoff
  C ) A context window that is too large
  D ) An IAM misconfiguration
  WHY: A knowledge cutoff means the model does not know facts after its training data ended. Grounding or RAG with current enterprise or world data is a recommended fix. Temperature, context window size, and IAM do not explain stale training knowledge.

g006 [d1, medium] Which statement best describes a foundation model?
  A*) A large pre-trained model that can be adapted to many downstream tasks
  B ) A small model you always train from scratch for a single report
  C ) A database index that stores product SKUs
  D ) An API gateway that routes web traffic
  WHY: Foundation models are large models pre-trained on broad data, then adapted with prompts, grounding, or fine-tuning. They are not a one-off report model, a database index, or a networking gateway.

g007 [d2, medium] Older study notes say Vertex AI. What current name does the exam guide use for that platform?
  A ) Google AI Studio only
  B ) BigQuery ML only
  C*) Gemini Enterprise Agent Platform, also called Agent Platform
  D ) Cloud Armor
  WHY: Google Cloud name-change documentation renames Vertex AI Platform to Gemini Enterprise Agent Platform, also called Agent Platform. Google AI Studio is the browser tool for fast prototyping. BigQuery ML and Cloud Armor are different products.

g008 [d4, medium] What is Google's Secure AI Framework, or SAIF?
  A ) A video generation model
  B ) A Workspace add-on for Gmail drafts
  C ) A prompting style like few-shot
  D*) Google's framework to help organizations build and deploy AI systems securely, with a focus on model risk, security, and privacy
  WHY: SAIF is Google's framework for securing AI systems. Official Google Cloud material describes it as addressing AI and ML model risk management, security, and privacy, and aiming for secure-by-default implementation. It is not a model, a Workspace add-on, or a prompt style.

g009 [d1, medium] Marketing wants still images created from text descriptions. Which Google foundation model does the exam guide name for image generation?
  A ) Veo
  B*) Imagen
  C ) Gemma
  D ) Speech-to-Text API
  WHY: The exam guide lists Imagen among Google's foundation models, and its strength is image generation. Veo is for video. Gemma is the open-model family. Speech-to-Text transcribes audio.

g010 [d2, medium] A contact center wants help for live agents during a call, such as next-best responses. Which Customer Engagement Suite product is built for that?
  A*) Agent Assist
  B ) Model Garden
  C ) Imagen
  D ) Cloud Storage
  WHY: The exam guide lists Agent Assist in Google's Customer Engagement Suite, which supports live agents. Model Garden is the model catalog. Imagen generates images. Cloud Storage stores objects.

g011 [d3, medium] The model invents a plausible but false source. What is this, and what does Google recommend first?
  A ) A TPU outage; buy more GPUs
  B*) A hallucination; ground the model, for example with RAG
  C ) A context-window overflow; only shorten the brand name
  D ) A Workspace outage; switch to Veo
  WHY: Hallucinations are confident but false outputs. Google-recommended practices include grounding, retrieval-augmented generation (RAG), better prompts, fine-tuning, and human in the loop. More GPUs or switching to a video model does not fix ungrounded answers.

g012 [d1, medium] A media team wants short promotional videos from a script. Which Google foundation model fits?
  A ) Imagen
  B ) Gemma
  C*) Veo
  D ) Document AI
  WHY: Veo is Google's video generation model, listed in the exam guide. Imagen is for images. Gemma is the open-model family. Document AI extracts data from documents.

g013 [d2, medium] You want employees to ask questions whose answers stay tied to your company's own documents. Which offering fits best?
  A ) Raising the model's temperature
  B*) Prebuilt RAG with Agent Search
  C ) Veo
  D ) IAM by itself
  WHY: The exam guide names prebuilt RAG with Agent Search as a Google Cloud grounding and RAG offering over enterprise data. Higher temperature makes output more random, not more factual. Veo generates video. IAM controls access; it does not retrieve documents into the answer.

g014 [d4, medium] Which Google Cloud security product does the exam guide name for security posture and threat visibility?
  A ) Imagen
  B ) Veo
  C*) Security Command Center
  D ) Gemini Advanced Gems
  WHY: The exam guide lists Identity and Access Management (IAM), Security Command Center, secure-by-design infrastructure, and workload monitoring tools. Imagen, Veo, and Gems are not security posture products.

g015 [d1, medium] Your security team wants an open model they can customize and run with more flexibility than a closed API. Which Google family is that?
  A*) Gemma
  B ) Imagen
  C ) Veo
  D ) Customer Engagement Suite
  WHY: Official docs describe Gemma as a family of lightweight open models, based on Gemini research, that you can run and customize. Imagen and Veo are generation models for images and video. The Customer Engagement Suite is a set of customer-experience products.

g016 [d2, medium] A product manager wants to try prompts in the browser quickly, without standing up enterprise agent workflows. Which tool is the better first stop?
  A ) Security Command Center
  B ) Cloud Armor
  C*) Google AI Studio
  D ) Contact Center as a Service
  WHY: Official Google Cloud guidance describes Google AI Studio as a web tool for prototyping and running prompts in the browser, the fast path for developers and learners. Agent Studio on Agent Platform is the enterprise workspace for designing and managing agents. The other options are security or contact-center products.

g017 [d3, medium] You want the model to show its step-by-step reasoning on a multi-step pricing problem. Which prompting technique should you use?
  A*) Chain-of-thought prompting
  B ) Zero-shot with no request to reason
  C ) Lowering output length only
  D ) Switching the task to Imagen
  WHY: Chain-of-thought prompting asks the model to reason step by step, which helps on multi-step problems. Zero-shot with no reasoning request, shorter output, or an image model will not reliably produce that reasoning.

g018 [d1, medium] Support tickets are free-text emails. What type of data is that?
  A ) Structured data
  B*) Unstructured data
  C ) Labeled data, by definition
  D ) Tabular data only
  WHY: Free-text emails are unstructured. Structured data lives in defined fields, such as rows and columns. Unstructured text is not labeled unless someone adds labels.

g019 [d2, medium] Your team will design, prototype, and manage enterprise agent reasoning loops on Google Cloud's platform. Which tool is built for that?
  A*) Agent Studio
  B ) Google Search only
  C ) Imagen
  D ) Cloud Translation API only
  WHY: Official docs describe Agent Studio on Gemini Enterprise Agent Platform as a low-code canvas for designing, prototyping, and managing agent reasoning loops and workflows. It was formerly Vertex AI Studio. Google Search, Imagen, and Translation API do not replace that agent-design workspace.

g020 [d3, medium] An agent should think, call a tool, observe the result, then continue. Which technique is that?
  A ) Diffusion
  B ) Unsupervised clustering
  C*) ReAct prompting
  D ) Raising safety settings only
  WHY: ReAct (reason and act) interleaves reasoning with tool use and observations. Diffusion is a generation method. Clustering is unsupervised ML. Safety settings filter content; they do not add a tool-use loop.

g021 [d1, medium] A spreadsheet of order IDs, dates, and totals is an example of what?
  A ) Unstructured data
  B ) A foundation model
  C*) Structured data
  D ) Multimodal model output
  WHY: Rows and columns with defined fields are structured data. Unstructured data includes free text, images, and audio. The spreadsheet is data, not a model.

g022 [d2, medium] Which description best matches Gemini Enterprise?
  A ) A video generation model
  B ) A TPU chip
  C ) A DDoS protection product
  D*) The workplace front door for AI, with agents, enterprise search, and connections to company data
  WHY: Official Google Cloud material describes Gemini Enterprise as the front door for AI in the workplace, bringing models, agents, and enterprise data together in a chat experience for employees. It is not a model, a chip, or a DDoS product.

g023 [d4, medium] A hospital chatbot might reveal a patient's name in an answer. Which responsible AI concern is this primarily?
  A*) Privacy
  B ) Temperature
  C ) Context window size
  D ) TPU quota
  WHY: Exposing personal or sensitive information is a privacy issue. The exam guide also points to anonymization and pseudonymization as privacy techniques. Temperature, context window, and quota are technical settings, not the core ethical issue here.

g024 [d1, medium] Training data is missing many regions and uses inconsistent product names. Which data-quality issue should you flag first?
  A*) Completeness and consistency problems that will hurt model quality
  B ) No issue, because models automatically repair poor data
  C ) Only the cost of storage matters
  D ) Only the file format matters
  WHY: The exam guide highlights data quality characteristics such as completeness, consistency, relevance, availability, cost, and format. Incomplete and inconsistent data will affect results. Models do not automatically fix bad data, and cost or format are not the only concerns here.

g025 [d2, medium] An agent must take an action in an external system, not just generate text. How do agents do that?
  A ) By raising temperature
  B ) By shortening the context window
  C ) By turning off safety settings
  D*) By using tools such as extensions, functions, data stores, and plugins
  WHY: The exam guide says agents use tools to interact with the external environment, and it names extensions, functions, data stores, and plugins. Sampling or safety settings do not give the agent a way to call an external system.

g026 [d3, medium] You show the model three example tickets and their priority labels, then a new ticket. Which prompting technique is this?
  A ) Zero-shot prompting
  B*) Few-shot prompting
  C ) Training a new foundation model from scratch
  D ) Reinforcement learning on a robot
  WHY: Few-shot prompting includes several examples in the prompt. Zero-shot gives no examples. One-shot would give a single example. This is not model pre-training or robotics reinforcement learning.

g027 [d1, medium] Legal staff paste 80-page contracts into the prompt. When you choose a foundation model, which factor matters most in this case?
  A ) Whether the model is a diffusion model
  B*) The model's context window
  C ) How many TPUs a different region has
  D ) Whether the contracts are stored as structured tables
  WHY: The exam guide lists context window among the factors for choosing a foundation model. A long contract needs a window large enough to hold the input. Diffusion, TPU counts in another region, and table format are not the main issue in this scenario.

g028 [d2, medium] You need to transcribe customer call recordings so an agent can analyze them. Which prebuilt API fits?
  A*) Speech-to-Text API
  B ) Imagen
  C ) Veo
  D ) Cloud Armor
  WHY: The exam guide lists Speech-to-Text among the prebuilt AI APIs agents can use as tools. Imagen and Veo generate images and video. Cloud Armor helps protect applications from attacks.

g029 [d3, medium] You want more varied, creative marketing slogans from a text model. Which sampling change is most appropriate?
  A*) Increase temperature
  B ) Set temperature as close to zero as possible
  C ) Turn off grounding
  D ) Disable safety settings
  WHY: In Google model settings, higher temperature increases randomness and can produce more diverse or creative text. Lower temperature is more deterministic. Turning off grounding or safety settings does not make the writing more creative, and disabling safety is not the right move.

g030 [d1, medium] The exam guide's five layers of the gen AI landscape are which of these?
  A ) Prompts, tokens, temperature, top-p, and safety settings
  B ) IAM, VPC, Cloud Armor, Security Command Center, and SAIF
  C*) Infrastructure, models, platforms, agents, and applications
  D ) Text, image, video, audio, and code
  WHY: Section 1.3 of the exam guide names five layers: infrastructure, models, platforms, agents, and applications. The other lists mix settings, security tools, or modalities, not those layers.

g031 [d2, medium] Employees should use a chat app with custom Gems and advanced Gemini features. Which offering is that?
  A*) The Gemini app and Gemini Advanced, including Gems
  B ) Cloud Run only
  C ) Feature Store only
  D ) Document Translation API only
  WHY: Exam guide section 2.2 covers the Gemini app and Gemini Advanced, including Gems. Cloud Run runs containers, Feature Store manages ML features, and Document Translation translates documents.

g032 [d4, medium] Two groups of loan applicants with similar profiles get very different model outcomes. What should leadership examine?
  A ) Only the brand colors in the app
  B*) Bias, fairness, and data quality
  C ) Only maximum output length
  D ) Only whether Veo was used
  WHY: The exam guide's responsible AI topics include data quality, bias, and fairness, plus accountability and explainability. UI colors, output length, or a video model do not explain uneven outcomes for similar applicants.

g033 [d1, medium] A team has trained a model and now wants the app to call it through an endpoint. Which machine learning lifecycle stage is this?
  A ) Data ingestion
  B ) Data preparation
  C*) Model deployment
  D ) Prompt chaining
  WHY: The exam guide's lifecycle stages are data ingestion, data preparation, model training, model deployment, and model management. Putting a trained model behind an endpoint is deployment. Prompt chaining is a prompting technique.

g034 [d2, medium] The exam guide calls out which custom hardware as part of Google Cloud's AI-optimized infrastructure?
  A ) Only laptops under people's desks
  B*) Google's custom-designed TPUs, along with GPUs, as part of the hypercomputer and data centers
  C ) Only mechanical hard drives
  D ) Only third-party CPUs, with no Google accelerators
  WHY: Section 2.1 lists essential infrastructure components such as the hypercomputer, Google's custom-designed TPUs, GPUs, data centers, and cloud computing.

g035 [d3, medium] Answers must stay tied to your company's first-party policy documents, not the open web. What should you do?
  A*) Ground the model with first-party enterprise data, for example prebuilt RAG with Agent Search
  B ) Ground only with Google Search
  C ) Raise temperature
  D ) Use Veo
  WHY: The exam guide distinguishes grounding with first-party enterprise data, third-party data, and world data. Internal policies call for first-party enterprise grounding, such as prebuilt RAG with Agent Search. Google Search grounds with world data. Higher temperature and Veo do not add your policy docs.

g036 [d2, medium] Google Cloud says it democratizes AI development. What does that mean in the exam guide?
  A ) Every team must train a model from scratch
  B ) Security controls are removed
  C*) Low-code and no-code tools, pre-trained models, and APIs help more people build with AI
  D ) Only overnight batch jobs are allowed
  WHY: Section 2.1 says the platform democratizes AI development with low-code and no-code tools, pre-trained models, and APIs. It does not mean dropping security or forcing every team to train from scratch.

g037 [d3, medium] Prompting and grounding are not enough. You need the model itself to keep your company's tone and special product terms. When is fine-tuning the better next step?
  A ) When you only need today's inventory number from a database
  B ) When you just want one better paragraph and have not tried a clearer prompt
  C ) When the only gap is last week's internal policy text the model has never seen
  D*) When you need the model to learn a lasting style or domain behavior that prompting and grounding do not deliver
  WHY: Fine-tuning adapts the model itself. For a live fact in a database, use grounding, RAG, or tools. For one better paragraph, try prompt engineering first. For new internal documents the model has not seen, ground or use RAG first. Fine-tuning is for lasting behavior or domain style.

g038 [d2, medium] A retailer wants customers to search a help site and get conversational, grounded answers. Which external search offering does the exam guide name?
  A ) IAM
  B ) Veo
  C*) Agent Search on Gemini Enterprise Agent Platform, and Google Search
  D ) Cloud Functions only
  WHY: Section 2.3 names Agent Search on Gemini Enterprise Agent Platform, and Google Search, as external search offerings. IAM, Veo, and Cloud Functions are not that search product.

g039 [d4, medium] Leadership asks how you will know the gen AI project is working. What should you do?
  A*) Define metrics and methods to measure impact against business goals
  B ) Wait until year two to measure anything
  C ) Count prompts only
  D ) Track TPU temperature only
  WHY: Section 4.1 includes identifying techniques to measure the impact of gen AI initiatives. Waiting, counting prompts, or watching hardware temperature is not a business impact plan.

g040 [d4, medium] Which practice belongs in a responsible AI approach as described in the exam guide?
  A ) Hiding how the system makes decisions so rivals cannot copy it, with no path for accountability
  B*) Building in transparency, accountability, and explainability, and checking privacy, bias, and fairness
  C ) Using only unlabeled public data, with no privacy review
  D ) Skipping human review because the model sounds confident
  WHY: Section 4.3 covers responsible AI and transparency, privacy, data quality, bias and fairness, and accountability and explainability. Opacity with no accountability, no privacy review, or skipping human oversight works against those principles.

g041 [d1, easy] Which choice best describes deep learning?
  A ) A way to store structured data in tables
  B*) A subset of machine learning that uses neural networks with many layers to find complex patterns
  C ) A rule list that a person writes by hand
  D ) A tool for translating web pages
  WHY: Deep learning is a subset of machine learning built on multi-layer neural networks. AI is the broad field, machine learning sits inside it, and deep learning sits inside machine learning.

g042 [d1, easy] What is the relationship between AI, machine learning, and generative AI?
  A ) AI and generative AI mean exactly the same thing
  B ) Generative AI is the broad field and AI is a small part of it
  C ) Machine learning is a type of database
  D*) Machine learning is a subfield of AI, and generative AI is an application of machine learning that creates new content
  WHY: AI is the broad goal of machines doing tasks that need human intelligence. Machine learning learns from data. Generative AI is an application of machine learning focused on creating new content.

g043 [d1, easy] Which task is natural language processing (NLP) mainly about?
  A ) Managing GPU clusters
  B*) Working with human language, such as understanding or generating text
  C ) Encrypting network traffic
  D ) Storing images in object storage
  WHY: NLP is AI that works with human language. Large language models are a modern example.

g044 [d1, easy] Which description fits a large language model (LLM)?
  A ) A database that stores customer records
  B*) A type of foundation model designed to understand and generate human language
  C ) A firewall for cloud networks
  D ) A chip designed for video encoding
  WHY: An LLM is a foundation model focused on language. It is still a foundation model, just specialised.

g045 [d1, medium] Foundation models are described in Google study material as trained on what kind of data, and what does that allow?
  A ) Small hand-labeled datasets, so they only work for one task
  B ) Only structured spreadsheet data, so they only work on numbers
  C*) Massive amounts of often unlabeled data, giving them broad understanding that can be adapted to many tasks
  D ) No data at all, because they are written by rules
  WHY: Foundation models learn from very large, diverse datasets, which makes them flexible. They are then adapted with prompting, grounding, or extra training.

g046 [d1, easy] A company has thousands of customer photos that nobody has tagged. What kind of data is this?
  A ) Structured data with fixed fields
  B ) Labeled data
  C ) Encrypted data
  D*) Unlabeled data
  WHY: Unlabeled data has no tags or answers attached. Labeled data has tags such as a name, type, or number.

g047 [d1, medium] A team wants to find natural groupings among customers without any predefined categories. Which approach fits?
  A ) Supervised learning
  B ) Reinforcement learning
  C*) Unsupervised learning
  D ) Prompt chaining
  WHY: Unsupervised learning uses unlabeled data to find groupings and patterns. Supervised learning needs labels. Reinforcement learning learns from rewards and penalties.

g048 [d1, medium] A system learns to play a strategy game by getting points for good moves and losing points for bad ones. Which approach is this?
  A*) Reinforcement learning
  B ) Supervised learning
  C ) Unsupervised learning
  D ) Zero-shot prompting
  WHY: Reinforcement learning learns through interaction and feedback to maximise rewards and minimise penalties.

g049 [d1, medium] Which is the best example of structured data?
  A ) A folder of voice memos
  B ) A set of scanned handwritten notes
  C*) Rows in a relational database table of orders
  D ) A collection of video clips
  WHY: Structured data is organised and easy to search, often in relational databases. Audio, scans, and video are unstructured.

g050 [d1, medium] A team lists these data qualities: accurate, complete, consistent, and relevant. What do they describe?
  A ) Network latency
  B ) Model temperature
  C*) Data quality
  D ) Prompt length
  WHY: Quality data is accurate, complete, consistent, and relevant. Poor quality data limits what any model can do.

g051 [d1, medium] What does accessible data mean for model training?
  A ) The data is public on the internet
  B ) The data has been deleted after use
  C ) The data is stored only on paper
  D*) The data is readily available, usable, and in the proper format
  WHY: Accessible data can actually be reached and used by the team. Format, availability, and cost all affect that.

g052 [d1, medium] Which is the correct order of the ML lifecycle stages as described in the exam guide?
  A*) Data ingestion and preparation, model training, model deployment, model management
  B ) Model management, model training, data ingestion, model deployment
  C ) Model training, model management, data preparation, model deployment
  D ) Model deployment, data ingestion, model training, model management
  WHY: Data is collected and prepared first, then a model is trained, deployed so it can be used, and then managed and maintained over time.

g053 [d1, medium] In the five-layer gen AI landscape, which layer provides APIs, data management, and model deployment tools that bridge models and agents?
  A ) Infrastructure
  B*) Platform
  C ) Model
  D ) Application
  WHY: The platform layer offers APIs and tooling and simplifies infrastructure management. Infrastructure is hardware such as servers, GPUs, and TPUs.

g054 [d1, easy] In the five-layer gen AI landscape, which layer is the user-facing part?
  A*) Applications
  B ) Infrastructure
  C ) Platforms
  D ) Models
  WHY: Gen-AI-powered applications let users interact with AI. The other layers sit beneath them.

g055 [d1, medium] In the gen AI landscape, which layer includes servers, GPUs, and TPUs?
  A ) Platforms
  B ) Agents
  C ) Applications
  D*) Infrastructure
  WHY: Infrastructure provides core computing resources, both hardware and the software to train, store, and run models.

g056 [d1, medium] Which Google model family is described as supporting multimodal understanding, conversational AI, and content creation?
  A ) Veo
  B ) Gemma
  C*) Gemini
  D ) Imagen
  WHY: Gemini is the multimodal family. Gemma is the open, customizable family. Imagen makes images and Veo makes video.

g057 [d1, medium] Which Google model is a text-to-image diffusion model?
  A ) Veo
  B*) Imagen
  C ) Gemma
  D ) Gemini Nano
  WHY: Imagen generates high-quality images from text descriptions. Veo generates video.

g058 [d1, medium] A studio wants to turn a still image or a text description into a short video. Which Google model fits?
  A ) Document AI
  B ) Gemma
  C ) Imagen
  D*) Veo
  WHY: Veo generates video from text descriptions or still images.

g059 [d1, hard] A company wants a model it can deploy locally and customise for a specialised application. Which Google family fits best?
  A*) Gemma
  B ) Agent Assist
  C ) Veo
  D ) Imagen
  WHY: Gemma offers developers customizable solutions for local deployments and specialised AI applications.

g060 [d1, medium] When choosing a foundation model, which factor is about matching the input and output types such as text, images, audio, or video?
  A ) Temperature
  B*) Modality
  C ) Versioning
  D ) Latency
  WHY: Modality is the type of data a model takes in and produces. Pick a model whose modality fits the application.

g061 [d1, hard] A team wants to use very long documents in prompts. What trade-off comes with a larger context window?
  A*) It can help coherent, relevant answers but can increase computing cost
  B ) It always lowers cost
  C ) It removes the need for good prompts
  D ) It makes the model open source
  WHY: A bigger context window lets the model use more input, but the study guide notes you balance that against higher computational cost.

g062 [d1, easy] A manager says generative AI can create, summarize, discover, and automate. Which example is discovery?
  A ) Writing a new marketing image
  B*) Finding the right information at the right time
  C ) Condensing a long report into a short summary
  D ) Running a manual approval step automatically
  WHY: The four gen AI capabilities are create (new content), summarize (condense), discover (find information), and automate (manual tasks).

g063 [d1, medium] What is the difference between prompt engineering and fine-tuning?
  A ) They are the same thing
  B ) Prompt engineering only works for images
  C*) Prompt engineering shapes the input instructions, while fine-tuning further trains the model on your examples
  D ) Prompt engineering retrains the whole model, while fine-tuning only changes the prompt
  WHY: Prompt engineering is crafting effective inputs. Fine-tuning changes the model itself with extra training data.

g064 [d2, easy] What does it mean that Google describes itself as AI-first, in terms of the exam guide?
  A ) Google sells only AI hardware
  B ) Customers must write all AI code themselves
  C ) AI is offered only in one product
  D*) Gen AI tools are integrated across Google products and services, with a commitment to ongoing innovation
  WHY: The guide ties AI-first to gen AI integrated across the ecosystem and future innovation.

g065 [d2, medium] Which phrase from the exam guide describes Google Cloud AI platform being responsible, secure, private, reliable, and scalable?
  A ) Open source only
  B*) Enterprise-ready
  C ) Consumer grade
  D ) Experimental
  WHY: Enterprise-ready AI means it is built for business use with those characteristics.

g066 [d2, medium] Which hardware does the exam guide name as part of Google Cloud AI-optimized infrastructure?
  A ) Only desktop CPUs
  B ) Only tape storage
  C ) Only printers
  D*) Custom-designed TPUs, GPUs, and the hypercomputer
  WHY: AI-optimized infrastructure includes the hypercomputer, Google custom TPUs, GPUs, and data centers.

g067 [d2, medium] What does the exam guide mean by the benefits of Google Cloud open approach?
  A*) Flexibility and choice in AI solutions, including open and third-party models
  B ) Customers cannot control their data
  C ) Only Google models can be used
  D ) All code must be made public
  WHY: An open approach gives customers choice, for example Model Garden offers Google, third-party, and open models.

g068 [d2, medium] Which is a way Google Cloud democratizes AI development?
  A*) Low-code and no-code tools, pre-trained models, and APIs
  B ) Removing all pre-trained models
  C ) Restricting use to hardware engineers
  D ) Requiring a PhD to use any product
  WHY: Democratizing means more people can build with AI through low-code or no-code tools, pre-trained models, and APIs.

g069 [d2, medium] Which statement describes the Gemini app?
  A ) A tool that only manages cloud billing
  B ) A database for customer records
  C ) A video conferencing service
  D*) Google generative AI chatbot that helps with tasks such as writing, summarizing, translating, and creating images
  WHY: The Gemini app is the chatbot for personal productivity. Gemini Advanced adds extra features and enterprise-grade protections for companies.

g070 [d2, medium] What is Gemini Notebook described as in the official study guide?
  A ) A tool for training custom chips
  B*) A research assistant that lets you upload files, then summarizes and answers questions while staying grounded in your sources
  C ) A video generation model
  D ) A database engine
  WHY: Gemini Notebook grounds its answers in the documents you upload. Older materials may call it NotebookLM.

g071 [d2, medium] Which offering integrates gen AI into Gmail, Docs, Slides, and Meet, such as composing emails or summarizing notes?
  A ) Security Command Center
  B ) Cloud Run
  C*) Google Workspace with Gemini
  D ) Model Garden
  WHY: Google Workspace with Gemini brings gen AI into familiar Workspace apps. The exam guide also calls it Gemini for Google Workspace.

g072 [d2, medium] A cloud engineer wants an AI assistant to help write and debug code and analyze data in BigQuery. Which offering is built for that?
  A ) Veo
  B ) Google Workspace with Gemini
  C*) Gemini for Google Cloud
  D ) Gemini Notebook
  WHY: Gemini for Google Cloud is the AI assistant for Google Cloud work such as code, cloud apps, BigQuery analysis, and security posture.

g073 [d2, medium] Which offering is meant to integrate customised search and conversation agents that understand data from internal sources, for use in internal sites or dashboards?
  A ) Imagen
  B ) Cloud Vision API
  C*) Gemini Enterprise
  D ) Google AI Studio
  WHY: Gemini Enterprise connects agents to company data for workplace use, with features such as multimodal search and custom agents.

g074 [d2, medium] Which product provides search and recommendation solutions for a business on Google Cloud?
  A*) Agent Search
  B ) Text-to-Speech API
  C ) Veo
  D ) Cloud Armor
  WHY: Agent Search (formerly Vertex AI Search) provides search and recommendation solutions. It also supports prebuilt RAG.

g075 [d2, medium] A company wants chatbots that talk with customers across its contact center. Which Customer Engagement Suite element fits?
  A ) Model Builder
  B*) Conversational Agents
  C ) Security Command Center
  D ) Natural Language API
  WHY: The exam guide lists Conversational Agents, Agent Assist, Conversational Insights, and Contact Center as a Service as part of the Customer Engagement Suite.

g076 [d2, medium] Which Customer Engagement Suite product helps managers gain insights from all communications with customers?
  A ) Agent Assist
  B*) Conversational Insights
  C ) Cloud Storage
  D ) Veo
  WHY: Conversational Insights analyzes customer communications. Agent Assist supports live human agents.

g077 [d2, medium] What is Contact Center as a Service (CCaaS) in the Google Cloud context?
  A ) A method for compressing model weights
  B*) An enterprise-grade, cloud-native contact center solution that customer experience tools can be built on
  C ) A type of prompt
  D ) A tool for training image models
  WHY: CCaaS is a cloud-native contact center. Customer experience gen AI tools can be built on top of it.

g078 [d2, medium] In Agent Platform, which part lets you pick from existing Google, third-party, or open-source models?
  A*) Model Garden
  B ) Feature Store only
  C ) Agent Assist
  D ) Model Builder
  WHY: Model Garden is the catalog. Model Builder is for training and using your own models.

g079 [d2, hard] A team with little ML experience wants to create and train a custom model with minimal technical effort. Which Agent Platform option fits?
  A ) Cloud Armor
  B ) Google Search
  C ) Gemini Nano
  D*) Agent Platform AutoML
  WHY: AutoML helps create and train models with minimal technical knowledge. Fully custom training uses an ML framework through Model Builder.

g080 [d2, medium] What are the two Google Cloud RAG offerings named in the exam guide?
  A*) Prebuilt RAG with Agent Search, and RAG APIs
  B ) Speech-to-Text and Text-to-Speech
  C ) Veo and Imagen
  D ) Cloud Armor and IAM
  WHY: The guide names prebuilt RAG with Agent Search and RAG APIs as the RAG offerings.

g081 [d2, medium] In agent tooling, which item connects an agent to external services through APIs?
  A ) Model weights
  B ) Data stores
  C ) Temperature settings
  D*) Extensions
  WHY: Extensions connect to external services via APIs. Functions define actions. Data stores provide access to information. Plugins add skills and integrations.

g082 [d2, medium] In agent tooling, what do data stores provide?
  A ) A hardware accelerator
  B*) Access to information the agent can use
  C ) A way to render video
  D ) A security audit
  WHY: Data stores give agents access to information. They are one of the tool types, along with extensions, functions, and plugins.

g083 [d2, medium] Which pre-built API converts spoken audio into text?
  A ) Cloud Vision API
  B ) Text-to-Speech API
  C*) Speech-to-Text API
  D ) Translation API
  WHY: Speech-to-Text transcribes audio and video content. Text-to-Speech does the reverse.

g084 [d2, medium] Which pre-built API extracts data from varied document formats and automates document processing?
  A*) Document AI API
  B ) Cloud Video Intelligence API
  C ) Text-to-Speech API
  D ) Natural Language API
  WHY: Document AI extracts data from documents and can also summarize them.

g085 [d2, medium] A business wants to tag images by detected objects and text and support content moderation. Which API fits?
  A ) Speech-to-Text API
  B ) Natural Language API
  C ) Translation API
  D*) Cloud Vision API
  WHY: Cloud Vision analyzes image content, tags objects and text, and supports use cases such as content moderation and visual search.

g086 [d2, hard] Which API helps understand the sentiment of text, classify content, and extract entities?
  A ) Cloud Video Intelligence API
  B ) Text-to-Speech API
  C ) Document Translation API
  D*) Natural Language API
  WHY: The Natural Language API derives insights from unstructured text, including sentiment, classification, and entity extraction.

g087 [d2, hard] A company wants to translate formatted documents while keeping the original layout. Which API fits?
  A ) Text-to-Speech API
  B ) Natural Language API
  C*) Document Translation API
  D ) Cloud Vision API
  WHY: Document Translation keeps formatting. The general Translation API handles text, documents, websites, audio, and video.

g088 [d2, medium] Which statement correctly contrasts Google AI Studio and Agent Studio?
  A*) Google AI Studio is free and for quick prototyping, while Agent Studio is for building and deploying production-ready AI applications at scale
  B ) Google AI Studio only works on mobile
  C ) Agent Studio is free and only for toys, while Google AI Studio is for production
  D ) They are the same product
  WHY: The study guide says Google AI Studio is available free of charge for quick prototyping, while Agent Studio is for production-ready applications at scale.

g089 [d2, hard] Which type of agent is built with predefined paths and actions?
  A ) Reinforcement
  B ) Hybrid
  C*) Deterministic (traditional)
  D ) Generative
  WHY: Deterministic agents follow set paths. Generative agents use LLMs defined in natural language. Hybrid agents combine both.

g090 [d2, hard] What are the three components of a gen AI agent in the study guide?
  A ) Prompt, bucket, and firewall
  B ) Temperature, top-p, and output length
  C*) Reasoning loop, tools, and a model
  D ) Storage, network, and a printer
  WHY: The agent has a reasoning loop (observe, interpret, reason, act), tools to interact with its environment, and a model as the brain.

g091 [d2, medium] Which tool is Google offering to help developers deploy AI models on edge devices, and what is Gemini Nano?
  A ) Model Garden, with Gemini Nano as a database
  B*) LiteRT, with Gemini Nano as the most efficient, compact model built to run on devices
  C ) Looker, with Gemini Nano as a chart
  D ) Cloud Armor, with Gemini Nano as a firewall
  WHY: AI on the edge runs closer to where action happens. LiteRT helps deploy on devices, and Gemini Nano is Google most compact model designed for on-device use.

g092 [d3, easy] A prompt asks the model to complete a task and gives no examples. Which technique is this?
  A ) Few-shot prompting
  B ) Prompt tuning
  C*) Zero-shot prompting
  D ) One-shot prompting
  WHY: Zero-shot gives no examples, one-shot gives one example, and few-shot gives several.

g093 [d3, easy] A prompt includes exactly one worked example before the real task. Which technique is this?
  A ) Zero-shot prompting
  B ) ReAct
  C*) One-shot prompting
  D ) Few-shot prompting
  WHY: One-shot gives one example for the model to learn from.

g094 [d3, medium] A team starts every prompt with "You are an experienced financial analyst" to shape tone and focus. Which technique is this?
  A ) Zero-shot prompting
  B ) Top-p sampling
  C*) Role prompting
  D ) Grounding
  WHY: Role prompting assigns a persona to influence style, tone, and focus.

g095 [d3, medium] A user continues a conversation in the same chatbot so context carries over across linked prompts. Which technique does the study guide name for this?
  A ) Metaprompting
  B ) Fine-tuning
  C ) Safety settings
  D*) Prompt chaining
  WHY: The study guide describes prompt chaining as continuing conversations to maintain context. The exam guide also treats it as breaking work into linked prompts.

g096 [d3, hard] Using one prompt to generate, modify, or interpret other prompts is called what?
  A ) Grounding
  B ) Edge deployment
  C ) Zero-shot prompting
  D*) Metaprompting
  WHY: Metaprompting uses prompting to guide the model to create or improve other prompts.

g097 [d3, hard] Which technique guides a model through a problem by providing examples that include intermediate reasoning steps?
  A ) Safety settings
  B*) Chain-of-thought (CoT)
  C ) ReAct
  D ) Role prompting
  WHY: CoT shows the model how to reason step by step. ReAct combines reasoning with taking actions.

g098 [d3, medium] In the three-step RAG flow, which step incorporates the retrieved information into the prompt?
  A ) Generation
  B ) Deployment
  C ) Retrieval
  D*) Augmentation
  WHY: Retrieval finds relevant information, augmentation adds it to the prompt, and generation produces the response.

g099 [d3, medium] A company grounds its model in its own HR policy documents. What type of grounding data is that?
  A*) First-party enterprise data
  B ) Synthetic noise
  C ) Third-party data
  D ) World data
  WHY: The guide separates grounding with first-party enterprise data, third-party data, and world data.

g100 [d3, medium] An assistant needs current public facts, such as recent news. Which Google Cloud grounding offering fits?
  A ) Prebuilt RAG over private documents only
  B ) Cloud Armor
  C*) Grounding with Google Search
  D ) IAM
  WHY: Grounding with Google Search brings in current world information. The other grounding offerings are prebuilt RAG with Agent Search and RAG APIs.

g101 [d3, medium] You want more consistent, predictable answers for a compliance summary. Which sampling change fits?
  A ) Raise the temperature
  B ) Remove safety settings
  C ) Increase the token count only
  D*) Lower the temperature
  WHY: Lower temperature makes output more deterministic. Higher temperature makes it more varied or creative.

g102 [d3, hard] What does top-p (nucleus sampling) control?
  A ) The data region of the model
  B*) The cumulative probability of the most likely tokens considered when generating text, another way to control randomness
  C ) The number of users
  D ) The maximum length of the answer
  WHY: Top-p limits choices to the smallest set of likely tokens whose probabilities add up to p. Output length is a separate setting.

g103 [d3, easy] Which sampling setting determines the maximum length of generated text?
  A ) Top-p
  B ) Temperature
  C*) Output length
  D ) Safety settings
  WHY: Output length caps how long the answer can be.

g104 [d3, medium] Which setting lets you filter out potentially harmful or inappropriate content from model output?
  A ) Temperature
  B ) Token count
  C*) Safety settings
  D ) Context window
  WHY: Safety settings filter harmful content. Temperature and top-p affect randomness.

g105 [d3, medium] In which setting is human in the loop (HITL) especially important, according to the study guide?
  A ) Choosing a font
  B*) Sensitive applications such as healthcare and finance
  C ) Casual brainstorming only
  D ) Image resizing
  WHY: HITL adds human oversight where accuracy matters and mistakes carry high risk.

g106 [d3, medium] A team wants to keep a deployed model performing well. Which is a Google-recommended continuous monitoring practice?
  A ) Delete all logs
  B*) Track key performance indicators and monitor for drift, with versioning and updates
  C ) Never touch the model after launch
  D ) Disable all patches
  WHY: The guide lists KPIs, performance tracking, drift monitoring, versioning, automatic model upgrades, and security patches.

g107 [d3, medium] A model gives poor results for a rare, unusual scenario that it saw little of in training. Which limitation is this?
  A ) Over-grounding
  B*) Edge cases
  C ) Temperature too low
  D ) Knowledge cutoff
  WHY: Edge cases are rare, atypical scenarios that can expose a model weakness.

g108 [d4, medium] Before starting a gen AI project, a team asks "How many users will there be?" Which factor is that?
  A ) Connectivity
  B ) Latency
  C ) Customization
  D*) Scale
  WHY: The needs list includes secure AI, scale, customization, user interaction, privacy, latency, and connectivity.

g109 [d4, medium] A team asks "How sensitive is the data?" Which factor is that?
  A ) Time
  B*) Privacy
  C ) Money
  D ) Scale
  WHY: Privacy asks how sensitive the data is and drives security and compliance choices.

g110 [d4, medium] Which items does the study guide list as resources to consider before a gen AI project?
  A*) People, money, and time
  B ) Safety settings, temperature, and top-p
  C ) Scale, latency, and connectivity
  D ) Imagen, Veo, and Gemma
  WHY: Resources are people (AI expertise), money (budget), and time (project timelines). Scale, latency, and connectivity are needs.

g111 [d4, hard] A team worries its app may run where internet access is poor. Which factor is that?
  A ) Customization
  B*) Connectivity
  C ) Privacy
  D ) Time
  WHY: Connectivity asks what connectivity the solution will have, which can push toward edge options.

g112 [d4, medium] What is a top-down approach to gen AI strategy?
  A*) Leadership setting the vision and strategy
  B ) Employees finding applications and giving feedback
  C ) Avoiding strategy altogether
  D ) Letting vendors decide
  WHY: A strong strategy combines top-down vision with a bottom-up approach where employees identify practical applications and give feedback.

g113 [d4, medium] Which is a sound strategic focus from the study guide?
  A ) Launch as many unrelated pilots as possible
  B ) Ban experimentation
  C*) Prioritize focused gen AI implementations with clear business value
  D ) Wait until the technology is perfect
  WHY: The guide stresses strategic focus, exploration, responsible AI, resourcing, impact measurement, and continuous improvement.

g114 [d4, medium] Which statement describes SAIF in business terms?
  A ) A way to compress prompts
  B ) A pricing plan
  C*) A framework that helps organizations manage AI and ML model risks and ensure security
  D ) A model for generating video
  WHY: Google Secure AI Framework (SAIF) helps manage AI model risk and aims for secure-by-default implementation.

g115 [d4, medium] Which Google Cloud service controls who can access which resources?
  A*) Identity and Access Management (IAM)
  B ) Veo
  C ) Document AI
  D ) Gemini Notebook
  WHY: IAM controls resource access. Security Command Center provides security posture visibility.

g116 [d4, medium] Which is a privacy technique the exam guide mentions for reducing risk in data?
  A*) Data anonymization and pseudonymization
  B ) Increasing the temperature
  C ) Using a larger context window
  D ) Adding more GPUs
  WHY: Anonymization removes identifying details and pseudonymization replaces them. Both reduce privacy risk.

g117 [d4, medium] Why do accountability and explainability matter in AI systems?
  A ) So data takes less space
  B ) So models run faster
  C*) So people can understand and take ownership of system behavior
  D ) So prompts get shorter
  WHY: Explainability helps people understand outputs and accountability makes someone responsible for them.

g118 [d4, hard] According to the study guide, when should responsible AI be considered?
  A*) Throughout the AI lifecycle, from data preparation and training to deployment and monitoring
  B ) Only when regulators ask
  C ) Only during data collection
  D ) Only after launch
  WHY: Responsible AI is a lifecycle concern, not a one-time check at the end.

g119 [d4, medium] A leader wants to know whether a gen AI pilot is paying off. Which action matches the guide?
  A*) Define how to measure impact against business goals and track it
  B ) Compare logo colors
  C ) Count how many prompts were written
  D ) Wait for customer complaints
  WHY: The guide calls for techniques to measure the impact of gen AI initiatives against business goals.

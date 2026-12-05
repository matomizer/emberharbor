# NOTES

## [m1] Generative AI basics and business value (domain d1)
### What generative AI is
Generative AI **creates new content** (text, images, code, summaries) from patterns it learned in training data. Traditional machine learning usually **predicts or classifies**: a label, a score, a forecast.
### When it adds business value
- Drafting and rewriting at volume (emails, reports, replies)
- Summarizing long material (meetings, documents)
- Searching and answering questions over company content
- Automating repetitive knowledge work, with people reviewing results
### Challenges to name on the exam
- **Fabrications** (hallucinations): fluent but invented content
- **Reliability**: answers can vary, so validate important output
- **Bias**: unbalanced data gives unfair results
NOTE: Match the tool to the need. A fixed-label task may only need a simple classifier. Exact math (like payroll) belongs in conventional software.

## [m2] Models, tokens and cost (domain d1)
### Pretrained and fine-tuned
- **Pretrained model**: trained on broad data, ready to use
- **Fine-tuned model**: a pretrained model trained further on a smaller, task-specific dataset
### Tokens and cost
Models read and write in **tokens** (small pieces of text). On pay-as-you-go plans, more tokens in and out means more cost. Short, clear prompts and short answers save money.
### ROI
ROI compares **measured value** (time saved, faster cycles, quality, revenue) with **total cost** (licences, usage, training, change effort). Pilot, measure, then scale.
FLOW: Define the goal > Measure a baseline > Pilot with a group > Compare value to cost > Scale or adjust

## [m3] Prompts, grounding and RAG (domain d1)
### Prompt engineering
- Be specific: task, context, audience, format
- **Few-shot**: include examples in the prompt
- **Step by step**: ask the model to reason in steps
- Prompts change output quality without retraining
### Grounding
**Grounding** ties answers to specific, trusted data (for example, your HR policies) so the model does not rely only on what it remembers.
### RAG: retrieval-augmented generation
FLOW: User asks a question > Search finds relevant content > Content added to the prompt > Model answers using it
- Good when content changes often: update the documents, not the model
- Needs good source data: outdated or duplicate files give weak answers
NOTE: RAG vs fine-tuning: RAG keeps answers current by updating the source. Fine-tuning changes how the model behaves or writes.

## [m4] Data, machine learning lifecycle and security (domain d1)
### Data matters
- **Data type**: structured (tables) and unstructured (emails, documents, images)
- **Data quality**: accurate, current, not duplicated
- **Representative**: covers the people and cases the AI will meet
### When machine learning adds value
Forecasting, scoring, anomaly detection and similar prediction jobs over historical data.
### ML lifecycle
FLOW: Define problem > Prepare data > Train > Evaluate > Deploy > Monitor and improve
### Security considerations
- **Application security**: protect the app and its connections
- **Data security**: users only see what they are permitted to see
- **Authentication**: users sign in, access is controlled

## [m5] The Copilot family and where it helps (domain d2)
### Map the need to the experience
- **Outlook**: draft, summarize and manage email
- **Word**: draft, rewrite, summarize documents
- **Excel**: explore data, formulas, charts
- **PowerPoint**: build decks from content
- **Teams**: meeting recaps and action items
### Copilot Chat and the Microsoft 365 Copilot license
**Copilot Chat** is a chat experience on web and mobile. The **Microsoft 365 Copilot license** adds grounding in work data (through Microsoft Graph) and Copilot inside the Microsoft 365 apps. Confirm current licensing details on Microsoft pages.
NOTE: Naming: Microsoft 365 Copilot was renamed Microsoft Copilot. Unless a question is about licensing, read "Microsoft 365 Copilot" as Microsoft Copilot (from the official exam page).

## [m6] Copilot Studio, Graph, Researcher, Analyst and extending Copilot (domain d2)
### Copilot Studio
A **low-code** tool to build and manage custom agents that use your data and actions. Good for business-team builders and FAQ-style assistants.
### Microsoft Graph
Connects Copilot to work context (emails, files, meetings, calendar) **within the user permissions**. If a user cannot open a file, Copilot should not surface it to them.
### Researcher and Analyst
- **Researcher**: thorough, multi-source research reports
- **Analyst**: analysing and reasoning over data
### Build, buy or extend
- **Buy**: use Copilot as it comes when it meets the need
- **Extend**: add data and actions to Copilot (extensibility framework, connectors, agents)
- **Build**: custom app with full control, using Microsoft Foundry
NOTE: Integrated solution benefit: existing identity, permission and compliance controls keep applying.

## [m7] Microsoft Foundry and Foundry Tools (domain d2)
### Microsoft Foundry
Microsoft platform to **build, deploy and manage** AI apps and agents, with a choice of models, security and scale.
### Foundry Tools to recognise
- **Azure Vision in Foundry Tools**: analyse images, read text from images
- **Azure AI Search**: index and retrieve content, a core piece of RAG
- **Microsoft Foundry**: the platform to build and operate AI solutions
### Matching a model to a need
Pick the model that meets the quality bar at a sensible cost and speed. Simple, high-volume tasks may not need the largest model.

## [m8] Responsible AI and governance (domain d3)
### The principles (as listed in the study guide)
- **Fairness**: treat groups equitably
- **Reliability and safety**: work consistently and safely
- **Privacy and security**: protect data and systems
- **Inclusiveness**: work for people of all abilities and backgrounds
- **Transparency**: people know when AI is used and how it works
- **Accountability**: people stay answerable for outcomes
### Governance
- Set policies: acceptable use, data handling, human oversight, approvals
- **AI council**: cross-functional group (business, IT, security, legal, HR) for strategy, oversight and alignment

## [m9] Planning AI adoption across the organisation (domain d3)
### People side
- **Adoption team**: plans rollout, training, support and measurement
- **Champions program**: enthusiastic employees who help peers
- **Barriers**: fear, low skills, unclear use cases, data concerns. Answer with communication, role-based training and champions
### Impacts to check before rollout
- **Data and security**: tighten oversharing, because Copilot works within permissions
- **Privacy**: know what data is used and where
- **Cost**: licences and usage
### Licensing and subscriptions (named in the study guide)
- Copilot: pay-as-you-go, monthly, or included with a Microsoft 365 subscription
- Foundry Tools: pay-as-you-go or commitment tiers
FLOW: Pilot with a small group > Measure and learn > Fix barriers and permissions > Expand in waves

# CHEAT SHEETS

[d1] Business value of generative AI (35 to 40%)
- Gen AI **creates** content. Traditional ML **predicts or classifies**.
- Fine-tuned = pretrained model trained more on task data.
- Tokens drive cost: longer prompts and answers cost more.
- ROI = measured value vs total cost.
- Risks: fabrications, reliability (varies), bias.
- Prompts: be specific, few-shot examples, step by step.
- Grounding = tie answers to trusted data. RAG = retrieve, add to prompt, answer.
- RAG keeps answers current. Fine-tune changes behaviour.
- Data: quality, type, representative. Bad data in, bad answers out.
- ML lifecycle: define, prepare, train, evaluate, deploy, monitor.
- Security: app, data (permissions), authentication.

[d2] Microsoft's AI apps and services (35 to 40%)
- Copilot in Outlook, Word, Excel, PowerPoint, Teams = daily work help.
- License adds work-data grounding (Graph) and in-app Copilot. Chat = web and mobile.
- Copilot Studio = low-code custom agents.
- Graph = work context, respects user permissions.
- Researcher = deep multi-source reports. Analyst = data analysis.
- Buy (as is), extend (add data and actions), build (Foundry, full control).
- Foundry = build, deploy, manage AI apps. Azure AI Search = index and retrieve (RAG). Azure Vision = images and text in images.
- Match model to need: smaller can be enough.
- Exam note: read "Microsoft 365 Copilot" as Microsoft Copilot unless licensing.

[d3] Implementation and adoption strategy (20 to 25%)
- Responsible AI: fairness, reliability and safety, privacy and security, inclusiveness, transparency, accountability.
- Governance: policies for use, data, oversight, approvals.
- AI council: cross-functional strategy and oversight.
- Adoption team plans rollout and training. Champions help peers.
- Barriers: fear, skills, unclear use cases. Fix with comms, training, champions.
- Before rollout: fix oversharing, because Copilot follows permissions.
- Copilot licences: pay-as-you-go, monthly, included with Microsoft 365.
- Foundry Tools: pay-as-you-go or commitment tiers.
- Roll out: pilot, measure, expand.

# FLASHCARDS
f1 [d1] Generative AI => Creates new content (text, images, code) from learned patterns.
f2 [d1] Traditional ML => Predicts or classifies: labels, scores, forecasts.
f3 [d1] Fine-tuned model => Pretrained model trained further on task-specific data.
f4 [d1] Token => A small piece of text. More tokens in and out means more cost.
f5 [d1] Fabrication => Confident but invented output (hallucination).
f6 [d1] Grounding => Tying answers to specific trusted data.
f7 [d1] RAG => Retrieve relevant content, add to the prompt, model answers from it.
f8 [d1] Few-shot prompting => Show examples in the prompt.
f9 [d1] Representative data => Covers the people and cases the AI will meet.
f10 [d1] ML lifecycle => Define, prepare data, train, evaluate, deploy, monitor.
f11 [d2] Copilot Studio => Low-code tool to build custom agents.
f12 [d2] Microsoft Graph => Work context for Copilot (mail, files, meetings), within permissions.
f13 [d2] Researcher => Deep, multi-source research reports.
f14 [d2] Analyst => Analysing and reasoning over data.
f15 [d2] Buy / Extend / Build => Use as is / add data and actions / custom app with Foundry.
f16 [d2] Microsoft Foundry => Platform to build, deploy and manage AI apps and agents.
f17 [d2] Azure AI Search => Indexes and retrieves content, key for RAG.
f18 [d2] Azure Vision => Analyses images and reads text from images.
f19 [d3] Fairness => Treat groups equitably.
f20 [d3] Reliability and safety => Works consistently and safely, even on odd inputs.
f21 [d3] Privacy and security => Protect personal data and systems.
f22 [d3] Inclusiveness => Works for people of all abilities and backgrounds.
f23 [d3] Transparency => Users know when AI is used and how it reaches results.
f24 [d3] Accountability => People stay answerable for AI outcomes.
f25 [d3] AI council => Cross-functional group for strategy, oversight and alignment.
f26 [d3] Champions program => Enthusiastic employees who help peers adopt AI.
f27 [d3] Copilot licence types => Pay-as-you-go, monthly, included with Microsoft 365.
f28 [d3] Foundry Tools billing => Pay-as-you-go or commitment tiers.

# QUESTIONS (correct option marked with *)

q001 [d1, easy] What best describes how generative AI differs from a traditional predictive machine learning model?
  A ) It needs no data to be trained
  B*) It creates new content such as text, images or code based on patterns it learned
  C ) It can only sort items into fixed categories
  D ) It only works with numbers in spreadsheets
  WHY: Generative AI produces new content. A traditional predictive model usually outputs a label, a score or a forecast.

q002 [d1, easy] A support team only needs to sort incoming emails into five fixed categories. Which statement is most accurate?
  A ) Sorting emails is impossible for AI
  B*) A traditional classification model can be enough, so generative AI is not required
  C ) Only generative AI can sort emails
  D ) Sorting emails always needs fine-tuning
  WHY: Match the tool to the need. When the task is to assign a fixed label, a simpler classifier can work well and may cost less.

q003 [d1, easy] What is a fine-tuned model?
  A ) A model that only answers yes or no
  B*) A pretrained model that was trained further on a smaller, task-specific dataset
  C ) A model that cannot be changed after release
  D ) A model built from scratch with no data
  WHY: Fine-tuning adjusts a pretrained model with extra, focused data so it fits a specific task, style or domain better.

q004 [d1, easy] In many generative AI services, usage is measured in tokens. What does this mean for cost?
  A ) Tokens are only counted for images
  B*) Cost grows with the amount of text sent in and generated out
  C ) Cost is the same no matter how much text is used
  D ) Tokens are only used for security
  WHY: Tokens are small pieces of text. Longer prompts and longer answers use more tokens, which usually raises cost on pay-as-you-go plans.

q005 [d1, medium] A team uses a pay-as-you-go model. Which change is most likely to increase the cost of each request?
  A*) Sending much longer prompts and asking for much longer answers
  B ) Removing unneeded text from the prompt
  C ) Writing a shorter and clearer prompt
  D ) Asking the model to keep answers brief
  WHY: More input and output tokens mean more cost per request. Short, clear prompts help control spend.

q006 [d1, medium] A leader wants to judge the return on investment (ROI) of a Copilot pilot. Which approach is best?
  A ) Only look at the licence price
  B ) Ask one executive if they liked it
  C ) Count how many people attended the kickoff meeting
  D*) Compare measured time saved or quality gains with the licence and rollout costs
  WHY: ROI compares business value (such as hours saved, faster cycle time, quality) to the total cost, including licences, training and change effort.

q007 [d1, easy] A model confidently cites a report that does not exist. What is this problem called?
  A*) A fabrication, often called a hallucination
  B ) Encryption
  C ) Fine-tuning
  D ) Tokenization
  WHY: Generative models can produce fluent but invented content. Grounding in trusted data and human review reduce the risk.

q008 [d1, medium] Which action best reduces the risk of fabricated answers in a business assistant?
  A*) Ground answers in trusted company data and keep a person reviewing important output
  B ) Turn off all sign-in requirements
  C ) Make the prompt as short as possible
  D ) Ask the model to always sound confident
  WHY: Grounding gives the model reliable source material, and human review catches mistakes in high-impact work.

q009 [d1, medium] A resume summarizer tends to rate candidates from some groups lower because past hiring data was uneven. Which risk is this?
  A ) A network outage
  B ) A licensing problem
  C*) Bias in the data and model output
  D ) Token overflow
  WHY: Bias can come from unbalanced or historical data. Representative data, testing across groups and human oversight help.

q010 [d1, medium] The same prompt gives slightly different answers on different days. What is the best business takeaway?
  A ) Prompts do not matter
  B*) Outputs can vary, so important results need validation and clear review steps
  C ) The model is always right the first time
  D ) The tool is broken and unusable
  WHY: Generative AI is not fully predictable. For high-stakes tasks, add checks, grounding and human review.

q011 [d1, easy] Which scenario shows a good fit for the scalability and automation benefits of generative AI?
  A*) Drafting first versions of personalised customer replies at volume, then having staff review them
  B ) Replacing all legal review with no oversight
  C ) Calculating payroll to the exact cent with no checks
  D ) Storing paper files in a cabinet
  WHY: Generative AI helps most when many similar drafting, summarizing or search tasks can be sped up, with people checking the results.

q012 [d1, easy] What is the main impact of good prompt engineering?
  A ) It guarantees the answer is true
  B*) Clearer, more useful output without retraining the model
  C ) It permanently changes the model weights
  D ) It removes the need for any data
  WHY: A better prompt (clear task, context, format) improves results. It does not retrain the model or guarantee accuracy.

q013 [d1, medium] Including two or three worked examples inside a prompt to show the model the style you want is called what?
  A ) Model retirement
  B ) Data encryption
  C*) Few-shot prompting
  D ) Tokenization
  WHY: Few-shot prompting gives examples in the prompt so the model can copy the pattern.

q014 [d1, medium] Which prompt technique asks the model to work through a problem in steps before giving its answer?
  A ) Zero-token prompts
  B*) Step-by-step reasoning prompts
  C ) Deleting the context
  D ) Randomizing the temperature to maximum
  WHY: Asking for step-by-step reasoning can help with multi-part problems and makes the answer easier to check.

q015 [d1, medium] A company wants answers based only on its own HR policy documents. Which concept is needed?
  A*) Grounding the model in those documents
  B ) Training a brand new model from scratch
  C ) Removing all context
  D ) Using a larger font in the prompt
  WHY: Grounding connects the model to specific trusted data so answers come from that source.

q016 [d1, medium] Which description matches retrieval-augmented generation (RAG)?
  A ) Compress the model to a smaller size
  B ) Retrain the whole model every night
  C*) Find relevant information from a data source at question time and add it to the prompt so the model answers from it
  D ) Block the model from using any data
  WHY: RAG retrieves relevant content and gives it to the model along with the question, grounding the answer.

q017 [d1, hard] Company policies change every week and answers must stay current. Which approach fits best?
  A ) Turn the AI off during changes
  B ) Print the policies and mail them
  C ) Fine-tune a new model after every policy change
  D*) Use RAG over the policy library and update the documents
  WHY: With RAG you update the source documents and the next answer uses them. Retraining for every change is slow and costly.

q018 [d1, easy] A grounded assistant gives poor answers because the document library has outdated and duplicated files. What is the most likely cause?
  A*) Low data quality in the source content
  B ) Too many users
  C ) The model is too fast
  D ) The screen is too small
  WHY: Data quality directly affects AI quality. Outdated or duplicate content leads to weak or conflicting answers.

q019 [d1, medium] Why does a representative dataset matter?
  A ) So no one needs to review results
  B ) So the model is larger
  C*) So the AI works fairly and accurately for the people and cases it will actually meet
  D ) So the data takes less storage
  WHY: If data leaves out groups or situations, the AI may perform poorly or unfairly for them.

q020 [d1, medium] Which is an important data security consideration for an AI system that uses company files?
  A ) Passwords should be shared to save time
  B ) Sensitive files should be copied to personal accounts
  C ) All files should be shared with everyone
  D*) Users should only get answers drawn from content they are permitted to see
  WHY: Access controls must carry through to AI results so the AI does not reveal data to the wrong people.

q021 [d1, easy] Which is an authentication requirement for an AI application?
  A ) The app hides who used it from administrators
  B ) Everyone uses one shared anonymous account
  C ) No sign-in because it is only AI
  D*) Users sign in so only authorised people can use it
  WHY: Authentication confirms who the user is. It is a basic part of application security.

q022 [d1, medium] A retailer wants to forecast next quarter demand from several years of sales records. Which type of AI adds value?
  A ) Image generation
  B ) Speech synthesis
  C ) A chat greeting
  D*) Machine learning for prediction
  WHY: Forecasting patterns in historical numbers is a classic machine learning use. Generative AI is not the first tool for it.

q023 [d1, medium] In the lifecycle of a machine learning solution, what comes right after training the model?
  A*) Evaluate how well it performs
  B ) Delete all test data
  C ) Skip straight to marketing
  D ) Retire the model
  WHY: A common flow is define the problem, prepare data, train, evaluate, deploy, then monitor and improve.

q024 [d1, hard] After a model is deployed, performance slowly drops because customer behaviour has changed. What should the team do?
  A ) Tell users to expect lower quality forever
  B*) Monitor performance and update or retrain the model
  C ) Delete the monitoring dashboard
  D ) Ignore it because deployment is the last step
  WHY: Models can drift as the world changes. Monitoring and periodic updates are part of the lifecycle.

q025 [d1, easy] A team needs short summaries of long meeting transcripts. Which solution type fits?
  A ) A barcode scanner
  B*) A generative AI summarization capability
  C ) A spreadsheet macro that sorts numbers
  D ) A printer driver
  WHY: Summarizing long text is a strong use of generative AI.

q026 [d1, hard] A task needs exact, repeatable calculations with guaranteed correctness, such as final payroll amounts. What is the best guidance?
  A ) Rely only on a generative model with no checks
  B ) Skip testing because AI is smart
  C*) Use conventional rule-based software for the calculation and use AI only to assist around it
  D ) Ask the model to guess
  WHY: Generative AI is not guaranteed to be exact. Deterministic software is better where exact results are required.

q027 [d2, easy] An employee wants help drafting an email in Outlook using context from their work. Which offering maps to this need?
  A ) A network cable
  B ) Azure AI Search only
  C*) Microsoft 365 Copilot in Outlook
  D ) A paper notebook
  WHY: Copilot in Outlook helps draft, summarize and manage email, using the user work context.

q028 [d2, medium] Which statement best describes the Microsoft 365 Copilot license compared with Copilot Chat on its own?
  A ) It only works offline
  B ) It is the same in every way
  C ) It removes all security controls
  D*) The license adds grounding in work data and Copilot inside the Microsoft 365 apps
  WHY: Copilot Chat is a chat experience on web and mobile. The Microsoft 365 Copilot license adds work-data grounding through Microsoft Graph and in-app experiences. Always confirm current licensing details on Microsoft pages.

q029 [d2, easy] A manager wants to summarize a long document and rewrite one section in a friendlier tone. Where does Copilot help?
  A ) Copilot in Teams recordings only
  B*) Copilot in Word
  C ) Copilot in Excel only
  D ) A calculator
  WHY: Copilot in Word drafts, rewrites and summarizes text.

q030 [d2, easy] An analyst wants help spotting trends and building charts from a table of data inside a spreadsheet. Which fits best?
  A ) Copilot in Paint
  B ) Copilot in OneNote only
  C ) Copilot in Outlook
  D*) Copilot in Excel
  WHY: Copilot in Excel helps explore data, suggest formulas and visualize trends.

q031 [d2, easy] A team wants a first draft of a slide deck based on an existing document. Which fits best?
  A ) Microsoft Graph alone
  B ) Copilot in Excel
  C*) Copilot in PowerPoint
  D ) Azure AI Search
  WHY: Copilot in PowerPoint can help create and refine presentations from source content.

q032 [d2, easy] After a meeting, a leader wants a recap and a list of action items. Which fits best?
  A ) A spreadsheet macro
  B ) Copilot in Excel
  C ) Azure Vision
  D*) Copilot in Teams
  WHY: Copilot in Teams can summarize meetings and highlight follow-ups.

q033 [d2, medium] A business team wants to build a custom agent with low-code tools and connect it to their own data and actions. Which offering fits?
  A*) Microsoft Copilot Studio
  B ) Copilot in Word only
  C ) A static web page
  D ) Microsoft Paint
  WHY: Copilot Studio is the low-code place to build and manage custom agents.

q034 [d2, medium] What role does Microsoft Graph play for Copilot?
  A*) It gives access to work context such as emails, files, meetings and calendar, within user permissions
  B ) It is a charting tool for slides
  C ) It replaces all security settings
  D ) It trains models from scratch
  WHY: Microsoft Graph is the layer that connects Copilot to organisational data so answers are relevant to the user.

q035 [d2, medium] A user does not have permission to open a confidential file. What is the expected behaviour when that user asks Copilot a question?
  A ) Copilot deletes the file
  B*) Copilot respects existing permissions and should not surface that file to them
  C ) Copilot shows the file because it is smart
  D ) Copilot asks the user to share their password
  WHY: Copilot works within the access the user already has. This is why permissions and data hygiene matter before rollout.

q036 [d2, medium] Which is a risk-mitigation benefit of using Copilot inside the existing Microsoft 365 environment?
  A ) Users can bypass sign-in
  B*) Existing identity, permission and compliance controls continue to apply
  C ) Data is public by default
  D ) No controls are needed any more
  WHY: An integrated solution builds on the identity, security and compliance setup the organisation already manages.

q037 [d2, hard] A leader needs a thorough, multi-source research report that combines work files and web information. Which Copilot capability is the best match?
  A ) A calendar reminder
  B ) A font picker
  C*) Researcher
  D ) Analyst
  WHY: Researcher is aimed at deep, multi-step research reports. Analyst is aimed at data analysis and reasoning over data.

q038 [d2, hard] A finance team wants help working through a dataset step by step to reach insights. Which Copilot capability fits best?
  A ) Researcher
  B*) Analyst
  C ) Microsoft Paint
  D ) Copilot in Outlook only
  WHY: Analyst focuses on analysing and reasoning over data. Researcher focuses on gathering and synthesizing information for reports.

q039 [d2, hard] A company wants Copilot to also answer questions from its CRM system. Using the build, buy or extend framing, which is the best fit?
  A ) Do nothing and accept no CRM answers
  B ) Build a new language model from scratch
  C ) Buy a printer
  D*) Extend Copilot by connecting that data source or adding an agent
  WHY: Extending uses the Microsoft 365 Copilot extensibility framework to add data and actions to Copilot without rebuilding everything.

q040 [d2, medium] A company only needs standard drafting, summarizing and meeting recaps in daily apps. Using build, buy or extend, what is the likely choice?
  A*) Buy: use Copilot as it comes
  B ) Extend with a custom data pipeline first
  C ) Wait three years
  D ) Build a custom model from scratch
  WHY: When ready-made capability meets the need, buying is usually fastest and cheapest to adopt.

q041 [d2, hard] A company wants a unique customer-facing app with its own model choices and full control over the logic. Which approach fits?
  A*) Build with Microsoft Foundry
  B ) Use Microsoft Graph as a chat app
  C ) Only use Copilot in Word
  D ) Buy a printer
  WHY: Foundry is the platform for building and managing custom AI applications and agents, when ready-made Copilot does not fit.

q042 [d2, medium] A firm wants to scan images of invoices and read the text in them. Which Foundry Tools capability fits?
  A ) Microsoft Paint
  B*) Azure Vision in Foundry Tools
  C ) Copilot in Teams
  D ) Azure AI Search only
  WHY: Azure Vision capabilities analyse images and extract text, which suits document and image processing needs.

q043 [d2, medium] Which service helps index and retrieve a company content so a generative AI app can ground its answers?
  A ) Microsoft Paint
  B*) Azure AI Search
  C ) A screen reader
  D ) A VPN
  WHY: Azure AI Search indexes content and supports retrieval, a key part of RAG solutions.

q044 [d2, easy] What is Microsoft Foundry mainly used for?
  A*) Building, deploying and managing AI applications and agents with a choice of models
  B ) Printing documents
  C ) Storing paper forms
  D ) Editing photos
  WHY: Foundry is Microsoft platform for developing and operating AI apps, agents and models.

q045 [d2, hard] A team has a simple task: label short customer comments as positive or negative at very high volume. How should they choose a model?
  A*) Choose a model that meets the quality need at the lowest reasonable cost and speed
  B ) Always pick the biggest model
  C ) Pick the model with the longest name
  D ) Pick at random
  WHY: Match the model to the need. Smaller, cheaper models can be enough for simple tasks, while complex reasoning may need a larger one.

q046 [d2, medium] Why might a company choose Foundry and Foundry Tools over wiring together unmanaged public AI tools?
  A ) Because it removes the need for policies
  B*) Better scalability, security and governance for business use
  C ) Because it needs no setup
  D ) Because it is always free
  WHY: Managed enterprise platforms offer scale, security controls and governance that unmanaged tools lack.

q047 [d2, medium] A leader wants everyone to have a ready-made assistant inside their daily Office apps with no development work. Which fits best?
  A ) Microsoft Foundry model deployment
  B*) Microsoft 365 Copilot
  C ) Azure AI Search only
  D ) A custom-built web app
  WHY: Microsoft 365 Copilot is the ready-to-use option for everyday work in Microsoft 365 apps.

q048 [d2, easy] An exam question uses the name "Microsoft 365 Copilot" but does not mention licensing. How should you read it?
  A*) As Microsoft Copilot
  B ) As a completely different product
  C ) As a hardware device
  D ) As Copilot Studio only
  WHY: The official exam page says that unless a question refers to licensing, treat Microsoft 365 Copilot references as Microsoft Copilot.

q049 [d2, medium] A company wants a customer-facing website chatbot that answers FAQs from its knowledge content, built by a business team with low-code tools. Which fits?
  A ) Calendar sharing
  B ) Microsoft Paint
  C*) Copilot Studio
  D ) Copilot in Excel
  WHY: Copilot Studio supports low-code agent building, including agents that use company knowledge.

q050 [d2, medium] Which benefit comes from using one integrated Microsoft AI solution rather than many disconnected tools?
  A*) More consistent governance, identity and compliance controls
  B ) Guaranteed zero errors
  C ) No need for training
  D ) No licence costs
  WHY: Fewer disconnected tools means consistent controls and less unmanaged AI use.

q051 [d3, easy] Why is responsible AI important for business leaders?
  A ) It makes AI slower on purpose
  B ) It is only a technical detail
  C ) It removes the need for oversight
  D*) It protects people, builds trust and reduces legal and reputation risk
  WHY: Responsible AI helps ensure AI is used safely and fairly, which supports trust and adoption.

q052 [d3, medium] Which is an example of establishing governance principles for AI use?
  A ) Letting every team do whatever they like
  B ) Hiding AI use from customers
  C*) Setting policies for acceptable use, data handling, human oversight and approvals
  D ) Skipping training
  WHY: Governance defines the rules, roles and checks for how AI may be used.

q053 [d3, easy] What is the purpose of an AI council?
  A ) To write code for every project
  B*) To guide strategy, oversight and cross-functional alignment
  C ) To approve lunch menus
  D ) To replace all managers
  WHY: An AI council brings leaders together to set direction and keep AI work aligned and responsible.

q054 [d3, medium] Which group of members would best make up an AI council?
  A*) A cross-functional mix such as business, IT, security, legal and HR leaders
  B ) Only the IT help desk
  C ) Only external vendors
  D ) Only one executive assistant
  WHY: AI affects many functions, so the council should include several perspectives.

q055 [d3, medium] Which responsible AI principle is about telling users they are interacting with AI and explaining how it reaches results?
  A ) Cost control
  B ) Reliability
  C*) Transparency
  D ) Inclusiveness
  WHY: Transparency means people understand when and how AI is used and how outputs are produced.

q056 [d3, medium] Which responsible AI principle says people remain answerable for AI systems and their outcomes?
  A ) Fairness
  B ) Inclusiveness
  C ) Latency
  D*) Accountability
  WHY: Accountability means humans and organisations are responsible for AI behaviour and results.

q057 [d3, medium] Designing an AI tool so it works for people with different abilities and backgrounds reflects which principle?
  A ) Accountability
  B ) Cost reduction
  C ) Privacy and security
  D*) Inclusiveness
  WHY: Inclusiveness aims to empower and engage everyone, including people with different needs.

q058 [d3, medium] Which principle focuses on treating all groups of people equitably in AI results?
  A ) Reliability and safety
  B ) Transparency
  C*) Fairness
  D ) Licensing
  WHY: Fairness is about avoiding unjust differences in how AI affects different groups.

q059 [d3, medium] Protecting personal data and keeping AI systems resistant to attack belongs mainly to which principle?
  A*) Privacy and security
  B ) Fairness
  C ) Inclusiveness
  D ) Marketing
  WHY: Privacy and security covers protecting data and securing systems.

q060 [d3, hard] An AI system should keep working safely even with unexpected inputs. Which principle is this?
  A ) Accountability
  B*) Reliability and safety
  C ) Inclusiveness
  D ) Transparency
  WHY: Reliability and safety is about consistent, safe operation, including in unusual situations.

q061 [d3, easy] What does an AI adoption team typically do?
  A ) Replaces the legal team
  B ) Only writes marketing slogans
  C*) Plans the rollout, training and measurement of AI use
  D ) Builds the electricity grid
  WHY: An adoption team coordinates communication, training, support and tracking so the change actually sticks.

q062 [d3, medium] Staff are unsure how AI helps their role and worry about their jobs. Which response best addresses this barrier?
  A ) Mandatory use with no explanation
  B ) Banning all questions
  C ) Hiding the rollout plan
  D*) Clear communication, role-based training and visible champions
  WHY: Common barriers include fear, low skills and unclear use cases. Communication, training and peer support help.

q063 [d3, easy] What is an AI champions program?
  A*) Enthusiastic employees who help peers, share tips and give feedback
  B ) A sports tournament
  C ) A vendor sales team
  D ) A list of banned tools
  WHY: Champions model good use, answer questions and feed back what is working.

q064 [d3, hard] Before rolling out Copilot, a security review finds many files shared far too widely. What is the best next step?
  A*) Review and tighten permissions and data governance first
  B ) Delete all files
  C ) Disable sign-in
  D ) Roll out anyway and hope for the best
  WHY: Copilot works within user permissions, so over-shared content can be surfaced. Fixing access and data hygiene reduces privacy and security risk.

q065 [d3, hard] A team prefers predictable spending on Foundry Tools and expects steady, high usage. Which subscription model fits better than pure pay-as-you-go?
  A ) A free trial forever
  B*) A commitment tier
  C ) No subscription at all
  D ) Paying only after each user complaint
  WHY: Foundry Tools can be bought as pay-as-you-go or with commitment tiers. Committing to steady usage can improve cost predictability.

q066 [d3, medium] A team wants to try Copilot agents without buying seats for everyone up front. Which licence approach fits?
  A ) No licence at all
  B*) Pay-as-you-go
  C ) A one-off lifetime purchase
  D ) Buying printers
  WHY: Copilot licensing includes pay-as-you-go, monthly and included-with-Microsoft-365 options, so teams can match spend to use.


## [d1-platform] domain d1: The platform and your instance
ServiceNow is a cloud platform that runs business workflows on one shared data model. IT service management is the best-known use, but the same platform runs HR, customer service, security and custom apps.
### Key ideas
- **Instance:** your own copy of the platform, with its own database and its own web address (name.service-now.com). Each customer has its own instance, not a shared one.
- **Many instances per customer:** most companies have a development, a test and a production instance. Changes are built in dev, tested, then moved to production.
- **One platform, one data model:** applications share tables, users, and the CMDB, so a change record can point at the same configuration item an incident uses.
- **Capabilities and services:** workflow automation, low-code app building, service catalog, knowledge, reporting and analytics, integrations, AI assistance, and the CMDB.
NOTE: Exam habit: "instance" means one customer's running copy of the platform. "Platform" means the product as a whole.

## [d1-nav] domain d1: Next Experience navigation
The Next Experience is the current look of the platform. Its navigation is called **Unified Navigation**.
- **All menu / application navigator:** the list of applications and their modules. Type in the filter box to find a module fast.
- **Favorites and history:** pin the modules you use most. History shows what you opened lately.
- **Global search:** one search box in the banner that searches records, knowledge and more.
- **Banner:** holds the logo, search, help and your profile. The profile menu is where you set preferences, **elevate roles** and **impersonate** another user if you have permission.
- **Workspaces:** focused work screens for fulfillers, opened from the menu. Classic forms and lists still work.
### Handy typing tricks
- Type **incident.list** in the navigator filter to open the incident list.
- Type **incident.do** to open a new incident form.
NOTE: Applications group modules. A module is one link, such as a list, a form or a report.

## [d2-install] domain d2: Installing applications and plugins
An administrator adds features to an instance by installing applications and activating plugins.
- **Application Manager:** shows installed apps, apps available from the ServiceNow Store, and updates. You can install, update and uninstall from there.
- **Plugin:** optional platform features that an admin activates. Some are on by default, some are not. Activation can take time and installs tables, roles and settings.
- **Scope:** an application's private namespace. A **scoped** app keeps its tables and scripts apart from other apps (names start with x_). The **global** scope is shared.
- **Admin role needed:** installing and activating requires the admin role.
- **Do it in a lower instance first:** try new apps in dev or test before production.
NOTE: Installing an app is not the same as personalizing the instance. Installing adds features. Personalizing changes how they look and behave.

## [d2-personalize] domain d2: Personalizing and customizing the instance
- **System properties:** settings stored as name and value pairs that change platform behavior, set by an admin.
- **Branding and themes:** logo, colors and the Next Experience look can be configured by admins. Users can pick light or dark mode in their preferences.
- **User preferences:** each user can personalize their own list columns, form layout and settings. These affect only that user.
- **Customize vs personalize:** customization is an admin change for everyone (layout, rules, tables). Personalization is one user's own view.
- **Dashboards and homepages:** dashboards hold reports and widgets on tabs. Users can build their own and share them.
NOTE: If a question says "for all users", think admin customization. If it says "only for me", think personalization.

## [d2-ui] domain d2: Common user interfaces
Interface | Who uses it | What it is
Next Experience (platform UI) | Admins and fulfillers | The main UI with the navigator, lists and forms
Workspaces | Fulfillers such as agents | Task-focused screens with lists and records side by side
Service Portal / Employee Center | End users and employees | Self-service sites built from widgets and pages
Mobile | Anyone on a phone | The ServiceNow mobile apps
- End users usually use a **portal** to ask for help, search knowledge and open the catalog.
- **Fulfillers** work records in the platform UI or a workspace.
- The same record can be seen in different UIs. The data does not change.

## [d3-lists] domain d3: Lists, filters and tags
A **list** shows many records of one table in rows. A **form** shows one record.
- **Filter:** a condition builder with fields, operators and values. Add AND or OR conditions. Run it to narrow the list.
- **Breadcrumbs:** show the active filter. Click one to back out of a condition.
- **Save a filter:** keep it as a personal or shared favorite for reuse.
- **Column search and sort:** search a column, or sort ascending or descending.
- **Group by:** group list rows by a column to see them in sections.
- **Personalize the list:** the gear icon lets you add, remove and reorder columns for yourself.
- **List editing:** double click a cell to edit in place, if allowed.
### Tags
- A **tag** is a label you add to records so you can find or group them later.
- Tags can be private to you or visible to others, depending on how you set the tag.
- Filter a list by tag to see all records carrying it.
NOTE: Filter changes what you see. It never deletes data.

## [d3-forms] domain d3: List and form anatomy
- **Form header:** the record's identity and the form buttons (UI actions).
- **Fields:** the data, grouped in **sections** (tabs).
- **Related lists:** lists of records connected to this one, shown at the bottom, such as tasks linked to an incident.
- **Context menu:** the form header menu has actions like Save and Copy.
- **Mandatory, read-only and visible:** fields can be required, locked or hidden by form rules.
- **Activity stream:** a time-ordered history of field changes, work notes and comments.
### Parts of a list
- Column headers, the filter bar, breadcrumbs and a row per record.
- **New** button to create a record, and a context menu on each row.

## [d3-formconfig] domain d3: Form configuration
- **Form Layout:** choose which fields appear and their order. Admin change for everyone using that view.
- **Form Designer:** drag-and-drop editor to add fields, sections and related lists.
- **Personalize form (gear):** a user can hide optional fields for themselves only.
- **Related lists:** you can add or remove them on a form.
- **Fields vs types:** a field has a type such as string, choice, reference or date. A **reference** field points to a record in another table.
- **Form sections:** group fields so a long form stays readable.
NOTE: Admin layout changes are captured in an update set so they can be moved. A user's personalization is not.

## [d3-templates] domain d3: Form templates and saving options
- **Template:** saved field values that fill in a form with one click. Use it for repeat work, for example a standard password-reset incident.
- Templates can be created from a filled form and shared with a group.
- **Save:** saves the record and stays on the form.
- **Submit** (new record) or **Update** (existing record): saves and goes back to the list.
- **Insert / Insert and Stay:** save a copy of the current record as a new record. Insert returns to the list. Insert and Stay opens the copy.
NOTE: Template fills values. It does not run rules. A rule still runs when you save.

## [d3-advforms] domain d3: Advanced form configuration
- **Views:** different layouts of the same form for different audiences, such as a simple self-service view and a detailed fulfiller view.
- **UI actions:** buttons, links or context menu items on forms and lists that run a script.
- **UI policies:** make fields mandatory, read-only or hidden depending on conditions, on the client side.
- **Form formatters and annotations:** add extra elements, such as a label or a note, to a form.
- **Dictionary:** each field's definition (type, length, default value, mandatory) lives in the dictionary. A child table can **override** a field's settings.
- **Choice lists:** a field with fixed options. Choices come from the choice table.
NOTE: Tip: a form view changes which fields show. It does not change who can read the data. ACLs do that.

## [d3-task] domain d3: Task management
Many process tables extend **task**: incident, problem, change request and others. They share fields like number, state, assigned to, assignment group and priority.
- **Number:** auto-generated with a prefix (INC, PRB, CHG).
- **Assignment:** records go to a group and then to a person. **Assignment rules** and **data lookup rules** can set these fields automatically.
- **Priority:** commonly set from impact and urgency using a priority lookup.
- **Work notes vs additional comments:** work notes are internal. Additional comments are visible to the customer.
- **SLA:** a service level agreement tracks time against a target. It starts, pauses and stops based on conditions.
- **Approvals:** an approval record asks a person or group to approve or reject. The record waits for the result.
- **States:** commonly New, In Progress, On Hold, Resolved, Closed and Canceled.
- **My Work** shows tasks assigned to you. **My Groups Work** shows tasks assigned to your groups.
NOTE: When a field is defined on task, every child table has it too.

## [d3-vtb] domain d3: Visual Task Boards
A **Visual Task Board (VTB)** shows tasks as cards on a board, like a kanban board.
- **Cards** are tasks or notes. **Lanes** are columns that group cards.
- On a **flexible** board, cards are real records from a table and lanes group by a field such as state. Moving a card changes the field.
- On a **freeform** board, you create your own cards and lanes. Cards are not tied to records.
- Boards can be personal or shared with a team.
NOTE: Dragging a card on a flexible board updates the underlying record.

## [d3-viz] domain d3: Reports, dashboards and Platform Analytics
- **Report:** a chart or list built from a table. Types include bar, pie, line, list, single score and pivot.
- **Dashboard:** a page of visualizations. You can add tabs and share it with users or groups.
- **Platform Analytics:** the current experience for building analytics dashboards and visualizations, and it brings Performance Analytics ideas such as indicators and trends into the same area.
- **Performance Analytics:** tracks a metric over time (a time series) so you can see trends. It needs a license.
- **Scheduled reports:** email a report on a schedule.
- **Sharing:** reports can be private, shared with users or groups, or made visible to roles.
NOTE: A report shows data as of now. Trends over time are what Performance Analytics adds.

## [d3-notify] domain d3: Notifications
A notification is an email, push or SMS message that the platform sends when something happens.
FLOW: Something happens (record change or event) > Notification conditions match > Recipients are found > Message is built from the template > Email goes out
### Three parts of a notification record
Part | What it sets
When to send | Record inserted or updated, or an event fired, plus conditions
Who will receive | Users, groups, users in a field, or event parameters
What it will contain | Subject, message, email template, email script
- **Event:** a named signal. A notification can be set to send when an event fires. Events are registered in the event registry and queued by script.
- **Email logs:** System Logs show every sent and received email, so you can trace why a message did or did not go out.
- **User preferences:** users can turn some notifications off, but mandatory ones cannot be disabled.
- **Inbound email actions:** rules that turn incoming emails into records or updates.
NOTE: If an email did not send, check the active flag, the conditions, the recipients, and the email log.

## [d4-knowledge] domain d4: Knowledge Management
- **Knowledge base:** a container of articles with an owner and managers.
- **Article:** one piece of content. It follows a workflow, for example Draft, Review, Published.
- **User criteria:** who can read and who can contribute. It can use users, groups, roles, companies, or other conditions.
- **Categories** organize articles inside a knowledge base.
- **Versions:** an article keeps versions, and the published version is the one readers see.
- **Feedback:** users can rate and comment on an article. Authors use it to improve content.
- **Attach to a record:** a fulfiller can attach an article to an incident so the caller sees the answer, and can create a new article from an incident.
- **Knowledge blocks:** reusable pieces of content shared by many articles.
NOTE: Access to an article is controlled by user criteria on the knowledge base, not by the form view.

## [d4-catalog] domain d4: Service Catalog
The **Service Catalog** lets users request things from a menu, such as a laptop or software.
Object | What it does
Catalog item | One thing a user can order
Variables | Questions asked when ordering (single line text, multiple choice, select box, reference, checkbox, date)
Variable set | A reusable group of variables shared by several items
Record producer | A catalog form that creates a record in another table, such as an incident
Order guide | Several items ordered together in one request, with rules for what to include
Catalog client script / UI policy | Change variable behavior on the order form
### What gets created when someone orders
FLOW: Request > Requested item (RITM) > Catalog task(s)
- **Request [sc_request]:** the whole order. **Requested item [sc_req_item]:** one item in that order. **Catalog task [sc_task]:** a unit of work to fulfill an item.
- **Fulfillment** is usually done with a flow that triggers on the catalog item.
- **User criteria** can limit who sees an item or category.
- **Approvals** can be added so the request waits for approval before fulfillment.
NOTE: Record producer makes a record in a table. Catalog item makes a request and RITM. This is a favorite exam contrast.

## [d4-flow] domain d4: Workflow Studio (formerly Flow Designer)
**Workflow Studio** is the low-code automation builder. It replaced the older Workflow Editor. You build with clicks, not code.
[DIAGRAM] caption: A flow: trigger, then actions and flow logic. Data pills pass values between steps. ; text in diagram: 
 / Trigger / record created, schedule, catalog / 
 / 
 / Action / Look Up Records / 
 / 
 / Flow logic / If priority is 1 / 
 / 
 / Action: Ask for Approval / 
 / Action: Send Email / 
 / Data pills carry values from earlier steps to later steps. / 
 / A subflow has no trigger and is called by flows or scripts.
Part | Meaning
Flow | A trigger plus a sequence of actions and flow logic
Trigger | What starts the flow: record created or updated, a schedule, or an application trigger such as Service Catalog
Action | A reusable operation, such as Create Record, Update Record, Look Up Records, Ask for Approval, Send Email
Flow logic | If, Else, For Each, wait conditions, and ways to control the order
Subflow | A reusable set of steps with no trigger, with inputs and outputs, called from a flow or script
Data pill | A value from an earlier step that you drop into a later step
- **Spokes** are packs of actions for an app or system, such as Slack. Integration Hub adds more integration actions.
- Use a **flow** when the same trigger always starts the same work. Use a **subflow** when you need to start it on demand with inputs.
- **Test** a flow before you activate it. **Publish** (activate) it so it runs.
- Flows normally run as the user who triggers them. **Flow roles** can grant extra access to the flow only.
- Record triggers do not fire for records changed by applying an update set or importing XML.
- Review the **execution** details to see what ran and where it failed.
NOTE: Flow has a trigger. Subflow has none. Action does one job. These three definitions are the core.

## [d4-va] domain d4: Virtual Agent
- **Virtual Agent** is a chat bot that helps users get answers or do tasks in a conversation.
- **Topic:** a conversation flow built for one goal, such as resetting a password.
- **Topic blocks:** reusable parts of a topic, such as a question or an action.
- **NLU (natural language understanding):** helps the bot figure out which topic the user means from what they type.
- **Channels:** where users chat, such as a portal or a messaging app.
- **Live agent handoff:** passes the chat to a person when the bot cannot help.
NOTE: Virtual Agent uses topics. Flows and the catalog can be used inside a topic.

## [d5-schema] domain d5: Data schema: tables, fields and records
[DIAGRAM] caption: Table extension: incident, problem and change request extend task and inherit its fields. ; text in diagram: 
 / task / number, state, assigned_to / 
 / incident / adds caller, category / 
 / problem / adds known error / 
 / change_request / adds risk, type / 
 / 
 / Child tables inherit every field of task, then add their own / 
 / 
 / Table = rows (records) and columns (fields) / 
 / Record: number INC0010001 | state In Progress | sys_id 32 characters / 
 / Field definitions live in the dictionary. sys_id is unique per record.
- **Table:** stores records. **Field (column):** one data item. **Record (row):** one entry.
- **sys_id:** a unique 32-character ID that every record gets.
- **Extension:** a child table inherits the parent's fields. Task is the parent of incident, problem and change.
- **Dictionary:** each field's definition lives in the dictionary. A child can **override** a field's attributes.
- **Reference field:** stores the sys_id of a record in another table and shows its display value.
- **Display value:** each table has one field marked as the display field.
- **Choice list:** a field with a fixed set of values.
- **Custom tables** get a prefix: u_ in global scope, or x_ plus the app scope in a scoped app.
- **Schema map:** a diagram of a table and its relationships.
NOTE: Extending a table does not copy records. Each child table holds its own rows. Common fields come from the parent.

## [d5-access] domain d5: Users, groups and roles
- **User:** a person with an account. **Group:** a set of users. **Role:** a named permission.
- A user gets roles directly or through the groups they belong to.
- **Role containment:** a role can contain other roles, so having the container role gives the contained ones.
- **admin:** a very powerful role. Some actions also require **elevating** to the **security_admin** role.
- **Impersonating** another user lets an admin test what they see.
- Roles are checked by ACLs, so adding a role changes what a user can read and write.
NOTE: Group membership is the clean way to give roles. Assign the role to the group, then add people.

## [d5-acl] domain d5: Access control rules (ACLs)
An **ACL** (access control rule) decides who can **create, read, write or delete** a table, record or field.
[DIAGRAM] caption: ACL evaluation. Table ACLs are checked first, then field ACLs. A rule needs its role, condition and script to all pass. ; text in diagram: 
 / User requests a record or field / 
 / 
 / 1. Table-level ACLs first / most specific table, then parent table, then * / 
 / 
 / 2. Then field-level ACLs / table.field, parent.field, *.field, table.*, parent.*, *.* / 
 / 
 / 3. In each level: Deny-Unless ACLs first / any one that fails means access denied / 
 / 
 / 4. Then Allow-If ACLs / at least one matching rule must pass / 
 / Each ACL needs ALL that apply to pass: / 
 / role (empty list passes)  +  condition  +  script (answer = true) / 
 / Users must pass the table ACL and the field ACL.
- **Decision type:** Allow-If grants access when the rule's requirements are met. Deny-Unless denies access unless they are met.
- **Requirements:** the user must have one of the listed roles (an empty list passes), meet the condition, and the script must evaluate to true. All of them must pass.
- **Order:** Deny-Unless ACLs are checked before Allow-If ACLs. Rules are matched from the most specific to the most general.
- **Field order:** table.field, then parent.field, then *.field, then table.*, then parent.*, then *.*.
- **Table first:** a user must pass the table ACL before the field ACL is checked.
- **Admin overrides:** a setting that lets the admin role pass that rule automatically.
- **Wildcards:** * means all tables or all fields. For example incident.* covers every incident field.
- **Several rules can apply.** If the user fails every matching rule, access is denied. If nothing matches, access is granted.
NOTE: A wrong ACL can lock out everyone, so test as a normal user by impersonating one. Admin does not always bypass an ACL.

## [d5-security] domain d5: Security Center and the shared responsibility model
- **Security Center:** a place to review how secure your instance is, with security posture dashboards and recommendations. Admins use it, and a read-only role is available.
- **Shared responsibility model:** ServiceNow and the customer split security duties.
ServiceNow is responsible for | The customer is responsible for
The cloud platform, data centers and infrastructure | Who has access: users, roles and ACLs
Providing security tools and monitoring features | Secure configuration and settings of the instance
Platform upgrades and patches being available | Applying upgrades and patches, and securing integrations and MID Servers
NOTE: If the question is about who can see a record, it is the customer's job. If it is about the data center, it is ServiceNow's.

## [d5-import] domain d5: Importing data: import sets and transform maps
Imports bring outside data into ServiceNow tables safely. The data always goes through a staging table first.
[DIAGRAM] caption: Import flow: data source, import set table (staging), transform map, then the target table. ; text in diagram: 
 / Data source / file, JDBC, REST / 
 / Load data / creates an import set / 
 / Import set table / staging rows / 
 / 
 / Transform map / field maps + scripts / 
 / 
 / Coalesce? / match on key field / 
 / 
 / Target table / sys_user, incident / 
 / 
 / match: update / no match: insert / 
 / Raw data never goes straight to the target table. / 
 / It lands in a staging table, then a transform map moves it.
Piece | What it is
Data source | Where data comes from: a file such as CSV or Excel, a database via JDBC, or a REST call
Load data | Reads the source and fills a new import set
Import set table | A staging table that holds raw rows
Transform map | A set of field maps that decide which source column goes to which target field
Field map | One link from a source field to a target field
Coalesce | Match on a unique target field. A match updates the record. No match inserts a new one
Transform script | Script that runs at a point in the transform, such as onBefore
- The import set table is created from the first load. Data lands as raw text rows.
- **Coalesce** only on fields that are truly unique. If more than one record matches, only the first is updated.
- For updates only, an onBefore script can ignore rows when the action is insert.
- **Scheduled imports** run a data source on a schedule and transform automatically.
- The transform result for each row can be inserted, updated, ignored, skipped or an error.
NOTE: Know the order: data source, load, import set table, transform map, target table.

## [d5-cmdb] domain d5: CMDB and CSDM
- **CMDB:** the Configuration Management Database. It stores **configuration items (CIs)** such as servers, apps and network devices, and the **relationships** between them.
- **CI class:** CIs sit in a class hierarchy. Servers and computers are classes that extend a base CI table.
- **Relationships:** show dependencies. For example an app runs on a server. These help in impact analysis for incidents and changes.
- **Discovery and Service Mapping:** tools that find CIs and map services automatically.
- **CMDB Health:** checks data quality with measures such as completeness, correctness and compliance.
- **Identification and reconciliation:** rules that prevent duplicate CIs and decide which data source wins.
- **CSDM (Common Service Data Model):** ServiceNow's standard way of organizing CMDB data and services so products work together. It groups data into domains such as foundation data, design, build, service delivery and consumption. Names changed across versions, so learn the idea: a shared model that links business services to the technology that runs them.
NOTE: CMDB = the data. CSDM = the recommended structure for that data.

## [d6-uipolicy] domain d6: UI policies and client scripts
- **UI policy:** rules that run **in the browser** to make fields mandatory, read-only or visible when a condition is true.
- **Reverse if false:** undoes the actions when the condition becomes false.
- **On load:** run the policy when the form loads, not only on change.
- **Scripts:** a UI policy can also run a script for more complex needs.
- **Client script:** JavaScript in the browser. Types are onLoad, onChange, onSubmit and onCellEdit.
- **Data policy:** enforces rules **on the server**, so it applies to imports and web services too, not only the form.
Need | Use
Show, hide or require a field, no code | UI policy
Browser logic that needs code | Client script
Rule that must hold for imports and APIs | Data policy
NOTE: UI policies work only in the browser forms. A data policy is the one that also guards imports.

## [d6-br] domain d6: Business rules
A **business rule** is server-side script that runs when a record is displayed, inserted, updated, deleted or queried.
When | Runs | Typical use
Display | When a form loads, before it shows | Pass data to a client script
Before | Before the record is saved | Change or validate field values
After | After the record is saved | Update other records
Async | After saving, in the background | Slow or non-urgent work
- **Condition:** decide whether the rule runs at all.
- **current:** the record being saved. **previous:** the record's values before the change.
- **Order:** a number that sets the run order. Lower runs first.
- Do not call current.update() in a before rule. Saving happens anyway.
- Use a flow for no-code automation. Use a business rule when you need server-side script.
NOTE: Before rules change the record before it is written. After rules react to a change that is already saved.

## [d6-updatesets] domain d6: Update sets
An **update set** is a package that records configuration changes so you can move them to another instance.
[DIAGRAM] caption: Update set life: build in dev, mark Complete, retrieve into test, preview, then commit. ; text in diagram: 
 / Dev instance / current update set captures changes / 
 / Mark Complete / state In progress to Complete / 
 / 
 / Export XML or retrieve / from the remote instance / 
 / 
 / Test: Loaded / retrieved update set / 
 / 
 / Preview / finds collisions and missing items / 
 / Commit / applies changes to this instance / 
 / 
 / 
 / Resolve every preview problem first. A committed set can be backed out.
- You work in a **current** update set. Changes to configuration (forms, rules, scripts, tables) are captured in it.
- **Complete** it when finished. Then move it by retrieving it from the dev instance, or exporting and importing an XML file.
- On the target instance it is **Loaded**, then **Previewed**, then **Committed**.
- **Preview** checks for problems such as a newer local version of the same item, or missing items the update needs. Resolve them before committing.
- **Commit** applies the changes. A committed update set can be **backed out**.
- **Not captured:** most data (records like incidents and users), so move that with imports instead.
- **Update set batches** group related update sets to preview and commit them in order.
- **Default update set** exists for each application scope if you have not picked another. Choose the right one before you start.
NOTE: Update sets move configuration, not data. Preview before commit.

## [d6-scripting] domain d6: Scripting in ServiceNow
- The scripting language is **JavaScript**.
- **Server-side:** business rules, script includes, scheduled jobs. Runs on the instance.
- **Client-side:** client scripts and UI policy scripts. Runs in the browser.
- **GlideRecord:** server class to query and change records, for example to find incidents and read fields.
- **GlideSystem (gs):** server helper with methods such as gs.getUserID() and gs.info() for logging.
- **Script include:** reusable server-side JavaScript that other scripts can call.
- **GlideAjax:** lets a client script call a server script include.
- **Scoped vs global:** scoped apps have their own namespace and use scoped APIs.
- **Scripts - Background:** an admin tool to run server script for testing. Use with great care.
NOTE: Know where it runs. Business rule = server. Client script = browser. Script include = server, reusable.

# CHEAT SHEETS
## d1 Platform and navigation (7%)
- Instance = one customer's own copy of the platform. Typical set: dev, test, prod.
- One platform, one data model, many applications.
- Next Experience Unified Navigation: All menu / application navigator, favorites, history, global search, banner.
- **incident.list** opens the list. **incident.do** opens a new form.
- Profile menu: preferences, **elevate role**, **impersonate user**.
- Workspaces are focused screens for fulfillers.
## d2 Instance configuration (10%)
- **Application Manager**: install, update, uninstall apps (including Store apps).
- **Plugins** are optional features an admin activates. Needs the admin role.
- **Scoped** app has its own namespace (x_). **Global** is shared.
- System properties change platform behavior. Branding and themes are admin settings.
- Personalize = just me. Customize = everyone.
- UIs: platform UI and workspaces for fulfillers. Portal / Employee Center for end users.
## d3 Collaboration (20%)
- List = many records. Form = one record. Filters never delete data.
- Tags label records. Related lists show connected records.
- **Form Layout** / **Form Designer** (admin). **Personalize** (user).
- Template fills values. **Save** stays. **Submit** / **Update** returns to the list.
- Task table: parent of incident, problem, change. Work notes internal, additional comments for customer.
- **Assignment rule** sets who. **Data lookup rule** sets values. **SLA** tracks time. **Approval** waits for a decision.
- VTB: flexible (real records) vs freeform (own cards).
- Report = one chart. Dashboard = page of visuals. Performance Analytics = trends.
- Notification: when to send, who will receive, what it will contain. Event can trigger it. Check the email log.
## d4 Self service and automation (20%)
- Knowledge: knowledge base, article workflow, **user criteria** (read and contribute), feedback, versions.
- Catalog: item, variables, variable set, **record producer** (makes a record), **order guide** (many items).
- Order creates: **Request, then RITM, then catalog task**.
- **Workflow Studio** (formerly Flow Designer): flow = trigger + actions + flow logic. Subflow = no trigger, inputs and outputs.
- Actions are reusable. Spokes bundle actions. Data pills pass values. Test, then publish.
- Record triggers do not fire for update set or XML import changes.
- Virtual Agent: topics, topic blocks, NLU, channels, live agent handoff.
## d5 Database and security (30%)
- Table, field, record. **sys_id** is unique. Task is parent of incident, problem, change.
- Dictionary holds field definitions. Reference fields hold a sys_id.
- Custom tables: u_ (global) or x_ (scoped).
- **ACL order**: table ACLs, then field ACLs. Deny-Unless before Allow-If. Role + condition + script must all pass.
- Field match order: table.field, parent.field, *.field, table.*, parent.*, *.*.
- Groups give roles to members. Role containment passes roles down. security_admin is elevated.
- **Import**: data source, load, import set table (staging), transform map, target table. **Coalesce** matches, then update or insert.
- CMDB = CIs and relationships. CMDB Health = completeness, correctness, compliance. CSDM = standard structure.
- Shared responsibility: ServiceNow secures platform and infrastructure. Customer secures access, config, patching.
## d6 Data migration and integration (13%)
- **UI policy**: browser, no code. **Client script**: browser, code (onLoad, onChange, onSubmit, onCellEdit). **Data policy**: server, also for imports.
- **Business rule**: server. Before (change before save), after (react after save), async (background), display (on load).
- **current** and **previous** objects. Avoid current.update().
- **Update sets**: configuration only, not most data. Dev: In progress, Complete. Target: Loaded, Previewed, Committed.
- Preview, fix collisions and missing items, then commit. Committed sets can be backed out.
- JavaScript everywhere. **GlideRecord** and **gs** are server-side. **GlideAjax** calls a script include.
# FLASHCARDS
d1 | Instance | One customer's own running copy of the ServiceNow platform, with its own database and URL.
d1 | Dev, test, prod | The usual instances. Build in dev, test, then move to production.
d1 | Application navigator | The Unified Navigation list of applications and modules. Has a filter box, favorites and history.
d1 | incident.list | Typed in the navigator filter, opens the incident list. incident.do opens a new form.
d1 | Elevate roles | Gain a higher role such as security_admin for a session when you have permission.
d1 | Impersonate user | Test what another user sees. Needs the right to do so.
d1 | Global search | The search box in the banner that searches across records and knowledge.
d1 | Workspace | A focused work screen for fulfillers, opened from the menu.
d2 | Application Manager | Where admins see, install and update apps, including those from the Store.
d2 | Plugin | An optional platform feature an admin activates.
d2 | Scoped application | An app with its own namespace (x_). Its tables and scripts are kept apart from other apps.
d2 | System property | A named setting an admin changes to alter platform behavior.
d2 | Personalize vs customize | Personalize changes your own view. Customize is an admin change for everyone.
d2 | Service Portal / Employee Center | Self-service sites for end users, built from widgets and pages.
d3 | Filter breadcrumbs | Show active filter conditions above a list. Click one to back out.
d3 | Tag | A label on records to find or group them later.
d3 | Related list | A list of records connected to the record on the form.
d3 | Form section | A tab or group of fields on a form.
d3 | Form Layout | Admin tool to choose fields and their order on a form view.
d3 | Form Designer | Drag-and-drop editor for form fields, sections and related lists.
d3 | Template | Saved field values that fill a form with one click.
d3 | Save vs Submit | Save stays on the form. Submit (new) or Update (existing) returns to the list.
d3 | Form view | A different layout of the same form for a different audience.
d3 | UI action | A button, link or menu item that runs a script on a form or list.
d3 | Task table | Parent of incident, problem and change. Provides number, state, assigned to and more.
d3 | Work notes vs additional comments | Work notes are internal. Additional comments are visible to the customer.
d3 | SLA | Tracks time against a service target. Starts, pauses and stops on conditions.
d3 | Assignment rule | Automatically sets the assignment group or person when conditions match.
d3 | Data lookup rule | Sets field values from a lookup table, for example priority from impact and urgency.
d3 | Visual Task Board | A kanban-style board of cards in lanes. Flexible boards use real records. Freeform boards use your own cards.
d3 | Report vs dashboard | A report is one chart or list. A dashboard is a page of visualizations.
d3 | Performance Analytics | Tracks metrics over time to show trends. Needs a license.
d3 | Notification: when, who, what | The three parts: when to send, who will receive, what it will contain.
d3 | Event | A named signal. A notification can send when an event is fired.
d3 | Email logs | Show sent and received emails. First place to look when a notification fails.
d3 | Inbound email action | A rule that turns an incoming email into a record or update.
d4 | Knowledge base | A container of articles with an owner and managers.
d4 | User criteria | Controls who can read and who can contribute to knowledge or catalog items.
d4 | Knowledge article workflow | Draft, review, then published. Readers see the published version.
d4 | Knowledge block | Reusable content that many articles can include.
d4 | Catalog item | One thing a user can order from the Service Catalog.
d4 | Variable set | A reusable group of variables shared across catalog items.
d4 | Record producer | A catalog form that creates a record in a table, such as an incident.
d4 | Order guide | Several items ordered together as one request.
d4 | Request, RITM, catalog task | Request is the order. RITM is one item. Catalog task is the work to fulfill it.
d4 | Catalog client script | Changes behavior of variables on an order form in the browser.
d4 | Workflow Studio | Low-code automation builder, formerly Flow Designer. Replaces the Workflow Editor.
d4 | Flow | A trigger plus a sequence of actions and flow logic.
d4 | Subflow | Reusable steps with inputs and outputs and no trigger.
d4 | Action | A reusable operation in a flow, such as Create Record or Send Email.
d4 | Trigger | What starts a flow: record change, schedule or application event.
d4 | Data pill | A value from an earlier flow step, used in a later step.
d4 | Spoke | A pack of actions for an app or system, such as Slack.
d4 | Flow role | Grants a flow extra access without giving those roles to the user.
d4 | Virtual Agent topic | A conversation flow built for one goal.
d4 | NLU | Natural language understanding. Helps the bot match what a user types to a topic.
d5 | Table, field, record | A table holds records (rows). A field (column) is one data item.
d5 | sys_id | Unique 32-character ID of a record.
d5 | Table extension | A child table inherits the parent's fields. Incident extends task.
d5 | Dictionary | Holds the definition of each field. A child table can override attributes.
d5 | Reference field | Stores the sys_id of a record in another table and shows its display value.
d5 | Display value | The one field per table that shows as the record's name in references.
d5 | Custom table prefix | u_ in the global scope, or x_ plus scope in a scoped app.
d5 | Schema map | A diagram of a table and its relationships.
d5 | Role containment | A role that contains other roles gives them too.
d5 | Group roles | Roles given to a group are inherited by its members.
d5 | security_admin | A role needed to manage ACLs. Admins elevate to it.
d5 | ACL | Access control rule. Secures create, read, write or delete on a table, record or field.
d5 | Allow-If vs Deny-Unless | Allow-If grants when requirements pass. Deny-Unless denies unless they pass. Deny-Unless is evaluated first.
d5 | ACL requirements | Role (empty passes), condition and script must all pass.
d5 | Table ACL then field ACL | A user must pass the table ACL, then the field ACL.
d5 | Field ACL match order | table.field, parent.field, *.field, table.*, parent.*, *.*.
d5 | Admin overrides | ACL option that lets the admin role pass that rule.
d5 | Security Center | Shows instance security posture with dashboards and recommendations.
d5 | Shared responsibility | ServiceNow secures the platform and infrastructure. The customer secures access, configuration and patching.
d5 | Data source | Where imported data comes from: a file, JDBC or REST.
d5 | Import set table | A staging table that holds raw imported rows.
d5 | Transform map | Maps source fields in an import set to target table fields.
d5 | Field map | One link from a source field to a target field.
d5 | Coalesce | A field used to match existing records. Match updates, no match inserts.
d5 | Transform script onBefore | Runs at the start of a row transform, after coalesce decides insert or update.
d5 | Scheduled import | Runs a data source and transform on a schedule.
d5 | CI | Configuration item. A thing the CMDB tracks, such as a server or app.
d5 | CMDB | The database of CIs and their relationships.
d5 | CI relationship | Shows how CIs depend on each other. Used for impact analysis.
d5 | CMDB Health | Checks CMDB data quality: completeness, correctness, compliance.
d5 | Identification and reconciliation | Prevents duplicate CIs and decides which source wins.
d5 | CSDM | Common Service Data Model. Standard structure for CMDB data and services.
d5 | Discovery | Finds devices and software on the network and adds them to the CMDB.
d6 | UI policy | Browser rules that make fields mandatory, read-only or visible.
d6 | Reverse if false | Undo UI policy actions when the condition stops being true.
d6 | Data policy | Server-side rule that also applies to imports and web services.
d6 | Client script types | onLoad, onChange, onSubmit, onCellEdit.
d6 | Business rule | Server-side script that runs on display, insert, update, delete or query.
d6 | Before vs after rule | Before runs before saving and can change values. After runs after saving.
d6 | Async rule | Runs in the background after saving.
d6 | current and previous | current is the record now. previous holds the values before the change.
d6 | Update set | A package of configuration changes you move between instances.
d6 | Update set states | Dev: In progress, Complete. Target: Loaded, Previewed, Committed.
d6 | Preview | Checks a retrieved update set for problems before commit.
d6 | Back out | Reverse a committed update set.
d6 | Update set limits | Moves configuration, not most data records.
d6 | GlideRecord | Server class to query and update records.
d6 | gs | GlideSystem, server helper for logging, user info and more.
d6 | Script include | Reusable server-side JavaScript.
d6 | GlideAjax | Lets a client script call a server script include.
d6 | Scripting language | JavaScript, on both server and client.
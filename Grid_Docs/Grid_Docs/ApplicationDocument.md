# GA-Grid
## Functional Flow & Roles Documentation

This document serves as the master functional specification and workflow guide for the **GA-Grid** application. It outlines the application's central theme, user roles, feature scopes, and core interaction sequences.

---

## 1. Application Central Theme

**GA-Grid** is an enterprise-grade **Digital Operations and Support Management System** designed to facilitate operations between clients and a technical execution team. The application streamlines:
1. **Service Plan Subscriptions**: Hosting, website maintenance, custom software development, and bundled (combo) service packages.
2. **Workspace Governance**: Environment provisioning, SPOC (Single Point of Contact) and team member assignments, and document sharing.
3. **Structured Task & Ticket Management**: Task creation, collaborative scoping, multi-role cost/time estimation, and verification workflows.
4. **Interactive Communication**: Encrypted task tracking, Slack-like workspace messaging (with/without client access), file attachments, and message reactions.
5. **Grievance Resolution**: Direct SLA-tracked support tickets for clients to raise issues (technical, billing, delays) directly to operations managers.
6. **Automated Monthly SLA Reports**: Auto-generated maintenance reports summarizing service uptime, completed tasks, and backups, featuring a multi-stage staff-to-manager escalation approval pipeline.

---

## 1.5. Repository Directory Structures

The GA-Grid platform is structured as a multi-repository ecosystem comprised of the Django Backend (`Digital_Operations_BE`), the Vite React Frontend (`Digital_Operations_FE`), and the FastAPI AI Resource Allocation Service (`Agent-service`). Below are the primary file trees mapping the directories:

### 🐍 Django Backend (`Digital_Operations_BE`)
```text
Digital_Operations_BE/
├── Backend_DO/             # Django project configuration folder
│   ├── settings.py         # Global backend configurations (DB, Celery, Channels, etc.)
│   ├── urls.py             # Root URL routing configurations
│   ├── asgi.py             # ASGI interface configuration for WebSockets
│   └── ws_urls.py          # WebSocket URL routing definitions
├── dob/                    # Main Django Application
│   ├── migrations/         # Database migration files
│   ├── services/           # Service layer for external operations (e.g. AI microservice client)
│   ├── templates/          # Email and HTML templates (e.g., Monthly Report emails)
│   ├── api_docs/           # Static API documents and templates
│   ├── admin.py            # Django admin portal configurations
│   ├── analytics_views.py  # Views for TL performance scoring matrices and analytics
│   ├── bulk_import_views.py # Spreadsheet-based bulk client onboarding views
│   ├── consumers.py        # WebSockets consumer for chat routing and presence states
│   ├── external_views.py   # Encrypted POST/GET routes for outside application ticketing
│   ├── microviews.py       # Inter-service APIs (e.g. AI assignment callback view)
│   ├── models.py           # Database schemas (CustomUser, Workspace, Task, TaskAssignment, etc.)
│   ├── serializers.py      # DRF serializers (encodes/decodes models to JSON)
│   ├── tasks.py            # Asynchronous background workers (monthly reports, SLA checker, beat)
│   ├── urls.py             # REST API endpoint route mappings
│   ├── utils.py            # Common helpers (e.g., date formatting, profile verifications)
│   └── views.py            # Main application controllers (Workspaces, Tasks, Estimates, QA)
├── docs/                   # Documentation folder
│   ├── FLOW_DOCUMENTATION.md
│   ├── FLOW_DOCUMENTATION.pdf
│   └── MONTHLY_REPORT_GUIDE.md
├── venv/                   # Python virtual environment (ignored in git)
├── manage.py               # Django CLI management executable
└── requirements.txt        # Python dependency specification
```

### ⚛️ Vite React Frontend (`Digital_Operations_FE`)
```text
Digital_Operations_FE/
├── public/                 # Static assets (icons, SVGs, manifest, PWA assets)
├── src/                    # Source code directory
│   ├── assets/             # Images, styles, and graphic assets
│   ├── components/         # Reusable global UI elements (Layout, Navbar, Sidebar)
│   ├── config/             # Environment configurations
│   ├── hooks/              # Custom React Hooks (Auth status, WebPush registration)
│   ├── pages/              # Screen components grouped by role and feature
│   │   ├── Authentication/ # Login, registration, and user session components
│   │   ├── Client/         # Client views (Dashboard, Plan Details, Grievance center)
│   │   ├── Manager/        # Manager dashboard (Workspace activation, user lists, bulk imports)
│   │   ├── TeamLead/       # TL pages (Task assign, scope reviews, analytics tables)
│   │   ├── Staff/          # Developer/Staff views (My Tasks, status checkers, estimations)
│   │   ├── Accountant/     # Accountant panel (Inactive)
│   │   ├── common/         # Shared page panels (Workspace details, document previews)
│   │   ├── chat/           # Chat UI assets
│   │   └── ChatWindow.jsx  # Main real-time WebSocket communication interface
│   ├── utils/              # Client side helper utilities
│   ├── App.jsx             # Main application layout, route controller, and state router
│   ├── index.css           # Global custom styling sheet
│   └── main.jsx            # React root element mounting script
├── index.html              # Frontend layout template
├── vite.config.js          # Vite build and server settings
├── tailwind.config.js      # Tailwind CSS spacing and theme system
├── capacitor.config.ts     # Capacitor wrapper settings (PWA to Android compilation)
└── package.json            # Node.js project manifest & dependencies
```

---

## 2. User Roles & Detailed Scopes

The system enforces role-based access control (RBAC) across five active/configured database roles (`ROLE_CHOICES` in `CustomUser`), where the **Team Lead** role can be assigned extra workspace-specific responsibilities:

```
                              ┌──────────────────┐
                              │  Manager (Admin) │ (ROLE_MANAGER - Governs system)
                              └────────┬─────────┘
                                       │
                              ┌────────▼─────────┘
                              │    Team Lead     │ (ROLE_TEAM_LEAD - Coordinates & assigns)
                              └────────┬─────────┘
                                       │
         ┌─────────────────────────────┼─────────────────────────────┐
         ▼                             ▼                             ▼
 ┌───────────────┐             ┌───────────────┐             ┌───────────────┐
 │  Standard TL  │             │   SPOC Duty   │             │   H&D Duty    │
 │ (Manages staff│             │ (Extra Work:  │             │ (Extra Work:  │
 │  & approvals) │             │ audits reports│             │ tracks SSL/   │
 └───────┬───────┘             │  & comments)  │             │ domain alerts)│
         │                     └───────────────┘             └───────────────┘
         ▼
 ┌───────────────┐
 │  Team Member  │ (ROLE_TEAM_MEMBER - Technical execution: Developer, QA, Designer)
 └───────────────┘

 ─────────────────────────────────────────────────────────────────────────────
  External Roles:                             Inactive Roles:
  ┌───────────────┐                           ┌───────────────┐
  │    Client     │ (ROLE_CLIENT)             │  Accountant   │ (ROLE_ACCOUNTANT)
  └───────────────┘                           └───────────────┘
```

> [!NOTE]
> The **Accountant** role is configured in the database but is **currently NOT in use**. Financial auditing and payment approval duties are managed directly by the **Manager** role.

### 👤 1. Client (`ROLE_CLIENT`)
The primary external consumer of the GA-Grid platform.
* **Subscription Management**: Subscribes to hosting, maintenance, or custom development plans. Initiates payment requests or plan cancellations.
* **Workspace Monitoring**: Views active workspaces assigned to their company.
* **Task Creation**: Creates support tickets or requests custom tasks in their workspaces.
* **Estimation Approval**: Approves or rejects cost/hour estimates provided by the technical team.
* **Feedback & Grievances**: Submits grievances when SLA breaches, technical bugs, or billing issues arise.
* **Reports**: Reads and downloads the monthly PDF maintenance reports sent by the managers.

### 👤 2. Manager (`ROLE_MANAGER`)
System administrators overseeing global business operations.
* **Client Onboarding**: Reviews and activates newly purchased client workspaces.
* **Financial Oversight**: Approves overridden plan pricing, custom development quotes, and plan request states. Also handles transaction/payment approvals while the Accountant role is inactive.
* **Ticket Governance**: Directly handles client grievances, allocating appropriate staff or managers to resolve them.
* **Report Delivery**: Conducts final review of monthly maintenance reports and triggers email delivery to the client.

### 👤 3. Team Lead (TL) (`ROLE_TEAM_LEAD`)
Internal coordinators and managers of staff execution teams. By default, a Team Lead manages task allocation and estimate reviews, but they can be assigned the following extra roles/responsibilities on specific workspaces:
* **Standard TL Duties**: Assigns staff members to workspaces/tasks, reviews time estimations, and performs QA verification on task completion.
* **SPOC (Single Point of Contact) Duty (Extra Work)**: When assigned to a workspace, the TL acts as the client-facing representative. They receive the initial automated draft of the Monthly Maintenance Report, review details, input completion remarks/comments, and route it back for manager approval.
* **H&D Maintenance Duty (Extra Work)**: When assigned to a workspace, the TL acts as the hosting and domain administrator. They receive automated email alerts when workspace domains or SSL certificates are near expiration and configure renewal setups.

### 👤 4. Team Member / Staff (`ROLE_TEAM_MEMBER`)
Internal technical execution resources (Developers, QA Testers, Designers, Content Writers, Data Analysts) assigned to tasks.
* **Task Queue**: Views assigned development or maintenance task items.
* **Time Estimations**: Estimates execution time and scope for specific roles requested on a task.
* **Task Updates**: Updates task progression statuses (backlog, in-progress, code-review, completed).
* **Workspace Documents**: Uploads documents and files needed for client workspaces.

### 👤 5. Accountant (`ROLE_ACCOUNTANT` - INACTIVE)
The financial auditing authority (configured but currently disabled).
* **Transaction Monitoring**: Tracks all transaction logs and plan purchase receipts (delegated to Manager).
* **Payment Approvals**: Marks manual bank transfer receipts and online payment intents as verified/approved (delegated to Manager).

---

## 3. Core System Workflows

The application's workflows are logically grouped into five core areas following a client's lifecycle: from initial onboarding and workspace provisioning, to daily execution, real-time collaboration, automated SLA monitoring, and finally integrations and analytics.

---

### 📦 Group 1: Onboarding & Workspace Provisioning

#### A. Subscription & Workspace Activation Flow
When a client begins onboarding, the system displays the available **Hosting** and **Maintenance** plans. The data collected during subscription depends on the selected plan type to ensure proper SLA alert tracking:

* **If Hosting Plan is selected**: The onboarding form collects the client's **Domain details**, **Domain Expiry date**, and **SSL details**. This data is required by the backend to schedule automated email reminders before domain and SSL certificates expire.
* **If Maintenance Plan is selected**: The onboarding form collects both the **Domain details** and the **Hosting details** (since the development team will need hosting/server credentials to execute site maintenance).

```mermaid
sequenceDiagram
    autonumber
    actor Client
    actor Manager
    participant DB as Database

    alt Hosting Plan Selected
        Client->>FE: Fills form (Domain details, Expiry dates, SSL details)
    else Maintenance Plan Selected
        Client->>FE: Fills form (Domain details & Hosting server credentials)
    end
    Client->>FE: Submits purchase
    FE->>BE: Creates plan purchase record
    BE->>Manager: Sends notification ("New client onboarded, need to create workspace")
    Manager->>FE: Creates workspace and assigns SPOC, H&D, and Staff members
    FE->>BE: Saves workspace configuration
    BE->>DB: Stores workspace details and role assignments
    Note over BE,DB: If Maintenance Plan: Converted Predefined Tasks created & AI assigned
    BE->>Client: Enables workspace visibility on Client Dashboard
    Client->>FE: Views workspace on Dashboard and initiates task requests
```

1. **Plan Selection & Form Input**: The Client selects a plan:
   * **Hosting Plan**: Collects Domain details, Domain Expiry, and SSL details in the form to configure automated renewal reminders.
   * **Maintenance Plan**: Collects Domain and Hosting credentials in the form for technical team access.
2. **Purchase & Order Creation**: The Client completes the checkout process, creating the payment/plan record.
3. **Onboarding Alert**: The Manager automatically receives a notification that a new client has onboarded and a workspace needs to be provisioned.
4. **Workspace Provisioning**: The Manager creates the workspace environment and assigns:
   * A **SPOC** (client user with extra coordination workload).
   * **H&D** (Hosting & Domain details).
   * **Staff Members** (assigned technical team).
5. **Predefined Tasks Initialization (Maintenance Plans only)**: On workspace activation, the backend automatically converts any template-defined tasks (`PredefinedMaintenanceTask`) associated with the Maintenance Plan into active `Task` objects. These tasks are then automatically matched and assigned to staff via the AI assignment service (see [Predefined Maintenance Tasks & Auto-Generation Flow](#c-predefined-maintenance-tasks--auto-generation-flow) for details).
6. **Dashboard Activation**: The Workspace is saved, and is immediately made visible on the Client Dashboard.
7. **Task Creation**: Through this workspace, the Client can create custom requests and task tickets.

---

#### B. Manager Bulk Client Import & Onboarding
To facilitate seamless onboarding for enterprise clients:
* **Bulk Client Import**: Managers can upload spreadsheets via the `BulkImportClientsAPIView` (`/api/users/clients/bulk-import/`) to register multiple client accounts, workspace profiles, and billing rules simultaneously.
* **Onboarding Emails**: Once imported, managers can trigger bulk welcome emails with automated credentials and login links to onboard all newly added clients in a single action.

---

#### C. Predefined Maintenance Tasks & Auto-Generation Flow
To ensure consistent support quality, workspaces subscribed to a **Maintenance Plan** have standard and recurring tasks automatically created and assigned via a dedicated predefinition engine:

##### 1. What are Predefined Maintenance Tasks?
These are templates configured in the backend database (managed through the `PredefinedMaintenanceTask` model) associated with specific `MaintenancePlans`. Each template defines:
* **Scope details**: Title, Description, Priority, and Severity.
* **Requirements**: Roles needed (e.g., developer, QA tester) and estimated hours required per role.
* **Recurring properties**: Whether the task is recurring (`is_recurring = True`) and its frequency (`twice_monthly`, `monthly`, or `weekly`).

##### 2. Trigger Path 1: Creation at Workspace Activation (On-Demand)
When a Manager activates a new client workspace:
* If the workspace is linked to a **Maintenance Plan**, the backend immediately queries all `PredefinedMaintenanceTask` templates associated with that plan.
* For each template, the system creates a concrete `Task` instance in the database.
* The system pre-fills fields (`title`, `description`, `priority`, `Severity`, `required_roles`, `role_estimations`), sets a default due date (7 days from activation), and marks the status as `in_scope`, `task_status` as `approved`, and `current_status` as `pending`.
* Finally, it triggers `send_workspace_tasks_to_ai` (via a Celery task) to automatically match and assign staff members to the new tasks.

##### 3. Trigger Path 2: Scheduled Generation (Recurring Celery Beat)
A daily Celery Beat background task, `generate_recurring_tasks`, runs to scan all active workspaces with a `MaintenancePlans` subscription:
* It looks up all templates marked as `is_recurring = True`.
* It evaluates the current day and generates the tasks based on the specified frequency:
  * **Twice Monthly (`twice_monthly`)**: Evaluated on the **1st** and **15th** of each month.
    * **1st day of the month**: Generates the task with the suffix `"- [Month] (1st Half)"` and sets the deadline to the **15th** of the month.
    * **15th day of the month**: Generates the task with the suffix `"- [Month] (2nd Half)"` and sets the deadline to the **last day** of the month.
  * **Monthly (`monthly`)**: Evaluated on the **1st** of each month. Generates the task with the suffix `"- [Month]"` and sets the deadline to the **last day** of the month.
  * **Weekly (`weekly`)**: Evaluated every **Monday**. Generates the task with the suffix `"- Week of [Date]"` and sets the deadline to the **following Sunday**.
* Before creating any task, the system performs a duplication check (by matching the workspace, title, and date suffix) to prevent duplicate runs.
* Once created, it calls `send_workspace_tasks_to_ai` to automatically trigger the AI assignment engine for staff matching.
---

### ⚙️ Group 2: Task Execution, QA & Grievances

#### D. Public Ticket FAB & Guest Support Flow
To lower the friction for raising urgent issues, the system features a **Public Ticket FAB (Floating Action Button)** enabling both authenticated clients and unauthenticated visitors to raise tickets:
* **Target Workspace**: Tickets are routed to the `GAGrid` system workspace. If not found, they fall back to the first system workspace registered in the database.
* **Visitor Attribution**:
  * **Authenticated Users**: The ticket is automatically linked to their profile as the creator.
  * **Unauthenticated Guests**: The visitor must supply a `guest_email`. If the email belongs to an existing user in the database, the ticket is linked to that user. Otherwise, it is stored under the `external_user_email` field and is associated with the workspace's default client.
* **Auto-Assignment & Processing**: Upon ticket creation, the system triggers the AI auto-assignment flow, matching appropriate developers and generating necessary audits and notifications. Support for multi-file attachments (saved under `TaskAttachment`) is fully integrated.

---

#### E. Task Lifecycle & AI Estimation Flow
When a Client creates a task request, the system runs it through a backend classification and assignment workflow powered by an AI engine and a dedicated assignment microservice:

> [!NOTE]
> The **Assignment Service (Microservice)** is a standalone FastAPI service documented in [README.md](../../Agent-service/README.md). It orchestrates workforce routing via CrewAI (powered by Gemini) and applies dynamic multipliers for priority, severity, and experience to calculate task effort hours. A deterministic fallback routing algorithm is automatically invoked if the LLM endpoint is unreachable.

```mermaid
sequenceDiagram
    autonumber
    actor Client
    actor SPOC
    actor Manager
    participant AI as AI Engine (Backend)
    participant Micro as Assignment Service (Microservice)

    Client->>FE: Creates Task Request
    FE->>BE: Submits Task Details
    BE->>AI: Analyzes scope (Classification Engine)

    alt Task is Classified as IN-SCOPE
        AI->>BE: Returns "In-Scope" Status
        BE->>Micro: Requests Auto-Assignment
        Micro->>BE: Assigns suitable staff members and approvers
        BE->>SPOC: Notifies: "New Client Request"
        SPOC->>FE: Views request on SPOC Dashboard
        note over SPOC: Reviews AI-assigned members (can edit or leave as-is)
        SPOC->>BE: Confirms assignment & executes task
    else Task is Classified as OUT-OF-SCOPE
        AI->>BE: Returns "Out-of-Scope" Status
        BE->>Client: Shows popup: "Estimation required (Task is Out-of-Scope)"
        
        alt Client declines estimate
            Client->>FE: Cancels request (Flow ends)
        else Client requests estimate
            Client->>FE: Clicks "Request Estimate"
            FE->>Micro: Triggers member assignment in backend
            Micro->>BE: Assigns staff for estimation scoping
            BE->>SPOC: Notifies: "New Out-of-Scope Request"
            SPOC->>FE: Reviews request & Raises to Manager
            Manager->>FE: Reviews details, edits estimate if required, sends quote
            Manager->>Client: Submits Estimate to Client
            
            alt Client Rejects
                Client->>FE: Declines quote (Flow ends)
            else Client Accepts & Pays
                Client->>FE: Approves quote & completes payment
                BE->>Manager: Notifies: "Payment Received for Out-of-Scope Task"
                Manager->>FE: Raises task to SPOC
                SPOC->>BE: Starts task execution
            end
        end
    end
```

##### 1. In-Scope Flow
* **AI Classification**: The AI Engine evaluates the request and marks it as **In-Scope**.
* **Microservice Auto-Assignment**: The **Assignment Service** automatically scans available resources and assigns suitable staff members (developers/testers) and task approvers.
* **SPOC Review**: The SPOC gets a notification. On the SPOC Dashboard, they see the request and the assigned members. The SPOC has the authority to edit the assignments if needed or leave them as-is.
* **Execution**: The task begins execution.

##### 2. Out-of-Scope Flow
* **SLA/Cost Popup**: If the AI classifies the task as **Out-of-Scope**, the client is notified via a frontend popup that this is outside their active plan. It requires an estimation because it will incur additional costs.
* **Estimation Decisions**:
  * If the client cancels, the request is closed.
  * If the client clicks **Request Estimate**:
    1. The backend **Assignment Service** assigns technical members to scope the work.
    2. The **SPOC** receives a notification, reviews the workspace requirements, and **Raises the request to the Manager**.
    3. The **Manager** audits the estimate, makes edits (like adjusting price or hours) if necessary, and sends it to the Client.
    4. The **Client** reviews the manager's quote:
       * **Rejection**: Task is discarded.
       * **Approval**: Client makes the payment.
    5. **Trigger Work**: Upon payment confirmation, the Manager receives an alert and raises the task to the **SPOC**, who begins task execution.

---

#### F. Task Quality Assurance & Approval Chain
Once a staff member completes a task, the system triggers a formal approval and validation process before the work is marked finished:

```mermaid
sequenceDiagram
    autonumber
    actor Staff
    actor Manager as Approver (Manager/TL)
    actor Client
    participant Log as TaskAuditLog (DB)

    Staff->>FE: Marks Task/Assignment as Completed
    FE->>BE: Updates TaskAssignment status to "Review"
    BE->>Log: Writes event: "Task marked for review"
    BE->>Manager: Sends review notification
    Manager->>FE: Audits deliverables (adds comments/revisions)
    
    alt Work Revisions Needed
        Manager->>FE: Rejects assignment with feedback
        BE->>Staff: Re-opens task (status: working)
    else Work Internally Approved
        Manager->>FE: Approves assignment internally
        BE->>Client: Triggers Client Acceptance Request
        
        alt Client Rejects Deliverables
            Client->>FE: Submits rejection with reason
            BE->>Staff: Task re-opened for fix (status: working)
        else Client Approves Deliverables
            Client->>FE: Clicks "Accept Deliverables"
            BE->>DB: Updates Task status to "Completed"
            BE->>Log: Writes event: "Task completed and accepted by client"
        end
    end
```

##### 1. Internal Quality Check
* **Review Request**: When a technical staff member completes their work, they update the `TaskAssignment` status to `review`.
* **Approver Routing**: The system automatically registers a `TaskAssignmentApproval` chain (typically assigned to the **Team Lead** or **Manager**).
* **Feedback Loops**: Approvers can post verification comments (`TaskAssignmentApprovalComment`). If the deliverables are insufficient, they trigger a revision cycle, shifting the task back to `working` status.

##### 2. Client Sign-Off & Acceptance
* **Client Verification**: Once the internal team approves the deliverables, the task's `client_acceptance_status` shifts to `pending`.
* **Rejection Handle**: The Client can reject the work on their dashboard, inputting a `rejection_reason` which resets the task back to `working` status for fixes.
* **Final Closure**: If the Client accepts, the task status is marked as `completed` and the workflow ends.

##### 3. Audit Traceability
* Every transition (e.g. from `working` to `review`, approvals, rejections, and final completion) writes a record into the `TaskAuditLog` (capturing actor, timestamps, `old_value`, and `new_value`) for transparency and SLA compliance checking.

---

#### G. Grievance Escalation & Resolution Flow
Clients have a dedicated channel to complain about billing issues, delays, or bugs, bypassing normal staff channels:

```mermaid
sequenceDiagram
    autonumber
    actor Client
    actor Manager
    participant DB as Database

    Client->>FE: Files Grievance (Category: Billing/Delay/Technical, Priority: High)
    BE->>Manager: Notifies Manager team of incoming grievance
    Manager->>FE: Claims Grievance & assigns self as assigned_manager
    BE->>Client: Notifies Client that Manager has initiated investigation
    
    loop Discussion
        Manager->>FE: Post Comment / Attachment
        Client->>FE: Post Comment / Reply
    end

    Manager->>FE: Mark Grievance as Resolved
    BE->>Client: Sends confirmation email
    Client->>FE: Accept Resolution -> Status: Closed
```

---

### 💬 Group 3: Real-Time Communication

#### H. Chat & Collaboration Engine
The application includes a real-time messaging workspace connecting clients, managers, and assigned technical staff through a persistent WebSocket communication layer:

```mermaid
sequenceDiagram
    autonumber
    actor Sender
    actor Recipient
    participant WS as WebSocket Consumer (BE)
    participant DB as Database

    Sender->>FE: Starts typing message
    FE->>WS: Sends event ("type": "typing", "is_typing": true)
    WS->>WS: Adds user to in-memory TYPING_STATE
    WS->>Recipient: Broadcasts typing overview update
    Sender->>FE: Submits text message
    FE->>WS: Sends event ("message": "...", "reply_to": id, "tasks": [...])
    WS->>DB: Stores Message with attachments / thread replies
    WS->>Recipient: Broadcasts new message payload
    Recipient->>FE: Opens chat window
    FE->>WS: Sends event ("type": "seen_all")
    WS->>DB: Performs bulk read status update (read_by relations)
    WS->>Sender: Broadcasts seen status update
```

##### 1. Real-time Messaging & Threading
* **Group Communication**: Messages are routed via room channels matching the active `ChatGroup` ID (e.g. `ws/chat/<group_id>/`).
* **Thread Replies**: Supports direct threading where child messages point to a parent message via a `reply_to` reference.

##### 2. Presence & Typing Indicators
* **Activity Tracking**: When a user types, a `typing` event registers their username in a temporary in-memory list (`TYPING_STATE`).
* **Sidebar Counts**: A dedicated `GlobalChatConsumer` pushes notifications and unread badges to the sidebar across workspaces in real-time.

##### 3. Seen Receipts (Read Receipts)
* When a recipient opens the chat interface, the frontend sends a `seen_all` message.
* The backend bulk-flags all unread group messages as read by the user in the database, and immediately broadcasts a `chat.seen` receipt update back to the sender.

##### 4. Message Reactions & Editing
* **Reactions**: Users can react to messages using emojis (stored in the `Reaction` model and broadcasted to all active group members).
* **Edits**: Users can edit their messages, subject to two backend validation rules:
  1. The user must be the original sender.
  2. The edit must happen within a **30-minute window** from creation. Edited messages are flagged with `is_edited = True`.

##### 5. Context Linkings (Tasks & Assignments)
* **Linked Tasks**: Message payloads support carrying references to specific `task_ids` to link discussions directly to tickets.
* **Topic Assignments**: Messages can explicitly target a team member (`assigned_to`) to delegate responsibilities during active chats.

##### 6. File & Media Attachments
* **Attachments**: Users can send files (images, PDFs, documents) in chat rooms. Uploaded files are handled via the `MsgAttachment` model, which stores the file path in `messages/files/` and classifies the attachment type (e.g. `image`, `doc`, `pdf`, `other`). File details are serialized and sent dynamically to all recipients.

##### 7. Chat Group Types & Creation Flow
The application supports four types of chat groups (represented by `group_type` in the database, with corresponding `grptype` mappings on the frontend):

* **Group A: Client-Facing Chat / Workspace Chat**
  * **Database Flag**: `group_type = "without_client"` (Frontend `grptype`: `"Workspace"`)
  * **Group Name**: Identical to the workspace name (e.g., *"Workspace Name"*).
  * **Members**: Client + SPOC + H&D Contact + Manager + Assigned Staff.
  * **Purpose**: Used for direct communication, support request discussions, and official project updates visible to the client.
  * **Creation**: Automatically provisioned upon workspace activation.

* **Group B: Team-Only Chat / Work Group Chat (Internal)**
  * **Database Flag**: `group_type = "with_client"` (Frontend `grptype`: `"Work grp"`)
  * **Group Name**: Named with a "Team" suffix (e.g., *"Workspace Name Team"*).
  * **Members**: SPOC + H&D Contact + Manager + Assigned Staff (The **Client is strictly excluded**).
  * **Purpose**: Used by the technical execution team for internal collaboration, troubleshooting, and scoping estimates before publishing quotes to the client.
  * **Creation**: Automatically provisioned upon workspace activation.

* **Group C: Internal Team Chat**
  * **Database Flag**: `group_type = "internal_team"` (Frontend `grptype`: `"Internal team"`)
  * **Group Name**: Custom name provided by the creator.
  * **Members**: Managers, Team Leads, and Staff (The **Client is strictly excluded**).
  * **Purpose**: General internal communications, department-wide coordination, or topic-based discussions among internal staff members.
  * **Creation**: Manually created by any internal staff or manager in the Chat module.

* **Group D: Personal Chat (Direct Messaging)**
  * **Database Flag**: `group_type = "direct"` (Frontend `grptype`: `"Personal"`)
  * **Group Name**: Formatted as `"Direct Chat: user1, user2"` in the backend, and displays as the recipient's username in the frontend.
  * **Members**: Exactly two users (direct 1-to-1 chat).
  * **Purpose**: Private 1-on-1 conversations between team members or client-manager discussions.
  * **Creation**: Initiated by starting a direct message thread.

```
Workspace Activation Event
          │
          ├───► Create Workspace Record
          │
          ├───► Gathers assigned Staff, SPOC, H&D, Manager, and Client
          │
          ├───► Create ChatGroup "Workspace Name" (group_type="without_client")
          │     └───► Add Client + Team as ChatGroupMembers
          │
          └───► Create ChatGroup "Workspace Name Team" (group_type="with_client")
                └───► Add Team ONLY as ChatGroupMembers (Excludes Client)
```

---

### 🚨 Group 4: Automated SLA Monitoring & Reporting

#### I. Background SLA Monitoring & Push Alert Systems
The system runs background cron tasks (via Celery beat) to proactively monitor expiration events and send push notification updates directly to users:

##### 1. Expiry Scanners & Email Alerts
* **Domain & SSL Scanner**: Daily Celery tasks check all active domains and SSL certificates.
* **Renewal Reminders**: If a domain or SSL certificate has **30 days, 15 days, or less** remaining, the system fires automated warning emails directly to the **Client** and their assigned **Team Lead**.

##### 2. Real-Time Push Alerts (WebPush & FCM)
* **Subscribing Devices**: When users log in, the browser registers their device tokens (`PushSubscription` and `DeviceToken`).
* **Trigger Events**: The system dispatches push notifications immediately when:
  1. A user is **mentioned** using `@username` in a chat message or task comment.
  2. A task assigned to a developer becomes **overdue** relative to its deadline (alerts the developer first, then escalates to the Team Lead and Manager).
  3. A new plan subscription request or payment requires Manager approval.

---

#### J. Monthly Maintenance Reporting Pipeline
The monthly maintenance reporting pipeline utilizes Celery background workers to auto-generate, regenerate, escalate, and deliver SLA reports. It ensures the SPOC gets early draft access, reports are updated with final month-end stats, and strict escalation deadlines push reports through to the client even if reviews are missed.

```mermaid
sequenceDiagram
    autonumber
    participant Celery as Celery Worker
    actor SPOC
    actor Manager
    participant Mail as SMTP Service

    %% Phase 1: Pre-Run Draft Generation
    Note over Celery: 2 Days Before Month End (9:00 AM IST)
    Celery->>BE: Runs generate_monthly_reports_pre_run()
    BE->>BE: Creates MonthlyReport Draft (Status: pending_spoc)
    BE->>SPOC: Emails & Notifies: "New Monthly Report Draft Ready"

    %% Phase 2: Last Day Regeneration
    Note over Celery: Last Day of Month (8:00 PM IST)
    Celery->>BE: Runs regenerate_pending_monthly_reports() / generate_and_send_monthly_reports()
    BE->>BE: Gathers final stats (uptime, tasks) & updates draft
    BE->>SPOC: Notifies: "Monthly Report Regenerated & Updated"

    %% Phase 3: Review & Submission Paths
    alt Path A: SPOC reviews and submits manually
        SPOC->>FE: Logs in, writes comments (spoc_comment) & submits
        SPOC->>BE: Promotes Status to pending_manager
    else Path B: 1st of Month Auto-Push (9:00 AM IST)
        Note over Celery: 1st Day of Next Month (9:00 AM IST)
        Celery->>BE: Runs auto_push_reports_to_manager() (Empty comments)
        BE->>BE: Flags spoc_escalated = True & promotes Status to pending_manager
        BE->>Manager: Notifies Manager: "Report Escalated due to SPOC Timeout"
    else Path C: 1st of Month Auto-Push (9:00 PM IST)
        Note over Celery: 1st Day of Next Month (9:00 PM IST)
        Celery->>BE: Runs push_draft_reports_to_manager() (Draft comments present)
        BE->>BE: Flags spoc_escalated = True & promotes Status to pending_manager
        BE->>Manager: Notifies Manager: "Report Escalated due to SPOC Timeout"
    else Path D: Daily 3:00 PM IST Escalation (Catch-all for older reports)
        Note over Celery: Daily 3:00 PM IST
        Celery->>BE: Runs escalate_spoc_deadline()
        BE->>BE: Flags spoc_escalated = True & promotes Status to pending_manager (excludes current/prev month)
        BE->>Manager: Notifies Manager: "Report Escalated due to SPOC Timeout"
    end

    %% Phase 4: Manager Audit & Client Delivery
    Note over Manager: Review Phase
    alt Manager reviews manually
        Manager->>FE: Audits report details, adds manager_comment & sends
        Manager->>BE: Sets Status to sent
        BE->>Mail: Emails branded HTML Monthly Report to Client (CC SPOC, Manager, Admin)
    else Manager toggles Hold status (On/Off)
        Manager->>FE: Clicks "Toggle Hold" button
        BE->>BE: Sets Status to hold (Stores pre_hold_status) <br>Bypasses all subsequent Celery tasks
        Note over Manager, BE: Toggle off restores pre_hold_status
    else Path E: Overdue Manager Approval (Daily at 8:00 PM IST)
        Note over Celery: Daily 8:00 PM Fallback (Overdue if pending >5 hours)
        Celery->>BE: Runs auto_send_overdue_reports()
        BE->>BE: Sets Status to auto_sent
        BE->>Mail: Auto-emails report directly to Client (CC SPOC, Manager, Admin)
    end
```

##### 1. Early Draft Generation (Pre-Run Phase)
* **Execution Time**: **2 days before the end of the month at 9:00 AM IST** (Triggered by Celery task `generate_monthly_reports_pre_run`).
* **Logic**: Creates a `MonthlyReport` record in **`pending_spoc`** status for all clients with active maintenance plans, compiling initial statistics.
* **Notification**: Sends in-app and email notifications to the assigned SPOC: *"New Monthly Report Draft Ready"*. This gives SPOCs early access to review the draft and start entering comments.

##### 2. Month-End Update & Final Generation
* **Execution Time**: **Last day of each month at 8:00 PM IST** (Triggered by Celery tasks `generate_and_send_monthly_reports` and `regenerate_pending_monthly_reports`).
* **Logic**: 
  * `generate_and_send_monthly_reports`: Creates reports for any clients without existing pre-run drafts. If no SPOC is assigned to a workspace, the report status is advanced directly to `pending_manager` and the Manager is notified immediately.
  * `regenerate_pending_monthly_reports`: Updates existing `pending_spoc` drafts with final month-end stats (website uptime, backup status, completed tasks up to 8:00 PM) and notifies SPOCs that the updated report is ready for final review.

##### 3. SPOC Review & Submission Paths
* **Path A (Manual Submission)**: The SPOC logs into the dashboard, reviews the updated details, adds completion remarks (`spoc_comment`), and manually forwards the report. The status advances to **`pending_manager`**.
* **Path B (Auto-Push 1st of Month — 9:00 AM IST)**: If a report for the previous month is still in `pending_spoc` and the `spoc_comment` is **empty**, Celery task `auto_push_reports_to_manager` automatically flags `spoc_escalated = True`, advances the status to **`pending_manager`**, and notifies the Manager.
* **Path C (Auto-Push 1st of Month — 9:00 PM IST)**: If a report for the previous month is still in `pending_spoc` but the SPOC has **entered draft comments** (`spoc_comment` is not empty) without manually submitting, Celery task `push_draft_reports_to_manager` automatically flags `spoc_escalated = True`, advances the status to **`pending_manager`**, and notifies the Manager.
* **Path D (Daily 3:00 PM IST Escalation)**: As a catch-all safety valve, Celery task `escalate_spoc_deadline` runs daily at 3:00 PM IST and escalates any remaining `pending_spoc` reports created more than 18 hours ago (excluding reports for the current and previous months, which are handled by the 1st of the month auto-push tasks).

##### 4. Manager Review & Client Delivery Paths
* **Path A (Manual Approval)**: The Manager reviews the report, adds final `manager_comment`, and clicks Send. The status becomes **`sent`** and a branded HTML report is emailed to the Client, SPOC, Manager, and admin copy (`ameerpotuganti2@gmail.com`).
* **Path B (Auto-Send Fallback)**: Celery task `auto_send_overdue_reports` runs daily at **8:00 PM IST**. If a report sits in `pending_manager` status and has been updated/escalated more than **5 hours** ago (or has been pending since the previous day), the system automatically compiles and emails the report directly to the Client (CCing the SPOC, Manager, and admin). The status is marked as **`auto_sent`**.

##### 5. Manager Hold Intervention (Bypassing Escalations)
To handle cases where a report requires inspection, corrections, or payment verification before delivery, Managers can toggle the report's hold status:
* **Toggle Mechanism**: Toggling hold status sets the report's status to **`hold`** and archives the original status in the `pre_hold_status` field.
* **Escalation Suspension**: Celery background tasks (`auto_push_reports_to_manager`, `push_draft_reports_to_manager`, `escalate_spoc_deadline`, and `auto_send_overdue_reports`) strictly exclude any report with status `hold`, bypassing all automated escalation and delivery schedules.
* **Unhold Flow**: Toggling hold off restores the report's status back to its saved `pre_hold_status` (or defaults to `pending_manager`), resuming normal escalation schedules.

---

### 🔌 Group 5: Integrations & Performance Analytics

#### K. External Workspace API Integrations
For workspaces designated as system environments, the application supports secure programmatic task and ticket management via external API integrations. This allows external applications to automatically raise support tickets and fetch their statuses without requiring the client to manually purchase a plan in the app.

##### 1. Direct Workspace Creation by Manager (No Plan Required)
Managers can directly provision a workspace for external ticketing via the **Create Workspace** button.
* **Fields Configured**:
  * **Workspace Name**: The name of the workspace/environment.
  * **Description**: Purpose of the integration.
  * **Client**: The associated Client user (ROLE_CLIENT) who owns the external application.
  * **SPOC (Single Point of Contact)**: Designated Team Lead (ROLE_TEAM_LEAD) responsible for ticket routing.
  * **H&D Maintenance**: Staff member assigned for hosting/domain concerns.
  * **Assigned Staff**: The team of developers/QA testers who will execute the incoming tasks.
  * **Is System Workspace (`is_system_workspace = True`)**: A special flag set to `True` which tells the backend to treat this as a system environment, bypassing the requirement for a purchased plan.
  * **Plan ID (`plan_id = None`)**: Left empty/null.

##### 2. Generating API Access Keys & Secret
Once the workspace is created, the Manager configures an `ExternalIntegration` record for it:
* **API Key (`api_key`)**: A cryptographically secure 32-character token (`secrets.token_urlsafe(32)`) generated to authenticate incoming API requests.
* **Encryption Secret (`encryption_secret`)**: A 256-bit symmetric encryption key generated specifically for this integration to encrypt sensitive ticket text.
* **Webhook Configs (`webhook_url`, `webhook_key`)**: Optional parameters to push real-time task status changes back to the client's external application.
* **SPOC Handshake**: Upon saving, the system automatically emails the API Key, integration details, and the technical API documentation to the assigned SPOC.

##### 3. Programmatic Ticket Submission Flow (Outside Application to GA-Grid)
Outside applications submit support tickets via HTTPS requests to `/external/tasks/`.

```mermaid
sequenceDiagram
    autonumber
    actor ExternalApp as External Client App
    participant BE as Django API Gateway
    participant Crypt as Encryption Service
    participant DB as Database
    actor SPOC as Assigned SPOC (Team Lead)
    participant Celery as Celery Worker (AI Engine)

    ExternalApp->>BE: POST /external/tasks/ <br>Header: X-Api-Key <br>Body: title, description, raised_by_id, raised_by_email, attachments
    BE->>DB: Query ExternalIntegration where api_key = X-Api-Key
    DB-->>BE: Return active integration (encryption_secret, workspace)
    Note over BE,Crypt: Encrypt payload to protect client data
    BE->>Crypt: encrypt_content(title, secret) & generate_blind_index(title)
    Crypt-->>BE: Return encrypted_title, encrypted_description, title_blind_index
    BE->>DB: Create Task (title="[ENCRYPTED TICKET]", status="in_scope", task_status="pending", etc.)
    BE->>DB: Create TaskAttachments for file uploads
    BE->>DB: Create Notification for SPOC
    DB-->>SPOC: Push in-app alert & email
    BE->>Celery: Trigger process_external_task_ai.delay(task_id, decrypted_content)
    BE-->>ExternalApp: Return Response (HTTP 201 Created: task_id, task_code)
    
    Note over Celery: Asynchronous AI Classification
    Celery->>Celery: Analyze ticket content & match required roles (e.g. Developer, QA)
    Celery->>DB: Assign matching Staff members to Task
```

##### 4. Ticket Lifecycle & Processing Steps
1. **API Key Authentication**: The outside application issues a `POST` request to `/external/tasks/` providing the `X-Api-Key` header. The backend validates this key and finds the corresponding workspace.
2. **Payload Parameters**:
   * `title` (Required): Ticket title.
   * `description` (Optional): Detailed ticket description.
   * `raised_by_id` / `raised_by_email`: Identity tags of the external user who raised the ticket.
   * `attachments`: Multi-file uploads (e.g., screenshots or log files).
3. **Data Encryption**: To protect client security, the backend uses the workspace's `encryption_secret` to encrypt the `title` and `description` contents before storing them. The database titles are masked as `"[ENCRYPTED TICKET]"` and descriptions as `"[ENCRYPTED CONTENT]"`, and a blind index `title_blind_index` is created to support secure searches.
4. **SPOC Notification**: The assigned SPOC receives an immediate in-app and email alert about the new task.
5. **AI Classification & Staff Assignment**: A background Celery worker (`process_external_task_ai`) decrypts the text, parses the technical requirements, and automatically allocates matching staff members (from the workspace's assigned staff list) based on their designations.
6. **Task Status Polling**: External systems can make a `GET` request to `/external/tasks/` (with `X-Api-Key`) to retrieve all tasks for their workspace, with titles and descriptions decrypted on-the-fly.

---

#### L. Team Performance Analytics & Scoring Engine
The platform includes an automated reporting and analytics engine for Team Leads and Managers to track execution speed and resource efficiency:
* **Analytics Views**: Generates matrices of team performance (`TeamLeadAnalyticsMatrixView` and `StaffAnalyticsView`) tracking total tasks, completed tasks, and status distributions across active workspaces.
* **Performance Scoring Algorithm**: Staff members receive a point-based score calculated based on the outcomes of their task assignments:
  * **Completed on Schedule (`status = 'done'`, approved)**: +100 points
  * **Pending Review (`status = 'review'`)**: +80 points
  * **Currently In-Progress (`status = 'processing'`)**: +50 points
  * **Reopened/Revision Required (`status = 'redo'`)**: -25 points penalty

---

## 4. Key Business Logic Rules

1. **Role Hierarchies & Task Visibility**:
   * **Managers** have global visibility and can view all tasks, plan requests, and transactions.
   * **Team Leads** can only manage tasks, workspaces, and staff within their assigned teams.
   * **Staff Members** can only view tasks assigned to them or workspaces where they are part of the `assign_staff` array.
2. **Encrypted Fields**:
   * Critical credentials (such as cPanel logins, domain usernames, and passwords) are encrypted in the database using Fernet symmetric encryption (`dob/encryption.py`) and are decrypted only when viewed by authorized Managers or assigned Team Leads.
3. **Workspace Security**:
   * Clients cannot view workspace files or documents unless the document's `access_to_all` flag is set to `True` or the client is explicitly added to the document's `accessible_by` list.

---

## 5. Application Testing & Onboarding Walkthrough

Use the following reference logins and step-by-step procedures to test the core flows described in this document.

### 🔐 Test Credentials Reference

| Role | Email / Username | Default Password | Notes |
| :--- | :--- | :--- | :--- |
| **Manager** | `manager1@gmail.com` / `manager1` | `Grid@123` | Approves payments, activates workspaces, and audits out-of-scope estimates. |
| **Team Lead / SPOC** | `ameerpotuganti2@gmail.com` / `ameer basha` | `Grid@123` | Assigned Team Lead and SPOC for workspaces; coordinates task estimations. |
| **H&D Maintenance** | `hd@example.com` / `test_hd_user` | `Grid@123` | Designated contact for Hosting & Domain renewal alerts and workspace setup. |
| **Team Member (Dev)** | `devstaff@gmail.com` / `devstaff` | `Grid@123` | Developer assigned to execute tasks. |
| **Team Member (QA)** | `tester1@gmail.com` / `tester1` | `Grid@123` | Tester assigned to verify deliverables. |
| **Client** | `basha8191911@gmail.com` / `basha` | `123` | Client account used to purchase plans and approve estimations. |

---

### 🏃 Walkthrough Checklist

#### 📍 Phase 1: Client Subscription & Onboarding
1. Register a new Client account in the portal, or use the pre-created test client `basha8191911@gmail.com`.
2. Select a **Maintenance Plan** from the plans list.
3. Fill out the onboarding form by entering the **Domain details** and **Hosting server credentials** (required for maintenance).
4. Complete the checkout process (status transitions to `pending`).

#### 📍 Phase 2: Workspace Creation & Assignments
1. Log in as the **Manager** (`manager1@gmail.com` / password `Grid@123`).
2. Go to the **Plan Requests / Workspace Activation** panel and select the pending client onboarding request.
3. Click **Create Workspace** and configure:
   * **Workspace Name**: *(e.g., "Test Project")*
   * **SPOC (Single Point of Contact)**: Assign `ameerpotuganti2@gmail.com`
   * **H&D (Hosting & Domain)**: Assign `hd@example.com`
   * **Assigned Staff**: Select `devstaff@gmail.com` and `tester1@gmail.com`.
4. Click **Activate Workspace** to submit.

#### 📍 Phase 3: Task Request & Routing
1. Log in as the **Client** user (`basha8191911@gmail.com` / password `123`).
2. Verify that the new Workspace is active and visible on your dashboard.
3. Select the workspace and click **Create Request / Task**.
4. Test the two routing paths by submitting task descriptions:
   * **To test Path A (IN-SCOPE)**: Submit a task like: *"Perform daily database backups and check site loading speed"*
     * *Verification*: Backend auto-assigns staff. Log in as **SPOC** (`ameerpotuganti2@gmail.com` / password `Grid@123`) to view and optionally edit the team assignments.
   * **To test Path B (OUT-OF-SCOPE)**: Submit a task like: *"Build a completely new e-commerce product checkout page with multi-payment gateway integration"*
     * *Verification*: Client gets a popup to request an estimate. Once clicked, backend assigns scoping staff. SPOC gets a notification and clicks **Raise to Manager**. Manager logs in (`manager1@gmail.com` / password `Grid@123`), reviews the estimate details, inputs the cost quote, and submits to the Client. Client logs in, clicks **Accept & Pay**, and once payment is complete, Manager raises it to the SPOC to begin work.


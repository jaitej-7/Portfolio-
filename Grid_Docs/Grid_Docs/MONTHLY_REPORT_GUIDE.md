# Monthly SLA & Maintenance Report Workflow Guide

This document explains the lifecycle of the **Monthly Maintenance & SLA Report** in simple, non-technical terms. It details how reports are created, audited, escalated, and delivered to the client, outlining all possible scenarios.

---

## 📋 Overview
At the end of each month, the system automatically compiles a **Monthly SLA & Maintenance Report** for each client workspace. This report summarizes:
1. **Website Uptime**: Overall uptime percentages and performance.
2. **Completed Tasks**: All development, maintenance, and support tasks resolved during the month.
3. **Database Backups**: Verification of system backups and security checks.

To ensure reports are delivered on time without manual bottlenecks, the system uses a structured approval chain with automatic escalations if actions are delayed.

---

## 👥 Key Roles
* **SPOC (Single Point of Contact)**: The coordinator representing the client. They perform the initial review and add client-side feedback.
* **Manager**: The operations administrator who conducts the final audit and authorizes the report's release.
* **Client**: The ultimate recipient of the final report.

---

## 🔄 The Report Lifecycle: Step-by-Step

```mermaid
graph TD
    Start([2 Days Before the Last Day of the Month at 9:00 AM IST]) --> Gen[System Auto-Generates Draft Report]
    Gen --> AlertSPOC[SPOC is Notified to Review]
    
    %% SPOC Early Access
    AlertSPOC --> EarlyReview[SPOC Reviews & Adds Comments]
    
    %% Last Day Refresh
    EarlyReview --> Refresh[Last Day of the Month at 8:00 PM IST: System Auto-Refreshes Data]
    
    %% SPOC Review Paths
    Refresh --> Path1{SPOC Actions}
    
    Path1 -- "1. Manual Forward" --> MgrReview[Status: Pending Manager Review]
    Path1 -- "2. Saved Draft (With Comments)" --> DraftTimeout[Waits in Draft Status]
    Path1 -- "3. Inactive (No Comments)" --> NoCommentTimeout[Waits in SPOC Queue]
    
    DraftTimeout -->|1st of Next Month at 9:00 PM IST| MgrReview
    NoCommentTimeout -->|1st of Next Month at 3:00 PM IST| MgrReview
    
    %% Manager Review Paths
    MgrReview --> Path2{Manager Actions}
    
    Path2 -- "Manual Send" --> Delivered([Report Emailed to Client - Status: Delivered])
    Path2 -- "No Action for 5+ Hours" --> AutoSend[Daily 8:00 PM Fallback Triggers]
    Path2 -- "Toggle Hold (On)" --> HoldStatus[Status: On Hold]
    HoldStatus -->|Toggle Hold (Off)| MgrReview
    
    AutoSend --> DeliveredAuto([Report Auto-Emailed - Status: Auto-Delivered])
    
    %% Design Customizations
    classDef default fill:#f9f9f9,stroke:#e1e1e1,stroke-width:1px;
    classDef startEnd fill:#ebf5ff,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
    classDef process fill:#f0fdf4,stroke:#16a34a,stroke-width:1px,color:#14532d;
    classDef timeout fill:#fffbeb,stroke:#d97706,stroke-width:1px,color:#78350f;
    classDef hold fill:#fef2f2,stroke:#ef4444,stroke-width:1px,color:#991b1b;
    
    class Start,Delivered,DeliveredAuto startEnd;
    class Gen,AlertSPOC,EarlyReview,Refresh,MgrReview process;
    class DraftTimeout,NoCommentTimeout timeout;
    class HoldStatus hold;
```

---

## 🕒 Workflow Phases & Scenarios

### Phase 1: Pre-Run & Generation (Early Access)
* **When**: Exactly **2 days before the last day of the month at 9:00 AM IST** (e.g., the 28th of a 30-day month, or the 29th of a 31-day month).
* **What**: The system compiles initial statistics and auto-generates the draft report in **Pending SPOC Review** status. The SPOC receives an email and in-app alert, giving them **2 full days of early access** to review and input comments.
* **Month-End Refresh**: On the **last day of the month at 8:00 PM IST**, a background task automatically refreshes the report to include task activity and uptime statistics from the final 2 days of the month.

---

### Phase 2: SPOC Review Options
The SPOC has until the 1st of the next month to review. There are three possible cases:

#### Case A: Immediate Manual Submission (Happy Path)
* **Action**: The SPOC logs into their dashboard, reviews the draft, adds comments (e.g., confirmation of task completions), and clicks **"Forward to Manager"**.
* **Result**: The report immediately moves to **Pending Manager Review** status.

#### Case B: SPOC Saves Draft Comments (Draft with Reaction)
* **Action**: The SPOC writes comments and saves them as a draft but forgets to click the official submission button.
* **Result**: The system preserves the draft and waits. On the **1st day of the next month at 9:00 PM IST**, the system automatically forwards this draft (including the comments) to the Manager.

#### Case C: SPOC is Inactive (No Comments / No Reaction)
* **Action**: The SPOC does not interact with the report draft at all (leaves comments blank).
* **Result**: To keep the schedule moving, the system auto-escalates the report to the Manager on the **1st day of the next month at 3:00 PM IST** (earlier than Case B since there are no draft comments to wait for). The report is flagged as `Escalated`.

---

### Phase 3: Manager Review & Client Delivery
Once the report reaches **Pending Manager Review** status, the Manager has a window to conduct a final audit.

#### Case A: Manual Review & Send
* **Action**: The Manager reviews the report, adds final operations remarks, and clicks **"Send to Client"**.
* **Result**: A branded, professional HTML/PDF report is emailed directly to the Client. The status is marked as **Delivered**.

#### Case B: Overdue Manager Action (Auto-Send Fallback)
* **Action**: The Manager fails to review the report within **5 hours** of receiving it.
* **Result**: A background task running daily at **8:00 PM IST** checks for any reports sitting in the Manager's queue. If a report is overdue, the system automatically bypasses the Manager and emails the report directly to the Client. The status is updated to **Auto-Delivered**.

#### Case C: Manager Puts Report "On Hold"
* **Action**: If there is an issue with the report details, scheduling, or payment, the Manager can toggle the report's status to **On Hold** (via the `/toggle-hold/` endpoint).
* **Result**: 
  * The report status changes to `hold`, and its original status (e.g., `pending_spoc` or `pending_manager`) is preserved in the `pre_hold_status` field.
  * **Bypassing Escalation**: While in `hold` status, all Celery background tasks (auto-push, deadline escalations, and auto-send fallbacks) strictly ignore this report. No automatic action will occur.
  * **Resuming**: When the Manager toggles the hold off, the report reverts back to its preserved `pre_hold_status` (or defaults to `pending_manager`), resuming the normal workflow.

---

## 📅 Timeline Quick Reference Table

| Step | Trigger Time | Action / Target | Resulting Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **1. Report Draft Pre-Run** | 2 Days Before the Last Day of the Month, 9:00 AM IST | System compiles initial stats and alerts SPOC | **Pending SPOC Review** | Generates the draft early, giving the SPOC 2 days to review. |
| **2. Last-Day Refresh** | Last Day of the Month, 8:00 PM IST | System auto-refreshes data for the final 2 days | **Pending SPOC Review** | Updates tasks, uptime, and backups to the very end of the month. |
| **3. Active SPOC Submit** | Any time before escalation deadline | SPOC reviews, writes comments, and submits manually | **Pending Manager Review** | Pushed to Manager queue immediately. |
| **4. Empty SPOC Escalation** | 1st of Next Month, 3:00 PM IST | System auto-escalates reports that have **no comments** | **Pending Manager Review** | Escalated automatically due to SPOC inactivity. |
| **5. Draft SPOC Escalation** | 1st of Next Month, 9:00 PM IST | System auto-escalates reports that **have draft comments** | **Pending Manager Review** | Escalated automatically, preserving SPOC comments. |
| **6. Manual Client Delivery** | Any time before 8:00 PM IST | Manager reviews and clicks "Send" | **Delivered** | Emailed immediately to the Client. |
| **7. Auto-Send Fallback** | Daily, 8:00 PM IST | System auto-sends reports pending at Manager level for **5+ hours** | **Auto-Delivered** | Ensures client receives report on day 1 even if manager is busy. |
| **8. Toggle Hold Status** | Any time before delivery | Manager puts report on Hold | **On Hold** | Bypasses all auto-escalation & auto-send timers. Reverting hold restores the original pre-hold status. |

# GA-Grid Testing & Walkthrough Guide

Use this guide to test the **Subscription Activation**, **Workspace Creation**, and **Task Lifecycle** workflows in the GA-Grid application.

---

## 🔐 Login Credentials Reference

* **Default Password (for all accounts)**: `123`

| Role | Email / Username | Notes |
| :--- | :--- | :--- |
| **Manager** | `basha8191911@gmail.com` | Approves payments, activates workspaces, and audits out-of-scope estimates. |
| **SPOC / H&D** | `mamathachowdary604@gmail.com` | Single Point of Contact & Hosting/Domain representative. Reviews tasks. |
| **Staff Member 1** | `hemachandraa` | Developer / Technical Resource assigned to workspaces and tasks. |
| **Staff Member 2** | `motupallipramod21@gmail.com` | Developer / Technical Resource assigned to workspaces and tasks. |
| **Staff Member 3** | `hemachandra@gadigitalsolutions.com` | Developer / Technical Resource assigned to workspaces and tasks. |
| **Staff Member 4** | `rama.pavan@gadigitalsolutions.com` | Developer / Technical Resource assigned to workspaces and tasks. |
| **Client** | *(Create a new client account)* | Registers, selects plans, raises requests, and accepts quotes. |

---

## 🏃 Step-by-Step Testing Flowchart

Follow this sequence to test the entire client-to-manager onboarding pipeline:

### 📍 Step 1: Client Plan Purchase
1. Open the Client portal frontend.
2. Register a new Client account (or log in with an existing client email).
3. Navigate to the **Service Plans** dashboard.
4. Select a **Maintenance Plan** (e.g., WordPress or Custom Web Maintenance).
5. Fill out the subscription form:
   * Enter the **Domain details** (e.g., `testsite.com`).
   * Enter the **Hosting server credentials** (required for maintenance).
6. Complete the checkout process (status becomes `pending`).

### 📍 Step 2: Manager Workspace Provisioning
1. Log in to the Manager account:
   * **Email**: `basha8191911@gmail.com`
   * **Password**: `123`
2. Navigate to the **Plan Requests / Workspace Activation** panel.
3. Locate the new client onboarding request.
4. Click **Create Workspace** and configure:
   * **Workspace Name**: *(e.g., "Test Project")*
   * **SPOC (Single Point of Contact)**: Assign `mamathachowdary604@gmail.com`
   * **H&D (Hosting & Domain)**: Assign `mamathachowdary604@gmail.com`
   * **Assigned Staff**: Select the technical team members:
     * `hemachandraa`
     * `motupallipramod21@gmail.com`
     * `hemachandra@gadigitalsolutions.com`
     * `rama.pavan@gadigitalsolutions.com`
5. Click **Activate Workspace** to submit.

### 📍 Step 3: Client Verification & Task Request
1. Log back in as the **Client** user.
2. Verify that the new Workspace (e.g., *"Test Project"*) is now visible on your dashboard.
3. Enter the workspace and click **Create Request / Task**.
4. Submit a task description to test the AI classifier:
   * **To test IN-SCOPE flow**: e.g., *"Perform daily database backups and check site loading speed"*
   * **To test OUT-OF-SCOPE flow**: e.g., *"Build a completely new e-commerce product checkout page with multi-payment gateway integration"*

---

## 🛣️ Running the Two Task Routes

### Route A: If Task is IN-SCOPE
1. The backend AI classifies the request as In-Scope.
2. The backend **Assignment Microservice** automatically assigns staff members and approvers to the task.
3. Log in as the **SPOC** (`mamathachowdary604@gmail.com` / password: `123`).
4. Go to your SPOC Dashboard:
   * Review the request and the AI-assigned staff.
   * Modify the staff assignments if desired, or leave them as-is to confirm.
5. Assigned developers can now log in, mark the task as `working`, and begin execution.

---

### Route B: If Task is OUT-OF-SCOPE
1. The backend AI classifies the request as Out-of-Scope.
2. The **Client** sees a popup stating: *"Estimation required (Task is Out-of-Scope)"*.
3. Click **Request Estimate** in the popup.
4. Log in as **SPOC** (`mamathachowdary604@gmail.com` / password: `123`).
5. Open the pending out-of-scope task, review the technical requirements, and click **Raise to Manager**.
6. Log in as the **Manager** (`basha8191911@gmail.com` / password: `123`).
7. Open the task:
   * Input the cost quote and technical estimation hours.
   * Send the quote to the Client.
8. Log in as the **Client**. Review the Manager's quote and click **Accept & Pay**.
9. Log back in as **Manager** to see the payment confirmation, then click **Raise to SPOC**.
10. The **SPOC** receives the active task and technical execution begins.

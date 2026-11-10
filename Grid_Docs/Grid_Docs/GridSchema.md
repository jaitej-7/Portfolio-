# GA-Grid Database Schema

This document contains the Mermaid Entity-Relationship (ER) diagram representing the database schema of the GA-Grid system.

```mermaid
erDiagram
    Designation {
        int id PK
        varchar name
        varchar role_type
        datetime created_at
    }

    CustomUser {
        int id PK
        varchar password
        datetime last_login
        boolean is_superuser
        boolean is_staff
        boolean is_active
        datetime date_joined
        varchar email
        varchar username
        varchar first_name
        varchar last_name
        boolean is_email_verified
        boolean is_visited
        varchar role
        int manager FK
        int team_lead FK
    }

    DeviceToken {
        int id PK
        int user FK
        varchar token
        datetime created_at
        datetime updated_at
        boolean is_active
    }

    UserProfile {
        int id PK
        int user
        filefield profile_image
        text bio
    }

    ClientProfile {
        int id PK
        int user
        varchar company_name
        varchar contact_number
    }

    ManagerProfile {
        int id PK
        int user
        varchar parent
    }

    TeamLeadProfile {
        int user PK
        decimal cost_per_hour
        varchar designation
        boolean is_spoc
        int parent FK
        int experience
        varchar availability
        int tasks_today
    }

    StaffProfile {
        int user PK
        decimal cost_per_hour
        text designation
        int team_lead FK
        int experience
        varchar availability
        int tasks_today
    }

    AccountantProfile {
        int id PK
        int user
        int parent FK
    }

    Team {
        int id PK
        varchar name
        int manager FK
        int team_lead FK
    }

    TeamMembership {
        int id PK
        int team FK
        int member FK
    }

    PlanType {
        int id PK
        datetime created_at
        varchar name
        boolean yearly
        varchar category
        int price
    }

    HostingPlan {
        int id PK
        varchar name
        varchar sub_category
        varchar price_monthly
        varchar price_yearly
        varchar ram
        varchar cpu
        varchar storage
        varchar bandwidth
        int domains
        boolean ssl_included
        json features
        filefield image
        boolean is_c_panel
    }

    MaintenancePlans {
        int id PK
        varchar title
        varchar type
        varchar platform
        varchar website_pages
        boolean is_multi_years
        varchar price_monthly
        varchar price_yearly
    }

    MaintenanceCategory {
        int id PK
        varchar name
    }

    PredefinedMaintenanceTask {
        int id PK
        int plan FK
        int category FK
        varchar title
        text description
        varchar time_estimation
        varchar priority
        varchar severity
        json required_roles
        json role_estimations
        boolean is_recurring
        varchar frequency
    }

    DevelopmentPlan {
        int id PK
        varchar name
        varchar tech_stack
        varchar estimated_duration
        json features
        filefield image
    }

    ClientDevelopmentRequest {
        int id PK
        int client FK
        int selected_plan FK
        varchar project_title
        varchar tech_stack
        text custom_features
        text reference_links
        decimal quoted_price
        varchar estimated_duration
        text manager_note
        varchar status
        datetime submitted_at
    }

    ComboPlan {
        int id PK
        varchar name
        varchar price_monthly
        varchar price_yearly
        json extra_features
        filefield image
    }

    ComboItem {
        int id PK
        int combo FK
        int content_type FK
        int object_id
    }

    Plan {
        int id PK
        varchar title
        decimal price
        varchar billing
        int years
        datetime expiry
        json features
        int client FK
        int content_type FK
        int object_id
        varchar service_type
        boolean is_active
        int target_workspace FK
        int assigned_to FK
        varchar payment_status
        boolean payment_is_approved
        boolean is_workspace_activated
        varchar status
        boolean migration_service
        datetime created_at
    }

    Payment {
        int id PK
        int client FK
        int plan FK
        varchar razorpay_order_id
        varchar razorpay_payment_id
        varchar razorpay_signature
        decimal amount
        varchar currency
        varchar status
        datetime created_at
        datetime updated_at
    }

    TaskPayment {
        int id PK
        int client FK
        int task FK
        varchar razorpay_order_id
        varchar razorpay_payment_id
        varchar razorpay_signature
        decimal amount
        varchar currency
        varchar status
        datetime created_at
        datetime updated_at
    }

    CancelPlanRequest {
        int id PK
        int plan FK
        int client FK
        text reason
        varchar status
        datetime requested_at
        datetime reviewed_at
        int reviewed_by FK
    }

    DomainHosting {
        int id PK
        int plan FK
        int client FK
        varchar assigned_to
        varchar domain_name
        varchar domain_provider
        varchar domain_account
        date domain_expiry
        varchar hosting_provider
        varchar hosting_provider_name
        date hosting_expiry
        varchar status
        varchar hd_payment_status
        boolean purchased_from_app
    }

    Domain {
        int id PK
        int client FK
        datetime created_at
        int current_plan FK
        boolean primary
        varchar assigned_to
        varchar domain_name
        varchar domain_provider
        varchar domain_account
        date domain_expiry
        date ssl_expiry
        date domain_purchase_date
        int domain_years
        varchar domain_acc_username
        varchar domain_acc_password
        varchar status
        varchar payment_status
    }

    Hosting {
        int id PK
        int plan FK
        int client FK
        varchar assigned_to
        varchar hosting_provider
        varchar hosting_provider_name
        date hosting_expiry
        boolean is_active
        boolean is_cpanel
        varchar status
        varchar payment_status
        boolean purchased_from_app
    }

    ControlPanel {
        int id PK
        int hosting
        varchar control_panel_type
        varchar control_panel_username
        varchar control_panel_password
        varchar payment_status
    }

    PlanHistory {
        int id PK
        int client FK
        int old_plan FK
        int new_plan FK
        datetime changed_at
        text reason
    }

    PlanRequest {
        int id PK
        int plan FK
        datetime submitted_at
        boolean is_approved
        decimal overridden_price
    }

    PaymentRequest {
        int id PK
        int plan_request FK
        decimal price
        datetime created_at
    }

    Workspace {
        int id PK
        int plan
        int client FK
        varchar workspace_name
        text description
        int assign_spoc FK
        int hd_maintenance FK
        varchar workspace_code
        boolean is_workspace_activated
        datetime created_at
        varchar status
        boolean active
        boolean is_system_workspace
    }

    ChatGroup {
        int id PK
        int workspace FK
        varchar name
        datetime created_at
        varchar group_type "Choices: direct, with_client, without_client, internal_team"
    }

    ChatGroupMember {
        int id PK
        int chat_group FK
        int user FK
        datetime joined_at
    }

    ExternalIntegration {
        int id PK
        int workspace
        varchar name
        varchar api_key
        varchar encryption_secret
        varchar webhook_url
        varchar webhook_key
        boolean is_active
        int created_by FK
        datetime created_at
    }

    Task {
        int id PK
        int current_step_index
        int workspace FK
        varchar task_code
        int domain_hosting FK
        int client FK
        varchar title
        text description
        varchar status
        varchar ai_scope_status
        json ai_result
        varchar task_status
        varchar estimation_status
        date due_date
        datetime created_at
        varchar priority
        varchar Severity
        boolean raised_to_client
        datetime last_overdue_notified_spoc_at
        datetime last_overdue_notified_manager_at
        boolean is_encrypted
        text encrypted_title
        text encrypted_description
        varchar title_blind_index
        varchar client_acceptance_status
        text rejection_reason
        varchar payment_status
        varchar external_user_id
        varchar external_user_email
        boolean raised_to_spoc
        boolean raised_to_manager
        date deadline
        int created_by FK
        filefield attachment
        varchar task_review
        varchar current_status
        varchar ai_status
        text ai_scope_reson
        boolean ai_classification_notified
        json required_roles
        json role_estimations
    }

    TaskAttachment {
        int id PK
        int task FK
        filefield file
        datetime uploaded_at
        int attached_by FK
    }

    TaskLink {
        int id PK
        int task FK
        varchar title
        varchar url
        datetime uploaded_at
        int attached_by FK
    }

    TaskAssignment {
        int id PK
        int task FK
        int staff_member FK
        varchar designation_at_assignment
        varchar workhours
        date member_deadline
        decimal price
        decimal hours_spent
        date completed_on
        int order
        varchar status
        varchar review_status
        int current_approve_index
        datetime last_overdue_notified_at
        datetime last_overdue_notified_tl_at
    }

    TaskAssignmentApproval {
        int id PK
        int assignment FK
        int order
        int approver FK
        varchar approver_role
        varchar status
        datetime approved_on
    }

    TaskAssignmentApprovalComment {
        int id PK
        int approval FK
        int assignment FK
        int commented_by FK
        text comment
        datetime created_at
        boolean is_internal
    }

    TaskComment {
        int id PK
        int task FK
        int author FK
        text content
        datetime created_at
    }

    Message {
        int id PK
        int chat_group FK
        int sender FK
        text content
        int assigned_to FK
        int reply_to FK
        datetime created_at
        datetime updated_at
        boolean is_edited
    }

    MsgAttachment {
        int id PK
        int message FK
        filefield file
        varchar file_type
        datetime uploaded_at
    }

    Reaction {
        int id PK
        int message FK
        int user FK
        varchar reaction_type
        datetime created_at
    }

    WorkItem {
        int id PK
        varchar title
        int current_step_index
        datetime created_at
        int client FK
        int domain_hosting FK
    }

    WorkflowStep {
        int id PK
        int work_item FK
        varchar role
        int user FK
        int order
        varchar status
        varchar review_status
        datetime completed_at
    }

    Notification {
        int id PK
        int from_user FK
        varchar subject
        text message
        boolean is_read
        datetime created_at
        varchar category
        json metadata
    }

    PushSubscription {
        int id PK
        int user FK
        text endpoint
        json keys
        datetime created_at
    }

    TaskAuditLog {
        int id PK
        int task FK
        int assignment FK
        int approval FK
        int actor FK
        varchar actor_email
        varchar actor_name
        varchar actor_role
        varchar task_code
        varchar task_title
        varchar event
        json old_value
        json new_value
        json metadata
        datetime created_at
    }

    Grievance {
        int id PK
        int client FK
        int assigned_manager FK
        varchar title
        text description
        varchar category
        varchar priority
        varchar status
        datetime created_at
        datetime updated_at
    }

    GrievanceComment {
        int id PK
        int grievance FK
        int user FK
        text comment
        filefield attachment
        datetime created_at
    }

    ContactSubmission {
        int id PK
        varchar name
        varchar email
        varchar subject
        text message
        datetime created_at
        boolean is_read
    }

    WorkspaceDocument {
        int id PK
        int workspace FK
        varchar title
        filefield file
        int uploaded_by FK
        boolean access_to_all
        datetime created_at
        datetime updated_at
    }

    MonthlyReport {
        int id PK
        int client FK
        int month
        int year
        varchar status
        varchar triggered_by
        int spoc FK
        text spoc_comment
        datetime spoc_reviewed_at
        boolean spoc_escalated
        int manager FK
        text manager_comment
        datetime manager_reviewed_at
        datetime sent_at
        datetime created_at
        datetime updated_at
    }

    Group {
    }

    Permission {
    }

    ContentType {
    }

    ChatGroup ||--o{ ChatGroupMember : "chat_group"
    ChatGroup ||--o{ Message : "chat_group"
    ClientProfile ||--o{ Task : "client"
    ClientProfile ||--o{ WorkItem : "client"
    ComboPlan ||--o{ ComboItem : "combo"
    ContentType ||--o{ ComboItem : "combo_items"
    ContentType ||--o{ Plan : "plans"
    CustomUser ||--o{ CancelPlanRequest : "client"
    CustomUser ||--o{ CancelPlanRequest : "reviewed_by"
    CustomUser ||--o{ ChatGroupMember : "user"
    CustomUser ||--o{ ClientDevelopmentRequest : "client"
    CustomUser ||--o{ CustomUser : "manager"
    CustomUser ||--o{ CustomUser : "team_lead"
    CustomUser ||--o{ DeviceToken : "user"
    CustomUser ||--o{ Domain : "client"
    CustomUser ||--o{ DomainHosting : "client"
    CustomUser ||--o{ ExternalIntegration : "created_by"
    CustomUser ||--o{ Grievance : "assigned_manager"
    CustomUser ||--o{ Grievance : "client"
    CustomUser ||--o{ GrievanceComment : "user"
    CustomUser ||--o{ Hosting : "client"
    CustomUser ||--o{ Message : "assigned_to"
    CustomUser ||--o{ Message : "sender"
    CustomUser ||--o{ MonthlyReport : "client"
    CustomUser ||--o{ MonthlyReport : "manager"
    CustomUser ||--o{ MonthlyReport : "spoc"
    CustomUser ||--o{ Notification : "from_user"
    CustomUser ||--o{ Payment : "client"
    CustomUser ||--o{ Plan : "assigned_to"
    CustomUser ||--o{ Plan : "client"
    CustomUser ||--o{ PlanHistory : "client"
    CustomUser ||--o{ PushSubscription : "user"
    CustomUser ||--o{ Reaction : "user"
    CustomUser ||--o{ Task : "created_by"
    CustomUser ||--o{ TaskAssignment : "staff_member"
    CustomUser ||--o{ TaskAssignmentApproval : "approver"
    CustomUser ||--o{ TaskAssignmentApprovalComment : "commented_by"
    CustomUser ||--o{ TaskAttachment : "attached_by"
    CustomUser ||--o{ TaskAuditLog : "actor"
    CustomUser ||--o{ TaskComment : "author"
    CustomUser ||--o{ TaskLink : "attached_by"
    CustomUser ||--o{ TaskPayment : "client"
    CustomUser ||--o{ Team : "manager"
    CustomUser ||--o{ Team : "team_lead"
    CustomUser ||--o{ TeamMembership : "member"
    CustomUser ||--o{ WorkflowStep : "user"
    CustomUser ||--o{ Workspace : "assign_spoc"
    CustomUser ||--o{ Workspace : "client"
    CustomUser ||--o{ Workspace : "hd_maintenance"
    CustomUser ||--o{ WorkspaceDocument : "uploaded_by"
    CustomUser ||--|| AccountantProfile : "user"
    CustomUser ||--|| ClientProfile : "user"
    CustomUser ||--|| ManagerProfile : "user"
    CustomUser ||--|| StaffProfile : "user"
    CustomUser ||--|| TeamLeadProfile : "user"
    CustomUser ||--|| UserProfile : "user"
    CustomUser }|--|{ Group : "groups"
    CustomUser }|--|{ Permission : "user_permissions"
    DevelopmentPlan ||--o{ ClientDevelopmentRequest : "selected_plan"
    DomainHosting ||--o{ Task : "domain_hosting"
    DomainHosting ||--o{ WorkItem : "domain_hosting"
    Grievance ||--o{ GrievanceComment : "grievance"
    Hosting ||--|| ControlPanel : "hosting"
    MaintenanceCategory ||--o{ PredefinedMaintenanceTask : "category"
    MaintenancePlans ||--o{ PredefinedMaintenanceTask : "plan"
    ManagerProfile ||--o{ AccountantProfile : "parent"
    ManagerProfile ||--o{ TeamLeadProfile : "parent"
    Message ||--o{ Message : "reply_to"
    Message ||--o{ MsgAttachment : "message"
    Message ||--o{ Reaction : "message"
    Message }|--|{ CustomUser : "read_by"
    Message }|--|{ Task : "tasks"
    Notification }|--|{ CustomUser : "to_users"
    Plan ||--o{ CancelPlanRequest : "plan"
    Plan ||--o{ Domain : "current_plan"
    Plan ||--o{ DomainHosting : "plan"
    Plan ||--o{ Hosting : "plan"
    Plan ||--o{ Payment : "plan"
    Plan ||--o{ PlanHistory : "new_plan"
    Plan ||--o{ PlanHistory : "old_plan"
    Plan ||--o{ PlanRequest : "plan"
    Plan ||--|| Workspace : "plan"
    PlanRequest ||--o{ PaymentRequest : "plan_request"
    Task ||--o{ TaskAssignment : "task"
    Task ||--o{ TaskAttachment : "task"
    Task ||--o{ TaskAuditLog : "task"
    Task ||--o{ TaskComment : "task"
    Task ||--o{ TaskLink : "task"
    Task ||--o{ TaskPayment : "task"
    Task }|--|{ CustomUser : "assigned_staff"
    TaskAssignment ||--o{ TaskAssignmentApproval : "assignment"
    TaskAssignment ||--o{ TaskAssignmentApprovalComment : "assignment"
    TaskAssignment ||--o{ TaskAuditLog : "assignment"
    TaskAssignmentApproval ||--o{ TaskAssignmentApprovalComment : "approval"
    TaskAssignmentApproval ||--o{ TaskAuditLog : "approval"
    TaskComment }|--|{ CustomUser : "mentioned_users"
    Team ||--o{ TeamMembership : "team"
    TeamLeadProfile ||--o{ StaffProfile : "team_lead"
    WorkItem ||--o{ WorkflowStep : "work_item"
    Workspace ||--o{ ChatGroup : "workspace"
    Workspace ||--o{ Plan : "target_workspace"
    Workspace ||--o{ Task : "workspace"
    Workspace ||--o{ WorkspaceDocument : "workspace"
    Workspace ||--|| ExternalIntegration : "workspace"
    Workspace }|--|{ CustomUser : "assign_staff"
    Workspace }|--|{ Plan : "additional_plans"
    WorkspaceDocument }|--|{ CustomUser : "accessible_by"
```

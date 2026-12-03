// API Response Types based on Postman collection

// ============================================
// Auth API Types
// ============================================

export interface SignupRequest {
  organizationName: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface SignupResponse {
  user: ApiUser;
  token: string;
  organization: Organization;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: ApiUser;
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
}

export interface ApiUser {
  _id: string;
  firstName: string;
  lastName: string;
  name: {
    first: string;
    last: string;
  };
  email: string;
  phone?: string;
  role: string;
  organizationId: string;
  preferences?: {
    notifications?: {
      email: boolean;
      inApp: boolean;
    };
    theme?: string;
  };
  roleName: string;
  tier: string;
  createdAt: string;
  updatedAt: string;
}
export interface GetMe {
  user: ApiUser;
}

export interface Organization {
  id: string;
  name: string;
  status: "ACTIVE" | "SUSPENDED" | "TRIAL";
  plan: "STARTER" | "PROFESSIONAL" | "ENTERPRISE";
  createdAt: string;
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  phone?: string;
  preferences?: {
    notifications?: {
      email: boolean;
      inApp: boolean;
    };
    theme?: string;
  };
}

// ============================================
// Lead API Types
// ============================================

export interface CreateLeadRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  title?: string;
  value?: number;
  tags?: string[];
  pipelineId?: string;
  stageId?: string;
  assignedToId?: string;
}

export interface UpdateLeadRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  company?: string;
  title?: string;
  status?: LeadStatus;
  value?: number;
  tags?: string[];
  nextFollowUpAt?: string;
  stageId?: string;
}

export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "UNQUALIFIED"
  | "LOST";

export interface ApiLead {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  title?: string;
  status: LeadStatus;
  value?: number;
  pipelineId?: string;
  stageId?: string;
  stage?: PipelineStageApi;
  assignedToId?: {
    _id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
  ownerId?: string;
  tags?: string[];
  source?: string;
  nextFollowUpAt?: string;
  createdAt: string;
  updatedAt: string;
  organizationId: string;
  __v?: number;
}

export interface LeadsListResponse {
  success: boolean;
  data: ApiLead[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface LeadsListParams {
  page?: number;
  limit?: number;
  status?: LeadStatus;
  stageId?: string;
  search?: string;
}
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

// ============================================
// Pipeline & Kanban API Types
// ============================================

export interface CreatePipelineRequest {
  name: string;
  description?: string;
  isDefault?: boolean;
}

export interface PipelineApi {
  _id: string;
  name: string;
  description?: string;
  isDefault: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStageRequest {
  name: string;
  description?: string;
  color?: string;
  probability?: number;
  slaMinutes?: number;
}

export interface PipelineStageApi {
  _id: string;
  pipelineId: string;
  name: string;
  description?: string;
  color?: string;
  order: number;
  probability?: number;
  slaMinutes?: number;
  createdAt: string;
  updatedAt: string;
}

export interface KanbanBoardResponse {
  pipeline: PipelineApi;
  stages: Array<{
    stage: PipelineStageApi;
    leads: ApiLead[];
  }>;
}

export interface ReorderStagesRequest {
  stageOrders: Array<{
    stageId: string;
    order: number;
  }>;
}

// ============================================
// Deal API Types
// ============================================

export interface CreateDealRequest {
  name: string;
  pipelineId: string;
  stageId: string;
  value: number;
  expectedCloseDate?: string;
  contactName?: string;
  contactEmail?: string;
  company?: string;
}

export interface UpdateDealRequest {
  name?: string;
  stageId?: string;
  status?: DealStatus;
  value?: number;
  expectedCloseDate?: string;
  contactName?: string;
  contactEmail?: string;
  company?: string;
}

export type DealStatus = "OPEN" | "WON" | "LOST";

export interface ApiDeal {
  id: string;
  name: string;
  pipelineId: string;
  stageId: string;
  stage?: PipelineStageApi;
  status: DealStatus;
  value: number;
  expectedCloseDate?: string;
  actualCloseDate?: string;
  contactName?: string;
  contactEmail?: string;
  company?: string;
  assignedToId?: string;
  assignedTo?: ApiUser;
  probability?: number;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface DealsListResponse {
  deals: ApiDeal[];
  total: number;
  page: number;
  limit: number;
}

export interface DealsListParams {
  page?: number;
  limit?: number;
  status?: DealStatus;
  pipelineId?: string;
  stageId?: string;
}

export interface AddProductToDealRequest {
  productId: string;
  quantity: number;
  price: number;
  discount?: number;
}

// ============================================
// Activity API Types
// ============================================

export interface CreateActivityRequest {
  type: ActivityType;
  subject: string;
  description?: string;
  leadId?: string;
  dealId?: string;
  dueAt?: string;
  priority?: ActivityPriority;
  reminderMinutes?: number;
}

export interface UpdateActivityRequest {
  subject?: string;
  description?: string;
  dueAt?: string;
  priority?: ActivityPriority;
  status?: ActivityStatus;
}

export type ActivityType = "CALL" | "EMAIL" | "MEETING" | "TASK" | "DEADLINE";
export type ActivityPriority = "LOW" | "NORMAL" | "HIGH" | "URGENT";
export type ActivityStatus = "SCHEDULED" | "COMPLETED" | "CANCELLED";

export interface ApiActivity {
  id: string;
  type: ActivityType;
  subject: string;
  description?: string;
  status: ActivityStatus;
  priority: ActivityPriority;
  leadId?: string;
  lead?: ApiLead;
  dealId?: string;
  deal?: ApiDeal;
  assignedToId: string;
  assignedTo?: ApiUser;
  dueAt?: string;
  completedAt?: string;
  outcome?: string;
  reminderMinutes?: number;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ActivitiesListResponse {
  activities: ApiActivity[];
  total: number;
  page: number;
  limit: number;
}

export interface ActivitiesListParams {
  page?: number;
  limit?: number;
  type?: ActivityType;
  status?: ActivityStatus;
  priority?: ActivityPriority;
}

export interface CompleteActivityRequest {
  outcome?: string;
}

// ============================================
// Automation API Types
// ============================================

export interface CreateAutomationRequest {
  name: string;
  description?: string;
  trigger: AutomationTrigger;
  conditions?: AutomationCondition;
  actions: AutomationAction[];
  isActive?: boolean;
}

export interface UpdateAutomationRequest {
  name?: string;
  description?: string;
  isActive?: boolean;
  conditions?: AutomationCondition;
  actions?: AutomationAction[];
}

export type AutomationTrigger =
  | "LEAD_CREATED"
  | "LEAD_UPDATED"
  | "DEAL_CREATED"
  | "DEAL_WON"
  | "ACTIVITY_COMPLETED";

export interface AutomationCondition {
  field: string;
  operator: "equals" | "not_equals" | "contains" | "greater_than" | "less_than";
  value: any;
}

export interface AutomationAction {
  type: "ASSIGN_USER" | "SEND_EMAIL" | "UPDATE_FIELD" | "CREATE_ACTIVITY";
  config: Record<string, any>;
  order: number;
}

export interface ApiAutomation {
  id: string;
  name: string;
  description?: string;
  trigger: AutomationTrigger;
  conditions?: AutomationCondition;
  actions: AutomationAction[];
  isActive: boolean;
  executionCount: number;
  lastExecutedAt?: string;
  organizationId: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface AutomationsListResponse {
  automations: ApiAutomation[];
  total: number;
  page: number;
  limit: number;
}

export interface AutomationExecutionsResponse {
  executions: Array<{
    id: string;
    automationId: string;
    status: "SUCCESS" | "FAILED";
    entityId: string;
    entityType: string;
    error?: string;
    executedAt: string;
  }>;
  total: number;
  page: number;
  limit: number;
}

// ============================================
// Notification API Types
// ============================================

export interface ApiNotification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  entityType?: string;
  entityId?: string;
  createdAt: string;
}

export interface NotificationsListResponse {
  notifications: ApiNotification[];
  total: number;
  page: number;
  limit: number;
}

export interface UnreadCountResponse {
  count: number;
}

// ============================================
// Common Types
// ============================================

export interface ApiError {
  message: string;
  status?: number;
  data?: any;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface CreateTeamRequest {
  name: string;
  description: string;
  color?: string;
  visibility?: string;
}

export interface Team {
  _id: string;
  name: string;
  description: string;
  color: string;
  visibility: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}
export interface CreateRoleRequest {
  name: string;
  description: string;
}
// role permission types
export type PermissionModule =
  | "leads"
  | "contacts"
  | "deals"
  | "reports"
  | "settings"
  | "analytics"
  | "activities";

export type PermissionAction = "view" | "create" | "edit" | "delete";

export interface ModulePermission {
  _enabled?: boolean;
  view?: boolean;
  create?: boolean;
  edit?: boolean;
  delete?: boolean;
  scope?: string;
  import?: boolean;
  export?: boolean;
  children?: {
    [childKey: string]: {
      view?: boolean;
      create?: boolean;
      edit?: boolean;
      delete?: boolean;
    };
  };
}

export interface RolePermission {
  _id: string;
  name: string;
  description: string;
  permissions: {
    [key in PermissionModule]: ModulePermission;
  };
}

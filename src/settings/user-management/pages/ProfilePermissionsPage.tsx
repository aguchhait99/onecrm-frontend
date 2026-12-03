import React, { useCallback, useEffect, useState } from "react";
import { Shield, Save, Plus, Edit2, Trash2, ChevronDown, ChevronRight } from "lucide-react";
import { PageHeader } from "../../components/PageHeader";
import { SettingsModal } from "../../components/SettingsModal";
import { ConfirmDialog } from "../components";
import type {
  RolePermission,
  PermissionAction,
  PermissionModule,
  ModulePermission,
  CreateRoleRequest,
} from "../../../api/types";
import { mockRolePermissions } from "../mock";
import { roleApi } from "../../../api/role";

type Module = PermissionModule;

export const ProfilePermissionsPage: React.FC = () => {
  const [permissions, setPermissions] = useState<RolePermission[]>([]);
  const [selectedRole, setSelectedRole] =
    useState<RolePermission["name"]>("agent");
  const [hasChanges, setHasChanges] = useState(false);

  // Role Management State
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<RolePermission | null>(null);
  const [roleToDelete, setRoleToDelete] = useState<RolePermission | null>(null);
  const [roleFormData, setRoleFormData] = useState({
    name: "",
    description: "",
  });

  // Track which modules are expanded to show children
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());

  const toggleExpand = (moduleKey: string) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(moduleKey)) next.delete(moduleKey);
      else next.add(moduleKey);
      return next;
    });
  };

  const modules: Array<{ key: Module; label: string }> = [
    { key: "leads", label: "Leads" },
    { key: "deals", label: "Deals" },
    { key: "contacts", label: "Contacts" },
    { key: "activities", label: "Activities" },
    { key: "reports", label: "Reports" },
    { key: "settings", label: "Settings" },
  ];

  const actions: Array<{ key: PermissionAction; label: string }> = [
    { key: "view", label: "View" },
    { key: "create", label: "Create" },
    { key: "edit", label: "Edit" },
    { key: "delete", label: "Delete" },
  ];

  const currentPermission = permissions.find((p) => p.name === selectedRole);

  const fetchRoles = useCallback(() => {
    // In a real app, fetch from backend
    roleApi
      .getAll()
      .then((fetchedRoles) => {
        console.log("Fetched roles from API:", fetchedRoles);
        setPermissions(fetchedRoles);
        // setPermissions(fetchedRoles);
      })
      .catch((error) => {
        console.error("Failed to fetch roles:", error);
      });
  }, []);

  const handleTogglePermission = (module: Module, action: PermissionAction) => {
    setPermissions(
      permissions.map((p) => {
        if (p.name === selectedRole) {
          return {
            ...p,
            permissions: {
              ...p.permissions,
              [module]: {
                ...p.permissions[module],
                [action]: !p.permissions[module]?.[action],
              },
            },
          };
        }
        return p;
      }),
    );
    setHasChanges(true);
  };

  const handleToggleChildPermission = (
    module: Module,
    childKey: string,
    action: PermissionAction,
  ) => {
    setPermissions(
      permissions.map((p) => {
        if (p.name === selectedRole) {
          const modulePerms = p.permissions[module];
          return {
            ...p,
            permissions: {
              ...p.permissions,
              [module]: {
                ...modulePerms,
                children: {
                  ...modulePerms.children,
                  [childKey]: {
                    ...modulePerms.children?.[childKey],
                    [action]: !modulePerms.children?.[childKey]?.[action],
                  },
                },
              },
            },
          };
        }
        return p;
      }),
    );
    setHasChanges(true);
  };

  const handleSelectAll = (module: Module) => {
    setPermissions(
      permissions.map((p) => {
        if (p.name === selectedRole) {
          return {
            ...p,
            permissions: {
              ...p.permissions,
              [module]: {
                ...p.permissions[module],
                view: true,
                create: true,
                edit: true,
                delete: true,
              },
            },
          };
        }
        return p;
      }),
    );
    setHasChanges(true);
  };

  const handleDeselectAll = (module: Module) => {
    setPermissions(
      permissions.map((p) => {
        if (p.name === selectedRole) {
          return {
            ...p,
            permissions: {
              ...p.permissions,
              [module]: {
                ...p.permissions[module],
                view: false,
                create: false,
                edit: false,
                delete: false,
              },
            },
          };
        }
        return p;
      }),
    );
    setHasChanges(true);
  };

  const handleSave = () => {
    // In a real app, save to backend
    console.log("Saving permissions:", permissions);
    setHasChanges(false);
    // Show success notification
  };

  // ============================================
  // Role Management Handlers
  // ============================================

  const handleAddRole = () => {
    setEditingRole(null);
    setRoleFormData({ name: "", description: "" });
    setIsRoleModalOpen(true);
  };

  const handleEditRole = (role: RolePermission) => {
    setEditingRole(role);
    setRoleFormData({
      name: role.name,
      description: role.description || "",
    });
    setIsRoleModalOpen(true);
  };

  const handleDeleteRole = (role: RolePermission) => {
    setRoleToDelete(role);
    setIsDeleteDialogOpen(true);
  };

  const confirmDeleteRole = () => {
    if (roleToDelete) {
      roleApi
        .delete(roleToDelete._id)
        .then(() => {
          fetchRoles(); // Refresh roles after deletion
          setRoleToDelete(null);
          setHasChanges(true);
        })
        .catch((error) => {
          console.error("Failed to delete role:", error);
          // Show error notification
        });
      // setPermissions(permissions.filter((p) => p.name !== roleToDelete.name));
      // if (selectedRole === roleToDelete.name && permissions.length > 1) {
      //   setSelectedRole(
      //     permissions.find((p) => p.name !== roleToDelete.name)?.name ||
      //       "agent",
      //   );
      // }
    }
  };

  const handleSubmitRole = () => {
    const roleName = roleFormData.name.toLowerCase().replace(/\s+/g, "_");

    if (editingRole) {
      // Update existing role via API
      roleApi
        .update(editingRole._id, {
          name: roleName,
          description: roleFormData.description,
        })
        .then(() => {
          fetchRoles();
          if (selectedRole === editingRole.name) {
            setSelectedRole(roleName as any);
          }
        })
        .catch((error) => {
          console.error("Failed to update role:", error);
        });
    } else {
      // Add new role
      const newRole: CreateRoleRequest = {
        name: roleName as any,
        description: roleFormData.description,
        // permissions: createDefaultPermissions(),
      };
      roleApi
        .create(newRole)
        .then(() => {
          fetchRoles(); // Refresh roles after creation
        })
        .catch((error) => {
          console.error("Failed to create role:", error);
          // Show error notification
        });
    }

    setIsRoleModalOpen(false);
    setHasChanges(true);
  };

  useEffect(() => {
    fetchRoles();
  }, []);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile Permissions"
        description="Configure role-based access control and manage roles"
        action={
          hasChanges ? (
            <button
              onClick={handleSave}
              className="btn-primary flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          ) : undefined
        }
      />

      {/* Role Management Section */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold">Manage Roles</h3>
            <p className="text-sm text-gray-400 mt-1">
              Create, update, or delete user roles
            </p>
          </div>
          <button
            onClick={handleAddRole}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Role
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 font-medium">Role Name</th>
                <th className="text-left py-3 px-4 font-medium">
                  Permissions Summary
                </th>
                <th className="text-right py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {permissions.map((role) => {
                const totalPermissions = Object.values(role.permissions).reduce(
                  (acc, modulePerms) => {
                    const topLevel = (["view", "create", "edit", "delete"] as PermissionAction[])
                      .filter((a) => modulePerms[a]).length;
                    const childTotal = modulePerms.children
                      ? Object.values(modulePerms.children).reduce(
                          (ca, cp) =>
                            ca + (["view", "create", "edit", "delete"] as PermissionAction[]).filter((a) => cp[a]).length,
                          0,
                        )
                      : 0;
                    return acc + topLevel + childTotal;
                  },
                  0,
                );
                const maxPermissions = Object.values(role.permissions).reduce(
                  (acc, modulePerms) => {
                    const topLevel = (["view", "create", "edit", "delete"] as PermissionAction[])
                      .filter((a) => modulePerms[a] !== undefined).length;
                    const childTotal = modulePerms.children
                      ? Object.values(modulePerms.children).reduce(
                          (ca, cp) =>
                            ca + (["view", "create", "edit", "delete"] as PermissionAction[]).filter((a) => cp[a] !== undefined).length,
                          0,
                        )
                      : 0;
                    return acc + topLevel + childTotal;
                  },
                  0,
                );

                return (
                  <tr
                    key={role.name}
                    className="border-b border-gray-800 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <span className="font-medium capitalize">
                        {role.name.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-dark-800 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-primary-500 h-full transition-all"
                            style={{
                              width: `${(totalPermissions / maxPermissions) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-sm text-gray-400">
                          {totalPermissions}/{maxPermissions}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => handleEditRole(role)}
                          className="p-2 hover:bg-white/5 rounded transition-colors"
                          title="Edit role"
                        >
                          <Edit2 className="w-4 h-4 text-gray-400 hover:text-primary-400" />
                        </button>
                        <button
                          onClick={() => handleDeleteRole(role)}
                          className="p-2 hover:bg-white/5 rounded transition-colors"
                          title="Delete role"
                        >
                          <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Selector */}
      <div className="glass-card p-6">
        <label className="block text-sm font-medium mb-3">
          Select Role to Configure
        </label>
        <div className="flex gap-3">
          {permissions.map((p) => (
            <button
              key={p.name}
              onClick={() => setSelectedRole(p.name)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedRole === p.name
                  ? "bg-primary-500 text-white"
                  : "glass-card hover:bg-white/10"
              }`}
            >
              {p.name.charAt(0).toUpperCase() + p.name.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Permission Matrix */}
      {currentPermission && (
        <div className="glass-card p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Module</th>
                  {actions.map((action) => (
                    <th
                      key={action.key}
                      className="text-center py-3 px-4 font-medium"
                    >
                      {action.label}
                    </th>
                  ))}
                  <th className="text-right py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {modules.map((module) => {
                  const modulePerms = currentPermission.permissions[module.key];
                  const topLevelActions: PermissionAction[] = ["view", "create", "edit", "delete"];
                  const allSelected = topLevelActions.every((a) => modulePerms?.[a]);
                  const noneSelected = topLevelActions.every((a) => !modulePerms?.[a]);
                  const hasChildren = modulePerms?.children && Object.keys(modulePerms.children).length > 0;
                  const isExpanded = expandedModules.has(module.key);

                  return (
                    <React.Fragment key={module.key}>
                      <tr className="border-b border-gray-800 hover:bg-white/5 transition-colors">
                        <td className="py-3 px-4 font-medium">
                          <div className="flex items-center gap-2">
                            {hasChildren ? (
                              <button
                                onClick={() => toggleExpand(module.key)}
                                className="text-gray-400 hover:text-gray-200 transition-colors"
                                title={isExpanded ? "Collapse" : "Expand children"}
                              >
                                {isExpanded ? (
                                  <ChevronDown className="w-4 h-4" />
                                ) : (
                                  <ChevronRight className="w-4 h-4" />
                                )}
                              </button>
                            ) : (
                              <span className="w-4" />
                            )}
                            {module.label}
                          </div>
                        </td>
                        {actions.map((action) => (
                          <td key={action.key} className="text-center py-3 px-4">
                            {modulePerms?.[action.key] !== undefined ? (
                              <label className="inline-flex items-center justify-center cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={!!modulePerms[action.key]}
                                  onChange={() =>
                                    handleTogglePermission(module.key, action.key)
                                  }
                                  className="w-5 h-5 accent-primary-500 cursor-pointer"
                                />
                              </label>
                            ) : (
                              <span className="text-gray-600">—</span>
                            )}
                          </td>
                        ))}
                        <td className="text-right py-3 px-4">
                          <div className="flex gap-2 justify-end">
                            {!allSelected && (
                              <button
                                onClick={() => handleSelectAll(module.key)}
                                className="text-xs text-primary-400 hover:text-primary-300 font-medium"
                              >
                                Select All
                              </button>
                            )}
                            {!noneSelected && (
                              <button
                                onClick={() => handleDeselectAll(module.key)}
                                className="text-xs text-gray-400 hover:text-gray-300 font-medium"
                              >
                                Clear All
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>

                      {/* Children rows */}
                      {hasChildren && isExpanded &&
                        Object.entries(modulePerms.children!).map(([childKey, childPerms]) => (
                          <tr
                            key={`${module.key}-${childKey}`}
                            className="border-b border-gray-800/50 bg-white/[0.02] hover:bg-white/5 transition-colors"
                          >
                            <td className="py-2 px-4 pl-12 text-sm text-gray-400">
                              {childKey.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                            </td>
                            {actions.map((action) => (
                              <td key={action.key} className="text-center py-2 px-4">
                                {childPerms[action.key] !== undefined ? (
                                  <label className="inline-flex items-center justify-center cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={!!childPerms[action.key]}
                                      onChange={() =>
                                        handleToggleChildPermission(module.key, childKey, action.key)
                                      }
                                      className="w-4 h-4 accent-primary-500 cursor-pointer"
                                    />
                                  </label>
                                ) : (
                                  <span className="text-gray-700">—</span>
                                )}
                              </td>
                            ))}
                            <td />
                          </tr>
                        ))}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Permission Summary */}
      <div className="glass-card p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary-400" />
          Permission Summary for{" "}
          {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
        </h3>
        <div className="space-y-2 text-sm text-gray-400">
          {modules.map((module) => {
            const modulePerms = currentPermission?.permissions[module.key];
            const enabledActions = modulePerms
              ? (["view", "create", "edit", "delete"] as PermissionAction[])
                  .filter((a) => modulePerms[a])
              : [];

            const childrenSummary = modulePerms?.children
              ? Object.entries(modulePerms.children)
                  .map(([childKey, childPerms]) => {
                    const childEnabled = (["view", "create", "edit", "delete"] as PermissionAction[])
                      .filter((a) => childPerms[a]);
                    if (childEnabled.length === 0) return null;
                    return `${childKey.replace(/_/g, " ")} (${childEnabled.join(", ")})`;
                  })
                  .filter(Boolean)
              : [];

            return (
              <div key={module.key} className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-300 w-24">
                    {module.label}:
                  </span>
                  {enabledActions.length > 0 ? (
                    <span>{enabledActions.join(", ")}</span>
                  ) : (
                    <span className="text-red-400">No access</span>
                  )}
                </div>
                {childrenSummary.length > 0 && (
                  <div className="pl-26 ml-24 text-xs text-gray-500 space-y-0.5">
                    {childrenSummary.map((s) => (
                      <div key={s} className="pl-2 border-l border-gray-700">
                        {s}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {hasChanges && (
        <div className="glass-card p-4 border border-yellow-500/30 bg-yellow-500/10">
          <p className="text-sm text-yellow-400">
            ⚠️ You have unsaved changes. Click "Save Changes" to apply them.
          </p>
        </div>
      )}

      {/* Role Modal */}
      <SettingsModal
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
        title={editingRole ? "Edit Role" : "Add New Role"}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Role Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="input-field"
              value={roleFormData.name}
              onChange={(e) =>
                setRoleFormData({ ...roleFormData, name: e.target.value })
              }
              placeholder="e.g., Sales Representative"
              required
            />
            <p className="text-xs text-gray-400 mt-1">
              Role name will be converted to lowercase with underscores
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Description (Optional)
            </label>
            <textarea
              className="input-field"
              value={roleFormData.description}
              onChange={(e) =>
                setRoleFormData({
                  ...roleFormData,
                  description: e.target.value,
                })
              }
              placeholder="Brief description of this role"
              rows={3}
            />
          </div>

          <div className="glass-card p-3 border border-blue-500/30 bg-blue-500/10">
            <p className="text-sm text-blue-400">
              💡 After creating the role, configure its permissions in the
              Permission Matrix below.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setIsRoleModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmitRole}
              className="btn-primary flex-1"
              disabled={!roleFormData.name.trim()}
            >
              {editingRole ? "Update" : "Create"}
            </button>
          </div>
        </div>
      </SettingsModal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={confirmDeleteRole}
        title="Delete Role"
        message={`Are you sure you want to delete the "${roleToDelete?.name.replace(/_/g, " ")}" role? This action cannot be undone. Users with this role will need to be reassigned.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

import React, { useState } from "react";
import { Users } from "lucide-react";
import { PageHeader } from "../../components/PageHeader";
import { DataTable } from "../../components/DataTable";
import { SettingsModal } from "../../components/SettingsModal";
import { ConfirmDialog } from "../components";
import type { CreateTeamRequest, Team } from "../../../api/types";
import { mockTeams, mockUsers, getUserName } from "../mock";
import { teamsApi } from "../../../api/teams";

export const ManageTeamsPage: React.FC = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [teamToDelete, setTeamToDelete] = useState<Team | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    leaderId: "",
    memberIds: [] as string[],
  });

  const handleAdd = () => {
    setEditingTeam(null);
    setFormData({
      name: "",
      description: "",
      leaderId: "",
      memberIds: [],
    });
    setIsModalOpen(true);
  };

  const handleEdit = (team: Team) => {
    setEditingTeam(team);
    setFormData({
      name: team.name,
      description: team.description || "",
      leaderId: team.leaderId || "",
      memberIds: team.memberIds,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (team: Team) => {
    setTeamToDelete(team);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (teamToDelete) {
      setTeams(teams.filter((t) => t.id !== teamToDelete.id));
      setTeamToDelete(null);
    }
  };

  const handleSubmit = () => {
    if (editingTeam) {
      // Update existing team
      setTeams(
        teams.map((t) => (t.id === editingTeam.id ? { ...t, ...formData } : t)),
      );
    } else {
      // Add new team
      console.log("Submitting new team:", formData);
      return;
      const newTeam: CreateTeamRequest = {
        ...formData,
      };

      teamsApi
        .create(newTeam)
        .then((createdTeam) => {})
        .catch((error) => {
          console.error("Error creating team:", error);
        });
      // setTeams([...teams, newTeam]);
    }
    setIsModalOpen(false);
  };

  const handleToggleMember = (memberId: string) => {
    setFormData((prev) => ({
      ...prev,
      memberIds: prev.memberIds.includes(memberId)
        ? prev.memberIds.filter((id) => id !== memberId)
        : [...prev.memberIds, memberId],
    }));
  };

  const columns = [
    {
      key: "name" as keyof Team,
      label: "Team Name",
      render: (team: Team) => (
        <div>
          <p className="font-medium">{team.name}</p>
          <p className="text-xs text-gray-400">{team.description}</p>
        </div>
      ),
    },
    {
      key: "leaderId" as keyof Team,
      label: "Team Leader",
      render: (team: Team) => (
        <span className="text-sm">{getUserName(team.leaderId)}</span>
      ),
    },
    {
      key: "memberIds" as keyof Team,
      label: "Members",
      render: (team: Team) => (
        <span className="text-sm text-gray-400">
          {team.memberIds.length} members
        </span>
      ),
    },
  ];

  // Filter available members (exclude those already in the team for cleaner UI)
  const availableMembers = mockUsers.filter((user) => user.role !== "admin");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Teams"
        description="Create and organize teams"
        action={
          <button
            onClick={handleAdd}
            className="btn-primary flex items-center gap-2"
          >
            <Users className="w-4 h-4" />
            Add Team
          </button>
        }
      />

      <DataTable
        data={teams}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <SettingsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTeam ? "Edit Team" : "Add New Team"}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Team Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="input-field"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g., Sales Team A"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              className="input-field"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Brief description of the team"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Team Leader <span className="text-red-500">*</span>
            </label>
            <select
              className="input-field"
              value={formData.leaderId}
              onChange={(e) =>
                setFormData({ ...formData, leaderId: e.target.value })
              }
            >
              <option value="" className="bg-dark-800 text-gray-100">
                Select Leader
              </option>
              {mockUsers
                .filter((u) => u.role === "manager" || u.role === "admin")
                .map((user) => (
                  <option
                    key={user.id}
                    value={user.id}
                    className="bg-dark-800 text-gray-100"
                  >
                    {user.firstName} {user.lastName} ({user.role})
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Team Members
            </label>
            <div className="glass-card p-4 max-h-64 overflow-y-auto space-y-2">
              {availableMembers.map((user) => (
                <label
                  key={user.id}
                  className="flex items-center gap-3 p-2 rounded hover:bg-white/5 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={formData.memberIds.includes(user.id)}
                    onChange={() => handleToggleMember(user.id)}
                    className="w-4 h-4 accent-primary-500"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs text-gray-400">
                      {user.email} • {user.role}
                    </p>
                  </div>
                </label>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2">
              {formData.memberIds.length} member(s) selected
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="btn-primary flex-1"
              disabled={!formData.name || !formData.leaderId}
            >
              {editingTeam ? "Update" : "Create"}
            </button>
          </div>
        </div>
      </SettingsModal>

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Team"
        message={`Are you sure you want to delete ${teamToDelete?.name}? Team members will remain in the system.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

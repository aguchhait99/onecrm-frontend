import React, { useEffect, useState, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { fetchLeads, createLead, updateLeadById, deleteLeadById, updateLeadPipelineStage } from '../store/slices/leadsSlice';
import type { Lead, PipelineStage } from '../types';
import type { CreateLeadRequest, UpdateLeadRequest } from '../api';
import { pipelinesApi } from '../api/pipelines.api';
import type { PipelineApi, PipelineStageApi } from '../api/types';
import { Modal } from '../components/Modal';
import { Badge } from '../components/Badge';
import { SkeletonTable } from '../components/Skeleton';
import { Plus, Search, MoreVertical, Edit, Trash2, Mail, Phone, Building2, LayoutGrid, List } from 'lucide-react';
import { Menu } from '@headlessui/react';
import { KanbanBoard } from '../components/kanban/KanbanBoard';

const statusColors: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  new: 'info',
  contacted: 'warning',
  qualified: 'success',
  lost: 'danger',
};

export const Leads: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: leads, loading, error } = useAppSelector((state) => state.leads);
  const { isMobile } = useAppSelector((state) => state.ui);
  const { user } = useAppSelector((state) => state.auth);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
  
  // Pipeline and stage data
  const [pipelines, setPipelines] = useState<PipelineApi[]>([]);
  const [stages, setStages] = useState<PipelineStageApi[]>([]);
  const [loadingPipelines, setLoadingPipelines] = useState(false);
  const [loadingStages, setLoadingStages] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    title: '',
    status: 'NEW' as const,
    value: 0,
    tags: [] as string[],
    pipelineId: '',
    stageId: '',
    assignedToId: '',
  });

  useEffect(() => {
    dispatch(fetchLeads());
    fetchPipelines();
  }, [dispatch]);

  // Fetch pipelines
  const fetchPipelines = async () => {
    try {
      setLoadingPipelines(true);
      const data = await pipelinesApi.getAll();
      console.log('Fetched pipelines:', data);
      setPipelines(data.data);
      
      // Set default pipeline if available
      const defaultPipeline = data.data.find(p => p.isDefault) || data.data[0];
      if (defaultPipeline && !formData.pipelineId) {
        setFormData(prev => ({ ...prev, pipelineId: defaultPipeline._id }));
        fetchStages(defaultPipeline._id);
      }
    } catch (error) {
      console.error('Error fetching pipelines:', error);
    } finally {
      setLoadingPipelines(false);
    }
  };

  // Fetch stages for selected pipeline
  const fetchStages = async (pipelineId: string) => {
    if (!pipelineId) {
      setStages([]);
      return;
    }
    
    try {
      setLoadingStages(true);
      const data = await pipelinesApi.getStages(pipelineId);
      setStages(data.data);
      
      // Set first stage as default if not editing
      if (data.data.length > 0 && !editingLead) {
        setFormData(prev => ({ ...prev, stageId: data.data[0]._id }));
      }
    } catch (error) {
      console.error('Error fetching stages:', error);
    } finally {
      setLoadingStages(false);
    }
  };

  // Handle pipeline change
  const handlePipelineChange = (pipelineId: string) => {
    setFormData(prev => ({ ...prev, pipelineId, stageId: '' }));
    fetchStages(pipelineId);
  };

  /**
   * Handle lead pipeline stage change with optimistic updates
   */
  const handleLeadStageChange = useCallback(async (leadId: string, newStage: PipelineStage) => {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    const originalStage = lead.pipelineStage;

    // Optimistic update
    dispatch(updateLeadPipelineStage({ leadId, stage: newStage }));

    try {
      // TODO: Implement stage mapping to stageId when pipelines API is available
      // For now, just update the lead with the stage info
      await dispatch(updateLeadById({
        id: leadId,
        data: { /* stageId would go here */ }
      }));
    } catch (error) {
      // Revert on failure
      dispatch(updateLeadPipelineStage({ leadId, stage: originalStage }));
      console.error('Error updating lead pipeline stage:', error);
    }
  }, [leads, dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingLead) {
        const updateData: UpdateLeadRequest = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          title: formData.title,
          status: formData.status,
          value: formData.value,
          tags: formData.tags,
          stageId: formData.stageId || undefined,
        };
        await dispatch(updateLeadById({ id: editingLead.id, data: updateData }));
      } else {
        const newLeadData: CreateLeadRequest = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          title: formData.title,
          value: formData.value,
          tags: formData.tags,
          pipelineId: formData.pipelineId || undefined,
          stageId: formData.stageId || undefined,
          assignedToId: formData.assignedToId || undefined,
        };
        await dispatch(createLead(newLeadData));
      }
      
      closeModal();
    } catch (error) {
      console.error('Error saving lead:', error);
    }
  };

  const handleEdit = (lead: Lead) => {
    setEditingLead(lead);
    const [firstName, ...lastNameParts] = lead.name.split(' ');
    
    // Get pipelineId and stageId from the lead if available
    const pipelineId = lead.pipelineId || pipelines.find(p => p.isDefault)?._id || '';
    const stageId = lead.stageId || '';
    
    setFormData({
      firstName,
      lastName: lastNameParts.join(' '),
      email: lead.email,
      phone: lead.phone,
      company: lead.company,
      title: '',
      status: lead.status.toUpperCase() as typeof formData.status,
      value: lead.value,
      tags: [],
      pipelineId,
      stageId,
      assignedToId: lead.assignedToId || user?._id || '',
    });
    
    // Load stages for the pipeline
    if (pipelineId) {
      fetchStages(pipelineId);
    }
    
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this lead?')) {
      try {
        await dispatch(deleteLeadById(id));
      } catch (error) {
        console.error('Error deleting lead:', error);
      }
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingLead(null);
    const defaultPipeline = pipelines.find(p => p.isDefault) || pipelines[0];
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      title: '',
      status: 'NEW',
      value: 0,
      tags: [],
      pipelineId: defaultPipeline?._id || '',
      stageId: stages[0]?._id || '',
      assignedToId: user?._id || '',
    });
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Leads Pipeline</h1>
          <p className="text-gray-400">Manage and track your sales leads through the pipeline</p>
        </div>
        <div className="flex gap-3">
          {/* View Toggle */}
          <div className="flex glass-card rounded-lg p-1">
            <button
              onClick={() => setViewMode('kanban')}
              className={`
                px-3 py-2 rounded-md flex items-center gap-2 transition-colors
                ${viewMode === 'kanban' ? 'bg-indigo-500 text-white' : 'text-gray-400 hover:text-white'}
              `}
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="text-sm">Kanban</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`
                px-3 py-2 rounded-md flex items-center gap-2 transition-colors
                ${viewMode === 'list' ? 'bg-indigo-500 text-white' : 'text-gray-400 hover:text-white'}
              `}
            >
              <List className="w-4 h-4" />
              <span className="text-sm">List</span>
            </button>
          </div>
          
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {/* Error Toast */}
      {error && (
        <div className="glass-card bg-red-500/20 border-2 border-red-500/50 p-4 rounded-lg animate-slide-up">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <p className="text-red-400 font-medium">{error}</p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="glass-card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-11"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="glass-card px-4 py-2 rounded-lg text-gray-100"
          >
            <option value="all" className="bg-dark-800 text-gray-100">All Status</option>
            <option value="new" className="bg-dark-800 text-gray-100">New</option>
            <option value="contacted" className="bg-dark-800 text-gray-100">Contacted</option>
            <option value="qualified" className="bg-dark-800 text-gray-100">Qualified</option>
            <option value="lost" className="bg-dark-800 text-gray-100">Lost</option>
          </select>
        </div>
      </div>

      {/* Content - Kanban or List View */}
      {loading ? (
        <SkeletonTable />
      ) : viewMode === 'kanban' ? (
        /* Kanban Board View */
        <KanbanBoard
          leads={filteredLeads}
          onLeadStageChange={handleLeadStageChange}
          onEditLead={handleEdit}
        />
      ) : isMobile ? (
        /* Mobile Card View */
        <div className="space-y-4">
          {filteredLeads.map((lead) => (
            <div key={lead.id} className="glass-card-hover p-4 animate-slide-up">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{lead.name}</h3>
                  <p className="text-sm text-gray-400">{lead.company}</p>
                </div>
                <Menu as="div" className="relative">
                  <Menu.Button className="p-2 hover:bg-white/5 rounded-lg">
                    <MoreVertical className="w-5 h-5" />
                  </Menu.Button>
                  <Menu.Items className="absolute right-0 mt-2 w-48 glass-card p-2 focus:outline-none z-10">
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          onClick={() => handleEdit(lead)}
                          className={`${active ? 'bg-white/5' : ''} flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm`}
                        >
                          <Edit className="w-4 h-4" />
                          Edit
                        </button>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          onClick={() => handleDelete(lead.id)}
                          className={`${active ? 'bg-red-500/10' : ''} flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-red-400`}
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      )}
                    </Menu.Item>
                  </Menu.Items>
                </Menu>
              </div>
              
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Mail className="w-4 h-4" />
                  <span>{lead.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Phone className="w-4 h-4" />
                  <span>{lead.phone}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <Badge variant={statusColors[lead.status]}>
                  {lead.status}
                </Badge>
                <span className="text-sm font-semibold">
                  ${lead.value.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Desktop Table View */
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-white/10">
                <tr>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Name</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Company</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Contact</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Pipeline</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Value</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Source</th>
                  <th className="text-right p-4 text-sm font-medium text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div className="font-medium">{lead.name}</div>
                      <div className="text-sm text-gray-400">{lead.assignedTo}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-gray-500" />
                        <span>{lead.company}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm">{lead.email}</div>
                      <div className="text-sm text-gray-400">{lead.phone}</div>
                    </td>
                    <td className="p-4">
                      <Badge variant={statusColors[lead.status]}>
                        {lead.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-gray-300">{lead.pipelineStage || 'Open'}</span>
                    </td>
                    <td className="p-4 font-semibold">
                      ${lead.value.toLocaleString()}
                    </td>
                    <td className="p-4 text-sm text-gray-400">
                      {lead.source}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(lead)}
                          className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(lead.id)}
                          className="p-2 hover:bg-red-500/10 text-red-400 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredLeads.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              No leads found
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingLead ? 'Edit Lead' : 'Add New Lead'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Company</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="input-field"
                placeholder="e.g., CTO"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as typeof formData.status })}
                className="input-field"
              >
                <option value="NEW" className="bg-dark-800 text-gray-100">New</option>
                <option value="CONTACTED" className="bg-dark-800 text-gray-100">Contacted</option>
                <option value="QUALIFIED" className="bg-dark-800 text-gray-100">Qualified</option>
                <option value="UNQUALIFIED" className="bg-dark-800 text-gray-100">Unqualified</option>
                <option value="LOST" className="bg-dark-800 text-gray-100">Lost</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Value ($)</label>
              <input
                type="number"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
                className="input-field"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Pipeline</label>
              <select
                value={formData.pipelineId}
                onChange={(e) => handlePipelineChange(e.target.value)}
                className="input-field"
                disabled={loadingPipelines}
                required
              >
                <option value="" className="bg-dark-800 text-gray-100">Select Pipeline</option>
                {pipelines.map((pipeline) => (
                  <option key={pipeline._id} value={pipeline._id} className="bg-dark-800 text-gray-100">
                    {pipeline.name} {pipeline.isDefault ? '(Default)' : ''}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Stage</label>
              <select
                value={formData.stageId}
                onChange={(e) => setFormData({ ...formData, stageId: e.target.value })}
                className="input-field"
                disabled={!formData.pipelineId || loadingStages}
                required
              >
                <option value="" className="bg-dark-800 text-gray-100">Select Stage</option>
                {stages.map((stage) => (
                  <option key={stage._id} value={stage._id} className="bg-dark-800 text-gray-100">
                    {stage.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Owner</label>
              <select
                value={formData.assignedToId}
                onChange={(e) => setFormData({ ...formData, assignedToId: e.target.value })}
                className="input-field"
              >
                <option value="" className="bg-dark-800 text-gray-100">Assign to...</option>
                {user && (
                  <option value={user.id} className="bg-dark-800 text-gray-100">
                    {user.name} (Me)
                  </option>
                )}
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={closeModal} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1" disabled={loading}>
              {loading ? 'Saving...' : editingLead ? 'Update Lead' : 'Create Lead'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { fetchDeals, createDeal, updateDealById } from '../store/slices/dealsSlice';
import type { Deal } from '../types';
import { Modal } from '../components/Modal';
import { Badge } from '../components/Badge';
import { Plus, DollarSign, Calendar, User, MoreVertical, TrendingUp } from 'lucide-react';
import { DndContext, type DragEndEvent, PointerSensor, useSensor, useSensors, closestCorners } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';

const stages = [
  { id: 'prospecting', label: 'Prospecting', color: 'bg-gray-500' },
  { id: 'qualification', label: 'Qualification', color: 'bg-blue-500' },
  { id: 'proposal', label: 'Proposal', color: 'bg-yellow-500' },
  { id: 'negotiation', label: 'Negotiation', color: 'bg-orange-500' },
  { id: 'closed-won', label: 'Closed Won', color: 'bg-green-500' },
];

const DealCard: React.FC<{ deal: Deal; onClick: () => void }> = ({ deal, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="glass-card-hover p-4 cursor-pointer mb-3 animate-slide-up touch-manipulation active:scale-95 transition-transform"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-sm line-clamp-2">{deal.title}</h3>
        <button className="p-1 hover:bg-white/5 rounded">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
      
      <p className="text-xs text-gray-400 mb-3">{deal.company}</p>
      
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <DollarSign className="w-4 h-4 text-green-400" />
          <span className="font-semibold">${deal.value.toLocaleString()}</span>
        </div>
        
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <User className="w-3 h-3" />
          <span>{deal.contact}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <TrendingUp className="w-3 h-3" />
            <span>{deal.probability}%</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Calendar className="w-3 h-3" />
            <span>{new Date(deal.closeDate).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Deals: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: deals } = useAppSelector((state) => state.deals);
  const { isMobile } = useAppSelector((state) => state.ui);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    value: 0,
    company: '',
    contact: '',
    probability: 50,
    closeDate: '',
    assignedTo: 'John Doe',
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  useEffect(() => {
    dispatch(fetchDeals(undefined));
  }, []);

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) return;
    
    const dealId = active.id as string;
    const newStage = over.id as Deal['stage'];
    
    const deal = deals.find((d: Deal) => d.id === dealId);
    if (!deal || deal.stage === newStage) return;
    
    try {
      // TODO: Map stage to stageId from pipeline configuration
      await dispatch(updateDealById({ id: dealId, data: { stageId: newStage } })).unwrap();
    } catch (error) {
      console.error('Error updating deal:', error);
    }
  };

  const handleCreateDeal = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // TODO: Get pipelineId and stageId from configuration
      await dispatch(createDeal({
        name: formData.title,
        pipelineId: 'default-pipeline-id', // TODO: Get from pipeline config
        stageId: 'default-stage-id', // TODO: Get from pipeline config
        value: formData.value,
        company: formData.company,
        contactName: formData.contact,
        expectedCloseDate: formData.closeDate,
      })).unwrap();
      setIsCreateModalOpen(false);
      setFormData({
        title: '',
        value: 0,
        company: '',
        contact: '',
        probability: 50,
        closeDate: '',
        assignedTo: 'John Doe',
      });
    } catch (error) {
      console.error('Error creating deal:', error);
    }
  };

  const getDealsByStage = (stage: string) => {
    return deals.filter((deal: Deal) => deal.stage === stage);
  };

  const getTotalValue = (stage: string) => {
    return getDealsByStage(stage).reduce((sum: number, deal: Deal) => sum + deal.value, 0);
  };

  return (
    <div className="space-y-6 animate-fade-in h-full flex flex-col">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Deals Pipeline</h1>
          <p className="text-gray-400">Manage your sales pipeline</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Deal</span>
        </button>
      </div>

      {/* Pipeline Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
        {stages.map((stage) => {
          const stageDeals = getDealsByStage(stage.id);
          const totalValue = getTotalValue(stage.id);
          
          return (
            <div key={stage.id} className="glass-card p-4">
              <div className={`w-2 h-2 ${stage.color} rounded-full mb-2`} />
              <p className="text-xs text-gray-400 mb-1">{stage.label}</p>
              <p className="text-lg font-bold">{stageDeals.length}</p>
              <p className="text-xs text-gray-500">${(totalValue / 1000).toFixed(0)}K</p>
            </div>
          );
        })}
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-hidden">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragEnd={handleDragEnd}
        >
          <div
            className={`
              h-full overflow-x-auto overflow-y-hidden scrollbar-thin pb-4
              ${isMobile ? 'snap-x snap-mandatory' : ''}
            `}
          >
            <div className={`flex gap-4 h-full ${isMobile ? 'min-w-max' : ''}`}>
              {stages.map((stage) => {
                const stageDeals = getDealsByStage(stage.id);
                
                return (
                  <div
                    key={stage.id}
                    className={`
                      flex-shrink-0 flex flex-col
                      ${isMobile ? 'w-[85vw] snap-center' : 'flex-1'}
                    `}
                  >
                    <div className="glass-card p-4 mb-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 ${stage.color} rounded-full`} />
                        <h3 className="font-semibold">{stage.label}</h3>
                        <span className="text-sm text-gray-400">({stageDeals.length})</span>
                      </div>
                    </div>

                    <SortableContext
                      items={stageDeals.map((d: Deal) => d.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      <div
                        id={stage.id}
                        className="flex-1 overflow-y-auto scrollbar-thin space-y-3 pr-2"
                      >
                        {stageDeals.map((deal: Deal) => (
                          <div key={deal.id} id={deal.id}>
                            <DealCard
                              deal={deal}
                              onClick={() => {
                                setSelectedDeal(deal);
                                setIsModalOpen(true);
                              }}
                            />
                          </div>
                        ))}
                        
                        {stageDeals.length === 0 && (
                          <div className="text-center py-8 text-gray-500 text-sm">
                            No deals
                          </div>
                        )}
                      </div>
                    </SortableContext>
                  </div>
                );
              })}
            </div>
          </div>
        </DndContext>
      </div>

      {/* Deal Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedDeal(null);
        }}
        title="Deal Details"
        size="lg"
      >
        {selectedDeal && (
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold mb-2">{selectedDeal.title}</h3>
              <p className="text-gray-400">{selectedDeal.company}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-4">
                <p className="text-sm text-gray-400 mb-1">Value</p>
                <p className="text-2xl font-bold text-green-400">
                  ${selectedDeal.value.toLocaleString()}
                </p>
              </div>
              <div className="glass-card p-4">
                <p className="text-sm text-gray-400 mb-1">Probability</p>
                <p className="text-2xl font-bold">{selectedDeal.probability}%</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Contact</span>
                <span className="font-medium">{selectedDeal.contact}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Assigned To</span>
                <span className="font-medium">{selectedDeal.assignedTo}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Close Date</span>
                <span className="font-medium">
                  {new Date(selectedDeal.closeDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Stage</span>
                <Badge variant="info">{selectedDeal.stage}</Badge>
              </div>
            </div>
            
            <div className="flex gap-3 pt-4">
              <button className="btn-secondary flex-1">Edit Deal</button>
              <button className="btn-primary flex-1">Send Proposal</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Create Deal Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New Deal"
        size="lg"
      >
        <form onSubmit={handleCreateDeal} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">Deal Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Company</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Contact</label>
              <input
                type="text"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Value ($)</label>
              <input
                type="number"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Probability (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={formData.probability}
                onChange={(e) => setFormData({ ...formData, probability: Number(e.target.value) })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Close Date</label>
              <input
                type="date"
                value={formData.closeDate}
                onChange={(e) => setFormData({ ...formData, closeDate: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Assigned To</label>
              <select
                value={formData.assignedTo}
                onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                className="input-field"
              >
                <option  value="John Doe">John Doe</option>
                <option  value="Jane Smith">Jane Smith</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1">
              Create Deal
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

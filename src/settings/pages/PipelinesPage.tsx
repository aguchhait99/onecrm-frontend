import React, { useState } from 'react';
import { Plus, GripVertical } from 'lucide-react';
import { PageHeader, SettingsModal } from '../components';
import type { Pipeline, PipelineStage } from '../types';
import { mockPipelines } from '../mock';

export const PipelinesPage: React.FC = () => {
  const [pipelines, setPipelines] = useState<Pipeline[]>(mockPipelines);
  const [selectedPipeline, setSelectedPipeline] = useState<Pipeline>(pipelines[0]);
  
  // Pipeline Modal
  const [isPipelineModalOpen, setIsPipelineModalOpen] = useState(false);
  const [editingPipeline, setEditingPipeline] = useState<Pipeline | null>(null);
  const [pipelineFormData, setPipelineFormData] = useState({
    name: '',
    description: '',
  });

  // Stage Modal
  const [isStageModalOpen, setIsStageModalOpen] = useState(false);
  const [editingStage, setEditingStage] = useState<PipelineStage | null>(null);
  const [stageFormData, setStageFormData] = useState({
    name: '',
    color: '#3b82f6',
    probability: 50,
  });

  // ============================================
  // Pipeline Handlers
  // ============================================

  const handleAddPipeline = () => {
    setEditingPipeline(null);
    setPipelineFormData({ name: '', description: '' });
    setIsPipelineModalOpen(true);
  };

  const handleEditPipeline = (pipeline: Pipeline) => {
    setEditingPipeline(pipeline);
    setPipelineFormData({
      name: pipeline.name,
      description: pipeline.description || '',
    });
    setIsPipelineModalOpen(true);
  };

  const handleSavePipeline = () => {
    if (editingPipeline) {
      setPipelines(pipelines.map(p =>
        p.id === editingPipeline.id
          ? { ...p, ...pipelineFormData }
          : p
      ));
      if (selectedPipeline.id === editingPipeline.id) {
        setSelectedPipeline({ ...selectedPipeline, ...pipelineFormData });
      }
    } else {
      const newPipeline: Pipeline = {
        id: Date.now().toString(),
        ...pipelineFormData,
        stages: [],
        isDefault: false,
      };
      setPipelines([...pipelines, newPipeline]);
    }
    setIsPipelineModalOpen(false);
  };

  const handleDeletePipeline = (pipeline: Pipeline) => {
    if (pipeline.isDefault) {
      alert('Cannot delete default pipeline');
      return;
    }
    if (confirm(`Are you sure you want to delete "${pipeline.name}"?`)) {
      setPipelines(pipelines.filter(p => p.id !== pipeline.id));
      if (selectedPipeline.id === pipeline.id) {
        setSelectedPipeline(pipelines[0]);
      }
    }
  };

  // ============================================
  // Stage Handlers
  // ============================================

  const handleAddStage = () => {
    setEditingStage(null);
    setStageFormData({ name: '', color: '#3b82f6', probability: 50 });
    setIsStageModalOpen(true);
  };

  const handleEditStage = (stage: PipelineStage) => {
    setEditingStage(stage);
    setStageFormData({
      name: stage.name,
      color: stage.color,
      probability: stage.probability,
    });
    setIsStageModalOpen(true);
  };

  const handleSaveStage = () => {
    if (editingStage) {
      // Update existing stage
      const updatedPipeline = {
        ...selectedPipeline,
        stages: selectedPipeline.stages.map(s =>
          s.id === editingStage.id
            ? { ...s, ...stageFormData }
            : s
        ),
      };
      setPipelines(pipelines.map(p =>
        p.id === selectedPipeline.id ? updatedPipeline : p
      ));
      setSelectedPipeline(updatedPipeline);
    } else {
      // Add new stage
      const newStage: PipelineStage = {
        id: Date.now().toString(),
        ...stageFormData,
        order: selectedPipeline.stages.length + 1,
      };
      const updatedPipeline = {
        ...selectedPipeline,
        stages: [...selectedPipeline.stages, newStage],
      };
      setPipelines(pipelines.map(p =>
        p.id === selectedPipeline.id ? updatedPipeline : p
      ));
      setSelectedPipeline(updatedPipeline);
    }
    setIsStageModalOpen(false);
  };

  const handleDeleteStage = (stage: PipelineStage) => {
    if (confirm(`Are you sure you want to delete stage "${stage.name}"?`)) {
      const updatedPipeline = {
        ...selectedPipeline,
        stages: selectedPipeline.stages.filter(s => s.id !== stage.id),
      };
      setPipelines(pipelines.map(p =>
        p.id === selectedPipeline.id ? updatedPipeline : p
      ));
      setSelectedPipeline(updatedPipeline);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Manage Pipelines"
        description="Configure sales pipelines and their stages"
        action={
          <button onClick={handleAddPipeline} className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            <span>Add Pipeline</span>
          </button>
        }
      />

      {/* Pipeline List */}
      <div className="glass-card p-4">
        <label className="block text-sm font-medium text-gray-300 mb-3">
          Select Pipeline
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {pipelines.map(pipeline => (
            <button
              key={pipeline.id}
              onClick={() => setSelectedPipeline(pipeline)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                selectedPipeline.id === pipeline.id
                  ? 'border-primary-500 bg-primary-500/10'
                  : 'border-white/10 hover:border-white/20 bg-white/5'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-200">{pipeline.name}</h4>
                  <p className="text-xs text-gray-400 mt-1">{pipeline.description}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {pipeline.stages.length} stage{pipeline.stages.length !== 1 ? 's' : ''}
                  </p>
                </div>
                {pipeline.isDefault && (
                  <span className="px-2 py-0.5 rounded text-xs bg-primary-500/20 text-primary-400">
                    Default
                  </span>
                )}
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEditPipeline(pipeline);
                  }}
                  className="text-xs text-primary-400 hover:text-primary-300"
                >
                  Edit
                </button>
                {!pipeline.isDefault && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePipeline(pipeline);
                    }}
                    className="text-xs text-red-400 hover:text-red-300"
                  >
                    Delete
                  </button>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Pipeline Stages */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold">{selectedPipeline.name}</h3>
            <p className="text-sm text-gray-400 mt-1">
              Manage stages in this pipeline
            </p>
          </div>
          <button
            onClick={handleAddStage}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Stage</span>
          </button>
        </div>

        {/* Stages List */}
        <div className="space-y-3">
          {selectedPipeline.stages.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p>No stages in this pipeline yet</p>
              <button
                onClick={handleAddStage}
                className="mt-4 text-primary-400 hover:text-primary-300"
              >
                Add your first stage
              </button>
            </div>
          ) : (
            selectedPipeline.stages.map((stage, index) => (
              <div
                key={stage.id}
                className="glass-card p-4 border border-white/10 hover:border-primary-500/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <GripVertical className="w-5 h-5 text-gray-500 cursor-move" />
                  
                  <div className="flex items-center gap-3 flex-1">
                    <div
                      className="w-8 h-8 rounded"
                      style={{ backgroundColor: stage.color }}
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-200">{stage.name}</h4>
                      <p className="text-xs text-gray-500">
                        Probability: {stage.probability}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">#{index + 1}</span>
                    <button
                      onClick={() => handleEditStage(stage)}
                      className="px-3 py-1 text-sm text-primary-400 hover:bg-primary-500/10 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteStage(stage)}
                      className="px-3 py-1 text-sm text-red-400 hover:bg-red-500/10 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Pipeline Modal */}
      <SettingsModal
        isOpen={isPipelineModalOpen}
        onClose={() => setIsPipelineModalOpen(false)}
        title={editingPipeline ? 'Edit Pipeline' : 'Add Pipeline'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Pipeline Name
            </label>
            <input
              type="text"
              value={pipelineFormData.name}
              onChange={(e) => setPipelineFormData({ ...pipelineFormData, name: e.target.value })}
              className="input-field"
              placeholder="e.g., Enterprise Sales Pipeline"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              value={pipelineFormData.description}
              onChange={(e) => setPipelineFormData({ ...pipelineFormData, description: e.target.value })}
              className="input-field"
              rows={3}
              placeholder="Brief description of this pipeline"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setIsPipelineModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSavePipeline}
              className="btn-primary flex-1"
              disabled={!pipelineFormData.name}
            >
              {editingPipeline ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </SettingsModal>

      {/* Stage Modal */}
      <SettingsModal
        isOpen={isStageModalOpen}
        onClose={() => setIsStageModalOpen(false)}
        title={editingStage ? 'Edit Stage' : 'Add Stage'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Stage Name
            </label>
            <input
              type="text"
              value={stageFormData.name}
              onChange={(e) => setStageFormData({ ...stageFormData, name: e.target.value })}
              className="input-field"
              placeholder="e.g., Qualification"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={stageFormData.color}
                onChange={(e) => setStageFormData({ ...stageFormData, color: e.target.value })}
                className="h-10 w-20 rounded border border-white/20 bg-transparent cursor-pointer"
              />
              <input
                type="text"
                value={stageFormData.color}
                onChange={(e) => setStageFormData({ ...stageFormData, color: e.target.value })}
                className="input-field flex-1"
                placeholder="#3b82f6"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Win Probability (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={stageFormData.probability}
              onChange={(e) => setStageFormData({ ...stageFormData, probability: Number(e.target.value) })}
              className="input-field"
              placeholder="50"
            />
            <p className="text-xs text-gray-500 mt-1">
              The likelihood of winning a deal at this stage (0-100%)
            </p>
          </div>
          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setIsStageModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveStage}
              className="btn-primary flex-1"
              disabled={!stageFormData.name}
            >
              {editingStage ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </SettingsModal>
    </div>
  );
};

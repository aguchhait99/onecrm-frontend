import React, { useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import type { Lead, PipelineStage } from '../../types';
import { LeadCard } from './LeadCard';

interface KanbanColumnProps {
  stage: PipelineStage;
  leads: Lead[];
  onEditLead?: (lead: Lead) => void;
}

const stageColors: Record<PipelineStage, string> = {
  'Open': 'bg-blue-500/20 border-blue-500/50',
  'Verified Contact': 'bg-purple-500/20 border-purple-500/50',
  'Warm Lead': 'bg-orange-500/20 border-orange-500/50',
  'Cold Lead': 'bg-cyan-500/20 border-cyan-500/50',
  'Follow Up': 'bg-green-500/20 border-green-500/50',
};

const stageIcons: Record<PipelineStage, string> = {
  'Open': '📬',
  'Verified Contact': '✓',
  'Warm Lead': '🔥',
  'Cold Lead': '❄️',
  'Follow Up': '📞',
};

/**
 * KanbanColumn - Droppable column for lead cards
 * 
 * Performance optimizations:
 * - Uses SortableContext for efficient sorting
 * - Memoized lead IDs to prevent re-renders
 * - Visual feedback on drag over
 * - Supports virtualization (can be added with react-window)
 */
export const KanbanColumn = React.memo<KanbanColumnProps>(({ stage, leads, onEditLead }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: stage,
    data: {
      type: 'column',
      stage,
    },
  });

  // Memoize lead IDs for SortableContext - critical for performance
  const leadIds = useMemo(() => leads.map(lead => lead.id), [leads]);

  return (
    <div className="flex flex-col h-full w-80 flex-shrink-0">
      {/* Column Header */}
      <div className={`
        px-4 py-3 rounded-t-lg border-2 border-b-0
        ${stageColors[stage]}
        transition-all duration-200
        ${isOver ? 'ring-2 ring-white/50 brightness-125' : ''}
      `}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">{stageIcons[stage]}</span>
            <h3 className="font-semibold text-sm">{stage}</h3>
          </div>
          <span className="text-xs bg-white/10 px-2 py-1 rounded-full">
            {leads.length}
          </span>
        </div>
      </div>

      {/* Column Content - Scrollable */}
      <div
        ref={setNodeRef}
        className={`
          flex-1 glass-card rounded-t-none rounded-b-lg p-3
          overflow-y-auto overflow-x-hidden
          border-2 border-t-0
          ${stageColors[stage]}
          ${isOver ? 'ring-2 ring-white/50 bg-white/5' : ''}
          transition-all duration-200
        `}
        style={{
          minHeight: '500px',
          maxHeight: 'calc(100vh - 280px)',
        }}
      >
        <SortableContext
          items={leadIds}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {leads.length === 0 ? (
              // Empty state
              <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                <div className="text-4xl mb-2 opacity-50">{stageIcons[stage]}</div>
                <p className="text-sm">No leads</p>
              </div>
            ) : (
              // Lead cards
              leads.map((lead) => (
                <LeadCard
                  key={lead.id}
                  lead={lead}
                  onEdit={onEditLead}
                />
              ))
            )}
          </div>
        </SortableContext>

        {/* Drop placeholder - shown when dragging over empty space */}
        {isOver && leads.length > 0 && (
          <div className="border-2 border-dashed border-white/30 rounded-lg p-4 mt-3">
            <p className="text-center text-sm text-gray-400">Drop here</p>
          </div>
        )}
      </div>
    </div>
  );
});

KanbanColumn.displayName = 'KanbanColumn';

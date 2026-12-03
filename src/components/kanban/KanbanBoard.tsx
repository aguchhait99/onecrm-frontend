import React, { useMemo, useCallback } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import type { Lead, PipelineStage } from '../../types';
import { KanbanColumn } from './KanbanColumn';
import { LeadCard } from './LeadCard';

interface KanbanBoardProps {
  leads: Lead[];
  onLeadStageChange: (leadId: string, newStage: PipelineStage) => void;
  onEditLead?: (lead: Lead) => void;
}

const PIPELINE_STAGES: PipelineStage[] = [
  'Open',
  'Verified Contact',
  'Warm Lead',
  'Cold Lead',
  'Follow Up',
];

/**
 * KanbanBoard - Main board component with drag-and-drop context
 * 
 * Performance optimizations:
 * - Memoized columns data to prevent recalculation
 * - Optimized sensors configuration
 * - Uses closestCorners collision detection for better UX
 * - Prevents unnecessary re-renders with useCallback
 * 
 * Features:
 * - Horizontal scrolling for columns
 * - Drag overlay for smooth visual feedback
 * - Keyboard accessibility
 * - Touch support via PointerSensor
 */
export const KanbanBoard = React.memo<KanbanBoardProps>(({
  leads,
  onLeadStageChange,
  onEditLead,
}) => {
  const [activeLead, setActiveLead] = React.useState<Lead | null>(null);

  // Configure sensors for drag interactions
  // PointerSensor supports both mouse and touch events
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // 8px movement required to start drag (prevents accidental drags)
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Group leads by pipeline stage - memoized for performance
  const leadsByStage = useMemo(() => {
    const grouped: Record<PipelineStage, Lead[]> = {
      'Open': [],
      'Verified Contact': [],
      'Warm Lead': [],
      'Cold Lead': [],
      'Follow Up': [],
    };

    leads.forEach((lead) => {
      const stage = lead.pipelineStage || 'Open'; // Default to 'Open' if not set
      if (grouped[stage]) {
        grouped[stage].push(lead);
      }
    });

    return grouped;
  }, [leads]);

  // Handle drag start - store the active lead for overlay
  const handleDragStart = useCallback((event: DragStartEvent) => {
    const { active } = event;
    const lead = active.data.current?.lead as Lead;
    
    if (lead && !lead.locked) {
      setActiveLead(lead);
    }
  }, []);

  // Handle drag end - update lead stage
  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    
    setActiveLead(null);

    if (!over) return;

    const leadId = active.id as string;
    const lead = active.data.current?.lead as Lead;
    
    // Prevent moving locked leads
    if (lead?.locked) return;

    // Determine the new stage
    let newStage: PipelineStage | null = null;

    // Check if dropped over a column
    if (over.data.current?.type === 'column') {
      newStage = over.data.current.stage as PipelineStage;
    }
    // Check if dropped over another lead (within same or different column)
    else if (over.data.current?.type === 'lead') {
      const overLead = over.data.current.lead as Lead;
      newStage = overLead.pipelineStage;
    }

    // Only update if stage changed
    if (newStage && newStage !== lead.pipelineStage) {
      onLeadStageChange(leadId, newStage);
    }
  }, [onLeadStageChange]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {/* Horizontal scrolling container */}
      <div className="overflow-x-auto overflow-y-hidden pb-4">
        <div className="flex gap-4 min-w-max">
          {PIPELINE_STAGES.map((stage) => (
            <KanbanColumn
              key={stage}
              stage={stage}
              leads={leadsByStage[stage]}
              onEditLead={onEditLead}
            />
          ))}
        </div>
      </div>

      {/* Drag Overlay - shows the dragged item following cursor */}
      <DragOverlay>
        {activeLead ? (
          <div className="rotate-3 scale-105">
            <LeadCard lead={activeLead} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
});

KanbanBoard.displayName = 'KanbanBoard';

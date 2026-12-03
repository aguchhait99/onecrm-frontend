import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Lead } from '../../types';
import { Mail, Phone, Building2, DollarSign, Lock } from 'lucide-react';
import { Badge } from '../Badge';

interface LeadCardProps {
  lead: Lead;
  onEdit?: (lead: Lead) => void;
}

const statusColors: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  new: 'info',
  contacted: 'warning',
  qualified: 'success',
  lost: 'danger',
};

/**
 * LeadCard - Individual lead card with drag functionality
 * 
 * Performance optimizations:
 * - Memoized to prevent unnecessary re-renders
 * - Drag disabled for locked leads
 * - Minimal DOM operations during drag
 */
export const LeadCard = React.memo<LeadCardProps>(({ lead, onEdit }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: lead.id,
    disabled: lead.locked, // Disable dragging for locked leads
    data: {
      type: 'lead',
      lead,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        glass-card p-4 rounded-lg cursor-grab active:cursor-grabbing
        transition-all duration-200 hover:shadow-lg
        ${isDragging ? 'shadow-2xl ring-2 ring-indigo-500/50 scale-105' : ''}
        ${lead.locked ? 'opacity-60 cursor-not-allowed' : ''}
      `}
      onClick={() => !lead.locked && onEdit?.(lead)}
    >
      {/* Locked indicator */}
      {lead.locked && (
        <div className="absolute top-2 right-2">
          <Lock className="w-4 h-4 text-gray-500" />
        </div>
      )}

      {/* Lead Name & Company */}
      <div className="mb-3">
        <h3 className="font-semibold text-base mb-1 truncate">{lead.name}</h3>
        <div className="flex items-center gap-1.5 text-xs text-gray-400 truncate">
          <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{lead.company}</span>
        </div>
      </div>

      {/* Contact Info */}
      <div className="space-y-1.5 mb-3 text-xs">
        <div className="flex items-center gap-1.5 text-gray-400 truncate">
          <Mail className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{lead.email}</span>
        </div>
        <div className="flex items-center gap-1.5 text-gray-400">
          <Phone className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{lead.phone}</span>
        </div>
      </div>

      {/* Status & Value */}
      <div className="flex items-center justify-between">
        <Badge variant={statusColors[lead.status]} className="text-xs">
          {lead.status}
        </Badge>
        <div className="flex items-center gap-1 text-sm font-semibold text-green-400">
          <DollarSign className="w-3.5 h-3.5" />
          <span>{lead.value.toLocaleString()}</span>
        </div>
      </div>

      {/* Assigned To */}
      <div className="mt-2 pt-2 border-t border-white/10">
        <p className="text-xs text-gray-500">Assigned: {lead.assignedTo}</p>
      </div>
    </div>
  );
});

LeadCard.displayName = 'LeadCard';

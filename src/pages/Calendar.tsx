import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const mockEvents = [
  { id: 1, title: 'Sales Call', date: 15, type: 'call' },
  { id: 2, title: 'Product Demo', date: 18, type: 'meeting' },
  { id: 3, title: 'Follow-up Email', date: 22, type: 'task' },
];

export const Calendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Calendar</h1>
          <p className="text-gray-400">Schedule and manage events</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          <span>New Event</span>
        </button>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
              className="p-2 glass-card hover:bg-white/10 rounded-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
              className="p-2 glass-card hover:bg-white/10 rounded-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-sm font-medium text-gray-400 py-2">
              <span className="hidden md:inline">{day}</span>
              <span className="md:hidden">{day[0]}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const hasEvent = mockEvents.some(e => e.date === day);
            const isToday = day === new Date().getDate() && currentDate.getMonth() === new Date().getMonth();

            return (
              <div
                key={day}
                className={`
                  aspect-square p-2 glass-card hover:bg-white/10 cursor-pointer transition-all
                  ${isToday ? 'ring-2 ring-primary-500' : ''}
                `}
              >
                <div className={`text-sm font-medium ${isToday ? 'text-primary-400' : ''}`}>
                  {day}
                </div>
                {hasEvent && (
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-xl font-bold mb-4">Upcoming Events</h3>
        <div className="space-y-3">
          {mockEvents.map((event) => (
            <div key={event.id} className="flex items-center gap-4 p-4 glass-card-hover">
              <div className="p-3 bg-primary-500/10 rounded-lg">
                <div className="text-lg font-bold text-primary-400">{event.date}</div>
              </div>
              <div>
                <h4 className="font-semibold">{event.title}</h4>
                <p className="text-sm text-gray-400 capitalize">{event.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import api from '../services/api';
import { Loader2, GripVertical, Building, Calendar, MapPin } from 'lucide-react';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import clsx from 'clsx';

const COLUMNS = [
  { id: 'Saved', title: 'Saved', color: 'border-blue-500/50 bg-blue-500/10' },
  { id: 'Applied', title: 'Applied', color: 'border-indigo-500/50 bg-indigo-500/10' },
  { id: 'Assessment', title: 'Assessment', color: 'border-amber-500/50 bg-amber-500/10' },
  { id: 'Interview', title: 'Interview', color: 'border-purple-500/50 bg-purple-500/10' },
  { id: 'Offer', title: 'Offer', color: 'border-emerald-500/50 bg-emerald-500/10' },
  { id: 'Rejected', title: 'Rejected', color: 'border-red-500/50 bg-red-500/10' }
];

const KanbanBoard = () => {
  const [data, setData] = useState({ columns: {}, applications: {} });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await api.get('/applications');
      const apps = response.data;

      const applications = {};
      const columns = {};

      // Initialize columns
      COLUMNS.forEach(col => {
        columns[col.id] = {
          id: col.id,
          title: col.title,
          color: col.color,
          applicationIds: []
        };
      });

      // Populate data
      apps.forEach(app => {
        applications[app._id] = app;
        if (columns[app.status]) {
          columns[app.status].applicationIds.push(app._id);
        }
      });

      setData({ columns, applications });
    } catch (error) {
      toast.error('Failed to load applications for board');
    } finally {
      setLoading(false);
    }
  };

  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const startColumn = data.columns[source.droppableId];
    const finishColumn = data.columns[destination.droppableId];

    // Moving within the same column
    if (startColumn === finishColumn) {
      const newApplicationIds = Array.from(startColumn.applicationIds);
      newApplicationIds.splice(source.index, 1);
      newApplicationIds.splice(destination.index, 0, draggableId);

      const newColumn = {
        ...startColumn,
        applicationIds: newApplicationIds,
      };

      setData({
        ...data,
        columns: {
          ...data.columns,
          [newColumn.id]: newColumn,
        },
      });
      return;
    }

    // Moving to a different column
    const startApplicationIds = Array.from(startColumn.applicationIds);
    startApplicationIds.splice(source.index, 1);
    const newStart = {
      ...startColumn,
      applicationIds: startApplicationIds,
    };

    const finishApplicationIds = Array.from(finishColumn.applicationIds);
    finishApplicationIds.splice(destination.index, 0, draggableId);
    const newFinish = {
      ...finishColumn,
      applicationIds: finishApplicationIds,
    };

    setData({
      ...data,
      columns: {
        ...data.columns,
        [newStart.id]: newStart,
        [newFinish.id]: newFinish,
      },
    });

    // Update backend
    try {
      await api.patch(`/applications/${draggableId}/status`, {
        status: destination.droppableId
      });
      // toast.success(`Moved to ${destination.droppableId}`);
    } catch (error) {
      toast.error('Failed to update status');
      // Revert state if failed
      fetchApplications();
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col animate-in fade-in duration-500">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Kanban Board</h1>
        <p className="text-slate-400">Drag and drop applications to update their status.</p>
      </div>

      <div className="flex-1 overflow-x-auto pb-4 custom-scrollbar">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-6 h-full items-start">
            {COLUMNS.map((col) => {
              const column = data.columns[col.id];
              const applications = column?.applicationIds.map(id => data.applications[id]) || [];

              return (
                <div key={col.id} className="w-80 flex-shrink-0 flex flex-col max-h-full">
                  <div className={clsx("px-4 py-3 rounded-t-xl border-t border-x font-semibold text-slate-200 flex justify-between items-center", col.color)}>
                    {col.title}
                    <span className="bg-background-dark/50 text-xs px-2 py-1 rounded-full text-slate-300">
                      {applications.length}
                    </span>
                  </div>

                  <Droppable droppableId={col.id}>
                    {(provided, snapshot) => (
                      <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className={clsx(
                          "flex-1 overflow-y-auto p-3 rounded-b-xl border-x border-b border-border-dark min-h-[150px] transition-colors bg-surface-dark/50",
                          snapshot.isDraggingOver && "bg-surface-dark border-primary-500/50"
                        )}
                      >
                        {applications.map((app, index) => (
                          <Draggable key={app._id} draggableId={app._id} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                className={clsx(
                                  "bg-background-dark border border-border-dark p-4 rounded-lg mb-3 shadow-sm transition-all relative group",
                                  snapshot.isDragging && "shadow-xl border-primary-500 rotate-2 z-50 scale-105"
                                )}
                              >
                                <div
                                  {...provided.dragHandleProps}
                                  className="absolute top-3 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-slate-300"
                                >
                                  <GripVertical className="w-4 h-4" />
                                </div>

                                <h4 className="font-semibold text-slate-200 pr-6 truncate">{app.jobTitle}</h4>

                                <div className="mt-3 space-y-2 text-sm text-slate-400">
                                  <div className="flex items-center gap-2">
                                    <Building className="w-3.5 h-3.5" />
                                    <span className="truncate">{app.companyName}</span>
                                  </div>

                                  {app.location && (
                                    <div className="flex items-center gap-2">
                                      <MapPin className="w-3.5 h-3.5" />
                                      <span className="truncate">{app.location}</span>
                                    </div>
                                  )}

                                  <div className="flex items-center gap-2">
                                    <Calendar className="w-3.5 h-3.5" />
                                    <span>{format(new Date(app.appliedDate), 'MMM dd')}</span>
                                  </div>
                                </div>

                                {app.aiMatchScore && (
                                  <div className="mt-4 pt-3 border-t border-border-dark flex items-center justify-between">
                                    <span className="text-xs text-slate-500">AI Match</span>
                                    <span className={clsx(
                                      "text-xs font-bold px-2 py-0.5 rounded",
                                      app.aiMatchScore >= 80 ? "bg-emerald-500/20 text-emerald-400" :
                                        app.aiMatchScore >= 60 ? "bg-amber-500/20 text-amber-400" :
                                          "bg-red-500/20 text-red-400"
                                    )}>
                                      {app.aiMatchScore}%
                                    </span>
                                  </div>
                                )}
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
              );
            })}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
};

export default KanbanBoard;

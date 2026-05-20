import useStore from '../store/useStore';
import KanbanView from '../components/views/KanbanView';
import ListView from '../components/views/ListView';
import GanttView from '../components/views/GanttView';
import CalendarView from '../components/views/CalendarView';
import DocsView from '../components/views/DocsView';

export default function ProjectPage() {
  const { currentView } = useStore();
  switch (currentView) {
    case 'list':     return <ListView />;
    case 'gantt':    return <GanttView />;
    case 'calendar': return <CalendarView />;
    case 'docs':     return <DocsView />;
    default:         return <KanbanView />;
  }
}

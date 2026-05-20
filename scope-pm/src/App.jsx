import './App.css';
import useStore from './store/useStore';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import DetailPanel from './components/layout/DetailPanel';
import Toast from './components/ui/Toast';
import TaskModal from './components/modals/TaskModal';
import ProjectModal from './components/modals/ProjectModal';
import GoalModal from './components/modals/GoalModal';
import TranscriptModal from './components/modals/TranscriptModal';
import InviteModal from './components/modals/InviteModal';

// Pages
import HomePage from './pages/HomePage';
import GoalPage from './pages/GoalPage';
import ProjectPage from './pages/ProjectPage';
import AllTasksPage from './pages/AllTasksPage';
import TranscriptsPage from './pages/TranscriptsPage';
import DashboardPage from './pages/DashboardPage';
import TeamPage from './pages/TeamPage';
import ActivityPage from './pages/ActivityPage';
import ArchitecturePage from './pages/ArchitecturePage';
import SlackInboxPage from './pages/SlackInboxPage';
import CalendarIntegrationPage from './pages/CalendarIntegrationPage';
import VoiceMemoPage from './pages/VoiceMemoPage';

function PageRouter() {
  const page = useStore(s => s.page);
  switch (page) {
    case 'home':         return <HomePage />;
    case 'goal':         return <GoalPage />;
    case 'project':      return <ProjectPage />;
    case 'all-tasks':    return <AllTasksPage />;
    case 'transcripts':  return <TranscriptsPage />;
    case 'dashboard':    return <DashboardPage />;
    case 'team':         return <TeamPage />;
    case 'activity':     return <ActivityPage />;
    case 'architecture': return <ArchitecturePage />;
    case 'slack':        return <SlackInboxPage />;
    case 'calendar':     return <CalendarIntegrationPage />;
    case 'voicememo':    return <VoiceMemoPage />;
    default:             return <HomePage />;
  }
}

export default function App() {
  return (
    <>
      <Sidebar />
      <div className="main">
        <TopBar />
        <div className="main-body">
          <div className="content-area">
            <PageRouter />
          </div>
          <DetailPanel />
        </div>
      </div>

      {/* Modals */}
      <TaskModal />
      <ProjectModal />
      <GoalModal />
      <TranscriptModal />
      <InviteModal />

      {/* Toast */}
      <Toast />
    </>
  );
}

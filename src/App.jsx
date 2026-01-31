import { useState, useCallback, memo, lazy, Suspense } from 'react';
import './index.css';

// Lazy load components for better performance
const TodoApp = lazy(() => import('./components/Todo/TodoApp'));
const UserForm = lazy(() => import('./components/Forms/UserForm'));
const MultiProgressBar = lazy(() => import('./components/Progress/MultiProgressBar'));
const CountdownTimer = lazy(() => import('./components/Timer/CountdownTimer'));
const SearchList = lazy(() => import('./components/Search/SearchList'));

const TABS = [
  { id: 'todo', label: 'Todo App', icon: '📝' },
  { id: 'form', label: 'Form', icon: '📋' },
  { id: 'progress', label: 'Progress', icon: '📊' },
  { id: 'timer', label: 'Timer', icon: '⏱️' },
  { id: 'search', label: 'Search', icon: '🔍' }
];

// Loading component
const LoadingSpinner = memo(function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <div
        className="w-8 h-8 border-2 rounded-full animate-spin"
        style={{
          borderColor: 'var(--border-color)',
          borderTopColor: 'var(--accent)'
        }}
      />
    </div>
  );
});

function App() {
  const [activeTab, setActiveTab] = useState('todo');

  const handleTabChange = useCallback((tabId) => {
    setActiveTab(tabId);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'todo':
        return <TodoApp />;
      case 'form':
        return <UserForm />;
      case 'progress':
        return <MultiProgressBar />;
      case 'timer':
        return <CountdownTimer />;
      case 'search':
        return <SearchList />;
      default:
        return <TodoApp />;
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderColor: 'var(--border-color)'
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          {/* Logo */}
          <div className="py-4 text-center">
            <h1
              className="text-xl font-bold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              React Assignment
            </h1>
            <p
              className="text-sm mt-1"
              style={{ color: 'var(--text-secondary)' }}
            >
              Vasundharaa Geo Technologies Pvt
            </p>
          </div>

          {/* Tab Navigation */}
          <nav className="flex overflow-x-auto scrollbar-hide -mb-px">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`tab-btn flex items-center gap-2 whitespace-nowrap ${activeTab === tab.id ? 'active' : ''
                  }`}
              >
                <span>{tab.icon}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Suspense fallback={<LoadingSpinner />}>
          {renderContent()}
        </Suspense>
      </main>

      {/* Footer */}
      <footer
        className="border-t py-6 mt-auto"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p
            className="text-sm"
            style={{ color: 'var(--text-secondary)' }}
          >
            React Developer Intern Assignment
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

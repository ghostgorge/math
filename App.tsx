import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ConceptView } from './components/ConceptView';
import { QuizView } from './components/QuizView';
import { SettingsModal } from './components/SettingsModal';
import { Topic, ViewMode, AppSettings, ModelProvider } from './types';
import { GraduationCap, Settings } from 'lucide-react';

const STORAGE_KEY = 'algebra-master-settings';

const App: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('DASHBOARD');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { provider: ModelProvider.Gemini, deepSeekKey: '' };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const handleSelectConcept = (topic: Topic, concept: string) => {
    setSelectedTopic(topic);
    setSelectedConcept(concept);
    setViewMode('LEARN');
  };

  const renderContent = () => {
    if (viewMode === 'DASHBOARD' || !selectedTopic || !selectedConcept) {
      return (
        <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500">
          <div className="bg-white p-6 rounded-full shadow-lg mb-6 text-indigo-600">
            <GraduationCap size={64} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">欢迎来到数学公式大师</h2>
          <p className="max-w-md text-lg text-slate-600">
            请从侧边栏选择一个主题，开启从初中到大学的数学探索之旅。
            可以在设置中选择 {settings.provider} 模型。
          </p>
        </div>
      );
    }

    if (viewMode === 'QUIZ') {
      return (
        <QuizView 
          topicName={selectedTopic.name} 
          concept={selectedConcept} 
          settings={settings}
          onBack={() => setViewMode('LEARN')} 
        />
      );
    }

    return (
      <ConceptView 
        concept={selectedConcept} 
        settings={settings}
        onStartQuiz={() => setViewMode('QUIZ')}
      />
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar 
        className="w-72 hidden md:flex" 
        onSelectConcept={handleSelectConcept}
        onOpenSettings={() => setIsSettingsOpen(true)}
        selectedConcept={selectedConcept}
      />
      
      {/* Mobile Header (simplified) */}
      <div className="md:hidden absolute top-0 left-0 w-full bg-white z-20 border-b p-4 flex justify-between items-center shadow-sm">
        <span className="font-bold text-indigo-600">数学公式大师</span>
        <button onClick={() => setIsSettingsOpen(true)} className="p-1 text-slate-500 hover:text-indigo-600 transition-colors">
          <Settings size={20} />
        </button>
      </div>

      <main className="flex-1 h-full overflow-y-auto relative pt-14 md:pt-0">
        {renderContent()}
      </main>

      {isSettingsOpen && (
        <SettingsModal 
          settings={settings}
          onUpdate={setSettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
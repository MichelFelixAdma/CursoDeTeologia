import React, { useState, useEffect } from 'react';
import { signInAnonymously, signInWithCustomToken } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { Library, LogOut, Book, ChevronRight } from 'lucide-react';

import LoginScreen from './components/LoginScreen';
import Reader from './components/Reader';
import GlobalStyles from './components/GlobalStyles';
import { auth, db } from './services/firebaseConfig';
import { APP_ID, INITIAL_COURSE_DATA } from './constants';
import { User, CourseData, Module } from './types';

interface AppState {
  view: 'auth' | 'dashboard' | 'reader';
  userData: User | null;
  isAdminMode: boolean;
  courseData: CourseData | null;
  currentModule: Module | null;
}

export default function App() {
  const [appState, setAppState] = useState<AppState>({ 
    view: 'auth', 
    userData: null, 
    isAdminMode: false, 
    courseData: null, 
    currentModule: null 
  });
  const [isFirebaseReady, setIsFirebaseReady] = useState(false);

  useEffect(() => {
    const initApp = async () => {
      try {
        const initialToken = (window as any).__initial_auth_token;
        if (typeof initialToken !== 'undefined' && initialToken) {
          await signInWithCustomToken(auth, initialToken);
        } else {
          await signInAnonymously(auth);
        }
      } catch (e) { 
        console.error("Firebase auth initialization failed:", e);
      } finally {
        // Ensure UI is unblocked even if auth fails (so user sees error on click)
        setIsFirebaseReady(true);
      }
      
      try {
        const courseRef = doc(db, 'artifacts', APP_ID, 'public', 'data', 'course_content', 'v30_admin_control');
        const snap = await getDoc(courseRef);
        if (snap.exists()) {
          setAppState(prev => ({ ...prev, courseData: snap.data() as CourseData }));
        } else { 
          await setDoc(courseRef, INITIAL_COURSE_DATA); 
          setAppState(prev => ({ ...prev, courseData: INITIAL_COURSE_DATA })); 
        }
      } catch (e) { 
        console.error("Error fetching course data, using initial data as fallback", e);
        setAppState(prev => ({ ...prev, courseData: INITIAL_COURSE_DATA }));
      }
    };
    initApp();
  }, []);

  const handleUpdateCourse = async (moduleId: string, updatedModuleData: Module) => {
    if (!appState.courseData) return;
    
    const newCourseData = { ...appState.courseData };
    const modIndex = newCourseData.modules.findIndex(m => m.id === moduleId);
    if (modIndex >= 0) {
      newCourseData.modules[modIndex] = updatedModuleData;
      const courseRef = doc(db, 'artifacts', APP_ID, 'public', 'data', 'course_content', 'v30_admin_control');
      await updateDoc(courseRef, { ...newCourseData });
      setAppState(prev => ({ ...prev, courseData: newCourseData, currentModule: updatedModuleData }));
    }
  };

  if (appState.view === 'auth') {
    return (
      <>
        <GlobalStyles />
        <LoginScreen 
          onLogin={(u) => setAppState(prev => ({ ...prev, userData: u, view: 'dashboard', isAdminMode: false }))} 
          onAdminLogin={() => setAppState(prev => ({ ...prev, userData: { name: "Administrador", surname: "Supremo", role: 'admin', uid: 'admin' }, view: 'dashboard', isAdminMode: true }))} 
          isFirebaseReady={isFirebaseReady} 
        />
      </>
    );
  }

  if (appState.view === 'dashboard' && appState.userData) {
    return (
      <div className="min-h-screen bg-[#f5f2ea] p-8 font-premium-body">
        <GlobalStyles />
        <header className="flex justify-between items-center mb-12 border-b-4 border-[#8B0000] pb-6 bg-white p-6 rounded-lg shadow-sm">
           <div>
             <h1 className="text-3xl font-bold text-[#2d1b1b] flex items-center gap-3 font-premium-title">
               <Library className="text-[#8B0000]" /> Portal Acadêmico ADMA
             </h1>
             <p className="text-[#c5a059] font-bold mt-1 uppercase tracking-widest text-xs font-sans">
               {appState.isAdminMode ? 'Painel Mestre' : `Bem-vindo, ${appState.userData.name}`}
             </p>
           </div>
           <div className="flex gap-4">
             <button onClick={() => setAppState(prev => ({ ...prev, view: 'auth' }))} className="text-[#8B0000] hover:underline font-bold text-sm flex items-center gap-2 px-3 py-2 hover:bg-red-50 rounded font-sans">
               <LogOut size={16} /> SAIR
             </button>
           </div>
        </header>
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {appState.courseData?.modules.map(mod => (
            <div key={mod.id} onClick={() => setAppState(prev => ({ ...prev, currentModule: mod, view: 'reader' }))} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer border-t-8 border-[#8B0000] group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Book size={100} /></div>
              <h2 className="text-2xl font-bold mb-4 text-[#2d1b1b] group-hover:text-[#8B0000] transition-colors font-premium-title">{mod.title}</h2>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed border-l-2 border-[#c5a059] pl-3 italic font-sans">{mod.chapters.length} Capítulos<br/>Teologia Sistemática Pentecostal</p>
              <div className="flex items-center text-[#c5a059] font-bold text-sm tracking-widest bg-[#1a0f0f] w-fit px-4 py-2 rounded font-sans">ACESSAR CONTEÚDO <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" /></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (appState.view === 'reader' && appState.currentModule && appState.userData) {
    return (
      <>
        <GlobalStyles />
        <Reader 
          moduleData={appState.currentModule} 
          allModules={appState.courseData?.modules || []} 
          user={appState.userData} 
          isAdmin={appState.isAdminMode} 
          onBack={() => setAppState(prev => ({ ...prev, view: 'dashboard', currentModule: null }))} 
          onSelectModule={(mod) => setAppState(prev => ({ ...prev, currentModule: mod }))} 
          onUpdateContent={handleUpdateCourse} 
        />
      </>
    );
  }

  return null;
}
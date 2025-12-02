import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Book, ShieldCheck, BookOpen } from 'lucide-react';
import AdminEditorialPanel from './AdminEditorialPanel';
import { callGeminiAdmin } from '../services/geminiService';
import { Module, User, AdminParams } from '../types';

interface ReaderProps {
  moduleData: Module;
  user: User;
  onBack: () => void;
  allModules: Module[];
  onSelectModule: (mod: Module) => void;
  isAdmin: boolean;
  onUpdateContent: (moduleId: string, updatedModuleData: Module) => void;
}

const countWords = (htmlStr: string) => {
  if (!htmlStr) return 0;
  const text = htmlStr.replace(/<[^>]*>/g, ' ');
  return text.trim().split(/\s+/).length;
};

const Reader: React.FC<ReaderProps> = ({ 
  moduleData, 
  user, 
  onBack, 
  allModules, 
  onSelectModule, 
  isAdmin, 
  onUpdateContent 
}) => {
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [iaLoading, setIaLoading] = useState(false);
  const chapter = moduleData.chapters[currentChapterIndex];
  
  // Normalização de páginas
  const pages = (Array.isArray(chapter.pages) && chapter.pages.length > 0) 
    ? chapter.pages 
    : (chapter.content ? [chapter.content] : ["<p>Conteúdo vazio.</p>"]);
  const totalPages = pages.length;
  const currentContent = pages[currentPageIndex] || "";

  useEffect(() => { setCurrentPageIndex(0); }, [currentChapterIndex]);

  // FUNÇÃO CENTRALIZADA DE EXECUÇÃO DE COMANDO
  const handleAdminCommand = async (mode: 'generate' | 'refine', params: AdminParams) => {
    setIaLoading(true);
    const context = { title: chapter.title, moduleTitle: moduleData.title };
    
    // Mapeia para o tipo de operação da IA (generate ou update)
    const iaMode = mode === 'generate' ? 'chapter_generate' : 'chapter_update';
    
    const result = await callGeminiAdmin(params, context, iaMode);
    
    if (result.error) {
      alert("Erro: " + result.error);
    } else if (result.pages && Array.isArray(result.pages)) {
      const updatedModule = { ...moduleData };
      const updatedChapters = [...moduleData.chapters];
      updatedChapters[currentChapterIndex] = {
        ...updatedChapters[currentChapterIndex],
        pages: result.pages,
        content: undefined // Limpeza de legado
      };
      updatedModule.chapters = updatedChapters;

      onUpdateContent(moduleData.id, updatedModule);
      
      if (mode === 'generate') setCurrentPageIndex(0); // Se gerou novo, vai pro início
    } else {
      alert("Erro: A IA não retornou o formato esperado.");
    }
    setIaLoading(false);
  };

  const handleDeletePage = () => {
    if (totalPages <= 1) {
      alert("Não é possível excluir a única página do capítulo.");
      return;
    }
    // eslint-disable-next-line no-restricted-globals
    if (confirm(`Tem certeza que deseja excluir a página ${currentPageIndex + 1}?`)) {
      const updatedPages = [...pages];
      updatedPages.splice(currentPageIndex, 1);
      
      const updatedModule = { ...moduleData };
      const updatedChapters = [...moduleData.chapters];
      updatedChapters[currentChapterIndex] = {
        ...updatedChapters[currentChapterIndex],
        pages: updatedPages
      };
      updatedModule.chapters = updatedChapters;

      onUpdateContent(moduleData.id, updatedModule);
      
      if (currentPageIndex >= updatedPages.length) {
        setCurrentPageIndex(updatedPages.length - 1);
      }
    }
  };

  const nextPage = () => { if (currentPageIndex < totalPages - 1) { setCurrentPageIndex(prev => prev + 1); window.scrollTo(0,0); } };
  const prevPage = () => { if (currentPageIndex > 0) { setCurrentPageIndex(prev => prev - 1); window.scrollTo(0,0); } };
  const nextChapter = () => { if (currentChapterIndex < moduleData.chapters.length - 1) setCurrentChapterIndex(prev => prev + 1); };
  const prevChapter = () => { if (currentChapterIndex > 0) setCurrentChapterIndex(prev => prev - 1); };
  const isLastPage = currentPageIndex === totalPages - 1;
  const wordCount = countWords(currentContent);

  return (
    <div className="min-h-screen bg-[#f5f2ea] flex flex-col font-premium-body">
      <div className="bg-[#2d1b1b] text-[#c5a059] h-16 flex items-center justify-between px-4 sticky top-0 z-30 shadow-xl border-b-4 border-[#8B0000]">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="hover:bg-[#402020] p-2 rounded-full text-white transition-colors"><ChevronLeft /></button>
          <div className="leading-tight">
            <h1 className="font-bold text-sm md:text-base tracking-wide text-white uppercase font-premium-title">{moduleData.title}</h1>
            <p className="text-[10px] opacity-70 text-[#c5a059] font-sans">Capítulo {currentChapterIndex + 1}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {isAdmin && <div className="bg-[#8B0000] text-white px-3 py-1 rounded text-[10px] font-bold flex items-center gap-1 animate-pulse shadow-lg border border-[#c5a059] font-sans"><ShieldCheck size={12} /> ADMIN</div>}
          <div className="hidden md:block text-right"><p className="text-xs font-bold text-white font-sans">{user.name} {user.surname}</p></div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-80 bg-[#151010] border-r border-[#333] hidden lg:flex flex-col overflow-hidden shadow-2xl z-20">
          <div className="p-5 border-b border-[#333] bg-[#1a0f0f]"><h3 className="text-[#c5a059] font-bold text-xs uppercase tracking-widest flex items-center gap-2 font-sans"><BookOpen size={14} /> Índice</h3></div>
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
             {allModules.map(mod => (
               <div key={mod.id} className="mb-6">
                 <p className={`text-xs font-bold mb-3 cursor-pointer hover:text-[#c5a059] transition-colors border-b border-dashed border-[#333] pb-1 font-premium-title ${mod.id === moduleData.id ? 'text-[#c5a059]' : 'text-gray-600'}`} onClick={() => onSelectModule(mod)}>{mod.title.toUpperCase()}</p>
                 {mod.id === moduleData.id && (
                   <ul className="space-y-1 ml-1">
                     {mod.chapters.map((c, i) => (
                       <li key={i} className={`text-xs py-3 px-3 rounded-r-lg cursor-pointer transition-all flex items-start gap-3 leading-tight border-l-2 font-sans ${i === currentChapterIndex ? 'bg-[#2d1b1b] text-white border-[#8B0000] shadow-md' : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-[#222]'}`} onClick={() => setCurrentChapterIndex(i)}>
                         <span className="opacity-40 font-mono text-[10px] pt-0.5">{String(i + 1).padStart(2, '0')}</span> <span>{c.title}</span>
                       </li>
                     ))}
                   </ul>
                 )}
               </div>
             ))}
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto bg-[#f5f2ea] scroll-smooth relative flex flex-col items-center">
          <div className="w-full max-w-4xl bg-white shadow-2xl min-h-[90vh] my-8 border border-[#e0dcc0] relative flex flex-col">
             <div className="h-2 bg-[#8B0000] w-full"></div>
             <div className="p-10 md:p-16 pb-8 flex-1">
               {isAdmin && (
                 <AdminEditorialPanel 
                   chapterTitle={chapter.title} 
                   onExecuteCommand={handleAdminCommand}
                   onDeletePage={handleDeletePage}
                   loading={iaLoading} 
                   wordCount={wordCount} 
                   pageCount={totalPages} 
                   currentPageIndex={currentPageIndex}
                 />
               )}

               {currentPageIndex === 0 && (
                 <div className="mb-10 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <span className="text-[#c5a059] font-bold text-xs uppercase tracking-[0.3em] mb-4 block font-sans">Teologia Sistemática ADMA</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-[#1a0f0f] font-premium-title mb-6 leading-tight">{chapter.title}</h1>
                    <div className="flex items-center justify-center gap-2 opacity-60"><div className="h-[1px] w-12 bg-[#8B0000]"></div><span className="text-xs font-serif italic text-[#8B0000]">Sola Scriptura</span><div className="h-[1px] w-12 bg-[#8B0000]"></div></div>
                 </div>
               )}

               {/* ÁREA DE RENDERIZAÇÃO HTML (SEM SÍMBOLOS, PURA FORMATAÇÃO) */}
               <div className="premium-content font-premium-body text-[#2d1b1b]" dangerouslySetInnerHTML={{ __html: currentContent }} />
             </div>

             <div className="px-16 py-4 text-xs text-gray-400 border-t border-gray-100 flex justify-between items-center font-mono">
                <span>{wordCount} palavras</span><span>Pág {currentPageIndex + 1} / {totalPages}</span>
             </div>

             <div className="bg-[#fcfbf7] p-6 border-t border-[#e0dcc0] flex items-center justify-between sticky bottom-0 z-10">
               <div className="flex gap-2">
                 <button onClick={prevPage} disabled={currentPageIndex === 0} className="flex items-center gap-2 px-4 py-2 rounded text-[#2d1b1b] font-bold hover:bg-gray-200 disabled:opacity-20 disabled:cursor-not-allowed transition-colors font-sans"><ChevronLeft size={18} /> Anterior</button>
                 {currentPageIndex === 0 && <button onClick={prevChapter} disabled={currentChapterIndex === 0} className="flex items-center gap-2 px-4 py-2 text-xs text-gray-500 hover:text-[#8B0000] disabled:hidden font-sans">« Cap. Anterior</button>}
               </div>
               <div className="hidden md:flex gap-1">{Array.from({ length: totalPages }).map((_, i) => (<div key={i} className={`h-1.5 w-6 rounded-full transition-all ${i <= currentPageIndex ? 'bg-[#8B0000]' : 'bg-gray-200'}`} />))}</div>
               <div className="flex gap-2">
                 {!isLastPage ? (
                   <button onClick={nextPage} className="flex items-center gap-2 px-6 py-3 bg-[#2d1b1b] text-[#c5a059] rounded shadow hover:bg-black hover:scale-105 transition-all font-bold font-sans">Próxima <ChevronRight size={18} /></button>
                 ) : (
                   <button onClick={nextChapter} disabled={currentChapterIndex === moduleData.chapters.length - 1} className="flex items-center gap-2 px-6 py-3 bg-[#8B0000] text-white rounded shadow-lg hover:bg-[#a00000] hover:scale-105 transition-all font-bold disabled:opacity-50 disabled:cursor-not-allowed font-premium-title">PRÓXIMO CAP <Book size={18} className="ml-1" /></button>
                 )}
               </div>
             </div>
          </div>
          <div className="h-10"></div>
        </main>
      </div>
    </div>
  );
};

export default Reader;

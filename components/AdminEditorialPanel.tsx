import React, { useState } from 'react';
import { ShieldCheck, Bot, X, Sparkles, Zap, Trash2, Loader2 } from 'lucide-react';
import { AdminParams } from '../types';

interface AdminEditorialPanelProps {
  chapterTitle: string;
  onExecuteCommand: (mode: 'generate' | 'refine', params: AdminParams) => void;
  onDeletePage: () => void;
  loading: boolean;
  wordCount: number;
  pageCount: number;
  currentPageIndex: number;
}

const AdminEditorialPanel: React.FC<AdminEditorialPanelProps> = ({ 
  chapterTitle, 
  onExecuteCommand, 
  onDeletePage, 
  loading, 
  wordCount, 
  pageCount 
}) => {
  const [instructions, setInstructions] = useState('');
  const [targetPages, setTargetPages] = useState('3'); // Default 3 pages as string for input
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'generate' | 'refine'>('generate');

  if (!isOpen) {
    return (
      <button onClick={() => setIsOpen(true)} className="mb-8 w-full bg-[#1a0f0f] border-2 border-[#8B0000] text-[#c5a059] p-4 rounded-lg flex items-center justify-between hover:bg-[#2d1b1b] transition-all shadow-lg group font-premium-title">
        <span className="font-bold flex items-center gap-2"><ShieldCheck size={20} /> EDITOR CHEFE (ADMIN)</span>
        <span className="text-xs uppercase tracking-widest group-hover:underline font-sans">Abrir Painel de Controle</span>
      </button>
    );
  }

  const handleExecute = () => {
    if (!instructions.trim() && mode === 'refine') {
      alert("Por favor, digite as instruções para o refinamento.");
      return;
    }
    // Default text if empty for generation
    const finalInstructions = instructions.trim() || `Gere um conteúdo completo e denso sobre ${chapterTitle}, seguindo a grade do curso.`;
    
    onExecuteCommand(mode, { instructions: finalInstructions, pageCount: parseInt(targetPages, 10) });
  };

  return (
    <div className="mb-10 bg-white border-2 border-[#8B0000] rounded-lg shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-4">
      <div className="bg-[#8B0000] p-3 flex justify-between items-center text-white font-premium-title">
        <h3 className="font-bold text-sm flex items-center gap-2"><Bot size={18} /> CENTRAL DE COMANDO IA</h3>
        <button onClick={() => setIsOpen(false)} className="hover:bg-[#a00000] p-1 rounded"><X size={18} /></button>
      </div>
      
      <div className="p-6 bg-[#fcfbf7]">
        {/* Selector Mode */}
        <div className="flex gap-4 mb-4 border-b border-gray-200 pb-4">
          <button 
            onClick={() => setMode('generate')}
            className={`flex-1 py-2 rounded font-bold text-sm ${mode === 'generate' ? 'bg-[#2d1b1b] text-[#c5a059]' : 'bg-gray-200 text-gray-600'}`}
          >
            <Sparkles size={14} className="inline mr-2" /> GERAR NOVO CONTEÚDO
          </button>
          <button 
            onClick={() => setMode('refine')}
            className={`flex-1 py-2 rounded font-bold text-sm ${mode === 'refine' ? 'bg-[#2d1b1b] text-[#c5a059]' : 'bg-gray-200 text-gray-600'}`}
          >
            <Zap size={14} className="inline mr-2" /> REFINAR / EDITAR
          </button>
        </div>

        {/* Specific Controls */}
        <div className="space-y-4">
          {mode === 'generate' && (
            <div className="flex items-center gap-3">
              <label className="text-xs font-bold text-gray-700 uppercase">Quantidade de Páginas:</label>
              <input 
                type="number" 
                min="1" 
                max="50" 
                value={targetPages} 
                onChange={(e) => setTargetPages(e.target.value)}
                className="w-20 p-2 border border-gray-300 rounded text-center font-bold text-[#8B0000]"
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-gray-700 uppercase">
              {mode === 'generate' ? 'O que deve constar neste capítulo? (Instruções à IA)' : 'O que você deseja alterar/melhorar?'}
            </label>
            <textarea 
              value={instructions} 
              onChange={(e) => setInstructions(e.target.value)}
              placeholder={mode === 'generate' 
                ? "Ex: Fale sobre a trindade no AT, cite Isaías 6, refute o unicismo..." 
                : "Ex: Adicione mais versículos na página 2, explique melhor o termo grego..."}
              className="w-full h-32 p-3 border border-gray-300 rounded text-sm focus:border-[#8B0000] outline-none font-sans shadow-inner resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
             {pageCount > 0 && (
               <button onClick={onDeletePage} disabled={loading} className="mr-auto text-red-600 hover:text-red-800 text-xs font-bold flex items-center gap-1 px-3 py-2 rounded border border-red-200 hover:bg-red-50 transition-colors">
                 <Trash2 size={14} /> Excluir Pág Atual
               </button>
             )}
             
             <button 
               onClick={handleExecute} 
               disabled={loading} 
               className="bg-[#8B0000] text-white px-6 py-3 rounded font-bold hover:bg-[#a00000] flex items-center gap-2 disabled:opacity-50 font-premium-title transition-all shadow-md"
             >
               {loading ? <Loader2 className="animate-spin" /> : (mode === 'generate' ? 'GERAR AGORA' : 'EXECUTAR ALTERAÇÃO')}
             </button>
          </div>
        </div>
      </div>
      
      {/* Status Bar */}
      <div className="bg-gray-100 px-6 py-2 text-xs text-gray-500 font-mono border-t border-gray-200 flex justify-between">
        <span>Status: {loading ? 'PROCESSANDO...' : 'AGUARDANDO COMANDO'}</span>
        <span>Páginas Atuais: {pageCount} | Palavras (Pág): {wordCount}</span>
      </div>
    </div>
  );
};

export default AdminEditorialPanel;

import React, { useState } from 'react';
import { ShieldCheck, Library, AlertCircle, Loader2, WifiOff } from 'lucide-react';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';
import { APP_ID } from '../constants';
import { User } from '../types';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onAdminLogin: () => void;
  isFirebaseReady: boolean;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onAdminLogin, isFirebaseReady }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({ name: '', surname: '', password: '' });
  const [showAdminInput, setShowAdminInput] = useState(false);
  const [adminKey, setAdminKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async () => {
    // If firebase is not ready, we warn but try to proceed to trigger error handling fallback if needed
    if (!isFirebaseReady) {
       console.warn("Firebase not ready yet.");
    }

    setLoading(true); setError('');
    try {
      if (!formData.name || !formData.surname || !formData.password) throw new Error("Preencha todos os campos.");
      
      const studentId = `${formData.name.trim().toLowerCase()}.${formData.surname.trim().toLowerCase()}`;
      if (!studentId || studentId === '.') throw new Error("Nome inválido.");

      const studentRef = doc(db, 'artifacts', APP_ID, 'public', 'data', 'students', studentId);
      
      // Attempt to fetch document. This will throw if offline/config is bad.
      const docSnap = await getDoc(studentRef);

      if (isRegistering) {
        if (docSnap.exists()) throw new Error("Usuário já cadastrado.");
        await setDoc(studentRef, { ...formData, role: 'student', enrolledAt: serverTimestamp() });
        onLogin({ ...formData, uid: studentId, role: 'student' });
      } else {
        if (!docSnap.exists()) throw new Error("Usuário não encontrado.");
        if (docSnap.data()?.password !== formData.password) throw new Error("Senha incorreta.");
        
        const data = docSnap.data();
        onLogin({ 
            uid: studentId, 
            name: data?.name, 
            surname: data?.surname, 
            role: data?.role, 
            enrolledAt: data?.enrolledAt 
        });
      }
    } catch (err: any) { 
      console.error("Auth error:", err);
      
      // FALLBACK: OFFLINE / DEMO MODE
      // If the client is offline or config is invalid (placeholder), allow access in demo mode.
      if (
        err.message.includes("offline") || 
        err.message.includes("unavailable") || 
        err.code === "unavailable" ||
        err.code === "auth/internal-error" ||
        err.code === "auth/network-request-failed"
      ) {
         console.warn("Offline/Demo mode triggered due to error:", err.message);
         const demoUser: User = {
           uid: 'demo-student-offline',
           name: formData.name || 'Aluno',
           surname: formData.surname || 'Visitante',
           role: 'student',
           enrolledAt: new Date()
         };
         onLogin(demoUser);
         return;
      }

      setError(err.message || "Erro desconhecido."); 
    } finally { 
      setLoading(false); 
    }
  };

  const handleAdminCheck = () => {
    if (adminKey === 'LoloikiJ10@@') onAdminLogin();
    else setError("Acesso Negado.");
  };

  return (
    <div className="min-h-screen bg-[#0a0505] flex items-center justify-center p-4 font-serif relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[url('')]" style={{ pointerEvents: 'none' }}></div>
      <div className="max-w-md w-full bg-[#f5f2ea] rounded-xl shadow-2xl relative z-10 border-4 border-[#8B0000] overflow-hidden">
        <div className="bg-[#8B0000] p-8 text-center relative shadow-inner">
          <button onClick={() => setShowAdminInput(!showAdminInput)} className="absolute top-4 right-4 text-[#c5a059] opacity-60 hover:opacity-100 hover:scale-110 transition-all"><ShieldCheck size={24} /></button>
          <div className="w-20 h-20 bg-[#5a0000] rounded-full mx-auto flex items-center justify-center mb-4 border-2 border-[#c5a059] shadow-lg"><Library className="text-[#c5a059] h-10 w-10" /></div>
          <h1 className="text-3xl font-bold text-[#f5f2ea] tracking-tight font-premium-title">Teologia ADMA</h1>
          <p className="text-[#c5a059] text-xs uppercase tracking-[0.2em] mt-2 font-bold font-sans">Prof. Michel Felix</p>
        </div>
        {showAdminInput && (
          <div className="bg-black p-6 border-b-4 border-[#c5a059] animate-in slide-in-from-top duration-300">
            <p className="text-[#c5a059] text-xs font-mono mb-3 uppercase tracking-widest">Admin Access</p>
            <div className="flex gap-2">
              <input type="password" placeholder="Chave Mestra" className="bg-[#1a0f0f] text-white text-sm w-full p-3 border border-[#333] focus:border-[#c5a059] outline-none font-mono rounded" value={adminKey} onChange={(e) => setAdminKey(e.target.value)} />
              <button onClick={handleAdminCheck} className="bg-[#c5a059] text-black font-bold px-4 rounded hover:bg-white hover:scale-105 transition-all">OK</button>
            </div>
          </div>
        )}
        <div className="p-8 space-y-5">
          <div className="space-y-4 font-sans">
            <input 
              type="text" 
              placeholder="Nome" 
              className="w-full p-3 border-b-2 border-gray-300 bg-white/50 focus:border-[#8B0000] outline-none text-gray-900 placeholder-gray-600 font-medium" 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
            />
            <input 
              type="text" 
              placeholder="Sobrenome" 
              className="w-full p-3 border-b-2 border-gray-300 bg-white/50 focus:border-[#8B0000] outline-none text-gray-900 placeholder-gray-600 font-medium" 
              value={formData.surname} 
              onChange={e => setFormData({...formData, surname: e.target.value})} 
            />
            <input 
              type="password" 
              placeholder="Senha" 
              className="w-full p-3 border-b-2 border-gray-300 bg-white/50 focus:border-[#8B0000] outline-none text-gray-900 placeholder-gray-600 font-medium" 
              value={formData.password} 
              onChange={e => setFormData({...formData, password: e.target.value})} 
            />
          </div>
          {error && <div className="bg-red-50 text-red-700 p-3 rounded text-xs font-bold flex items-center gap-2 border-l-4 border-red-500"><AlertCircle size={16} /> {error}</div>}
          
          <button onClick={handleAuth} disabled={loading} className="w-full bg-[#2d1b1b] text-[#c5a059] font-bold py-4 rounded shadow-lg mt-6 hover:bg-[#402020] hover:scale-[1.02] transition-all disabled:opacity-50 uppercase tracking-wide font-premium-title">
            {loading ? <Loader2 className="animate-spin mx-auto" /> : (isRegistering ? 'Confirmar Matrícula' : 'Entrar')}
          </button>
          
          <p className="text-center text-xs text-gray-500 cursor-pointer hover:text-[#8B0000] transition-colors mt-4 font-bold uppercase tracking-wide font-sans" onClick={() => setIsRegistering(!isRegistering)}>
            {isRegistering ? '← Voltar' : 'Criar Conta →'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
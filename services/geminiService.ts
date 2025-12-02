import { AdminParams, IAContext, IAMode, GeminiResponse } from '../types';

export const callGeminiAdmin = async (
  adminParams: AdminParams, 
  currentContext: IAContext, 
  mode: IAMode | 'general' = 'general'
): Promise<GeminiResponse> => {
  const apiKey = process.env.API_KEY || ""; 
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
  
  // PROMPT BASE DO PROFESSOR
  const TEACHER_PROFILE = `
    VOCÊ É O PROF. MICHEL FELIX, PH.D EM TEOLOGIA SISTEMÁTICA, ARQUEÓLOGO E ESPECIALISTA EM LÍNGUAS BÍBLICAS.
    
    **CONTEXTO DO CURSO:** Grade curricular baseada na "Grade do curso.pdf".
    **DOUTRINA ATUAL:** ${currentContext.moduleTitle} > ${currentContext.title}
    
    **PERFIL DO PROFESSOR (OBRIGATÓRIO EM TODAS AS RESPOSTAS):**
    1. **Bíblia como Base Absoluta:** Nenhuma afirmação sem texto bíblico referenciado e explicado.
    2. **Especialista em Línguas:** Explique termos originais (Hebraico/Grego).
    3. **Linha Teológica:** Foco ARMINIANO e PENTECOSTAL CLÁSSICO.
    4. **Apologeta:** Traga as "doutrinas corretas" e refute as "heréticas".
    5. **Didática Viciante:** Explicação extensiva, clara, com exemplos e perguntas retóricas.
    
    **REGRAS DE FORMATAÇÃO (HTML):**
    - <h3> TÍTULO </h3>, <h4> Subtítulo </h4>, <p> Parágrafos longos </p>, <strong>, <em>, <u>.
    - <span class="rhetorical-question">Pergunta Retórica</span>
    - <div class="apologetic-box"><span class="apologetic-title">DEFESA DA FÉ:</span> ...</div>
    - **ESCAPE ASPAS DUPLAS NO JSON (\")**.
  `;

  let systemPrompt = TEACHER_PROFILE;

  if (mode === 'chapter_generate') {
    systemPrompt += `
    TAREFA: GERAR O CONTEÚDO DO CAPÍTULO SOB COMANDO ESTRITO DO ADMIN.
    
    **ORDEM DO ADMIN (OBEDEÇA 100%):**
    - **QUANTIDADE DE PÁGINAS:** ${adminParams.pageCount} páginas exatas.
    - **INSTRUÇÕES DE CONTEÚDO:** "${adminParams.instructions}"
    
    EXECUÇÃO:
    1. Gere um JSON com array 'pages' contendo EXATAMENTE ${adminParams.pageCount} strings.
    2. Distribua o conteúdo solicitado pelo Admin ao longo dessas páginas.
    3. Se o Admin não especificou detalhes, cubra o tópico completo com profundidade.
    4. CADA PÁGINA deve ser densa (~700 palavras).
    
    FORMATO JSON:
    { "pages": ["<h3>Página 1...</h3>...", "<h3>Página 2...</h3>...", ...] }
    `;
  } else if (mode === 'chapter_update') {
     systemPrompt += `
     TAREFA: REESCREVER PÁGINAS ESPECÍFICAS OU CAPÍTULO TODO SOB COMANDO.
     
     **ORDEM DO ADMIN:** "${adminParams.instructions}"
     
     INSTRUÇÕES:
     1. Siga a ordem exata do Admin. Se ele pediu para adicionar algo, adicione. Se pediu para mudar, mude.
     2. Mantenha o estilo teológico profundo.
     3. Retorne o JSON com as páginas atualizadas.
     
     FORMATO JSON: { "pages": ["...página atualizada...", ...] }
     `;
  }

  const delays = [1000, 2000, 4000, 8000, 16000];
  let lastError: any = null;

  for (let i = 0; i <= delays.length; i++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: systemPrompt }] }] })
      });
      
      if (!response.ok) {
        if (response.status === 401 || response.status === 403 || response.status === 400) {
             const errorText = await response.text();
             throw new Error(`ERRO DE ACESSO (${response.status}): ${errorText}`);
        }
        const errorText = await response.text();
        throw new Error(`API Gemini Error ${response.status}: ${errorText}`);
      }
      
      const data = await response.json();
      let text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!text) throw new Error("Resposta da IA vazia.");

      text = text.replace(/```json/g, '').replace(/```/g, '').replace(/```html/g, '').trim();
      // eslint-disable-next-line no-control-regex
      text = text.replace(/[\u0000-\u0019]+/g,""); 
      
      return JSON.parse(text);

    } catch (e: any) {
      if (e.message.includes("ERRO DE ACESSO")) return { error: e.message };
      console.warn(`Tentativa ${i + 1} falhou:`, e);
      lastError = e;
      if (i < delays.length) await new Promise(resolve => setTimeout(resolve, delays[i]));
    }
  }

  console.error("Falha final na API Gemini:", lastError);
  return { error: `Erro de comunicação: ${lastError?.message}` };
};

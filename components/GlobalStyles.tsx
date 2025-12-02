import React from 'react';

const GlobalStyles = () => (
  <style>{`
    .font-premium-title { font-family: 'Cinzel', serif; }
    .font-premium-body { font-family: 'Cormorant Garamond', serif; }

    .premium-content h3 {
      font-family: 'Cinzel', serif;
      color: #8B0000;
      font-size: 1.8rem;
      margin-top: 2.5rem;
      margin-bottom: 1.2rem;
      font-weight: 800;
      border-bottom: 2px solid #c5a059;
      padding-bottom: 0.5rem;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    
    .premium-content h4 {
      font-family: 'Cinzel', serif;
      color: #5a0000;
      font-size: 1.4rem;
      margin-top: 2rem;
      margin-bottom: 1rem;
      font-weight: 700;
      font-style: italic;
    }

    .premium-content p {
      margin-bottom: 1.8rem;
      font-size: 1.35rem; 
      line-height: 1.9;
      text-align: justify;
      color: #1a1a1a;
      text-indent: 3rem;
    }

    .premium-content strong { color: #8B0000; font-weight: 700; }
    .premium-content em { color: #333; font-style: italic; font-weight: 600; }
    .premium-content u { text-decoration: underline; text-decoration-color: #c5a059; text-decoration-thickness: 1px; text-underline-offset: 4px; }
    
    .premium-content ul { list-style-type: none; padding-left: 1.5rem; margin-bottom: 2rem; }
    .premium-content li { margin-bottom: 1rem; font-size: 1.3rem; font-family: 'Cormorant Garamond', serif; line-height: 1.7; position: relative; padding-left: 1.5rem; }
    .premium-content li::before { content: "•"; color: #8B0000; font-weight: bold; display: inline-block; width: 1em; margin-left: -1em; }
    
    .premium-content blockquote {
      border-left: 5px solid #8B0000;
      background-color: #f9f7f1;
      margin: 2rem 0;
      padding: 1.5rem 2rem;
      font-style: italic;
      color: #4a4a4a;
      font-size: 1.25rem;
      font-family: 'Cormorant Garamond', serif;
      box-shadow: 2px 2px 5px rgba(0,0,0,0.05);
    }

    .premium-content .rhetorical-question {
      font-weight: 700;
      color: #c5a059;
      font-family: 'Cinzel', serif;
      margin-top: 1.5rem;
      display: block;
    }

    .premium-content .apologetic-box {
      border: 2px solid #c5a059;
      background-color: #fffaf0;
      padding: 1.5rem;
      margin: 2rem 0;
      border-radius: 8px;
    }
    .premium-content .apologetic-title {
      font-family: 'Cinzel', serif;
      font-weight: 800;
      color: #5a0000;
      display: block;
      margin-bottom: 0.5rem;
      font-size: 1.1em;
    }
    
    ::-webkit-scrollbar { width: 10px; }
    ::-webkit-scrollbar-track { background: #f0e6d2; }
    ::-webkit-scrollbar-thumb { background: #8B0000; border-radius: 5px; border: 2px solid #f0e6d2; }
    ::-webkit-scrollbar-thumb:hover { background: #a00000; }
  `}</style>
);

export default GlobalStyles;

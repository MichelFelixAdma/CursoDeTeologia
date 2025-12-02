export const APP_ID = (typeof (window as any).__app_id !== 'undefined') 
  ? (window as any).__app_id 
  : 'teologia-adma-michel-admin-control-v31';

const generateInitialPlaceholder = (title: string) => {
  return [
    `<h3>[CAPÍTULO AGUARDANDO CONTEÚDO: ${title.toUpperCase()}]</h3>` +
    `<p>Este capítulo está pronto para receber o conteúdo acadêmico.</p>` +
    `<p>Utilize o painel <strong>"EDITOR CHEFE"</strong> abaixo para definir a quantidade de páginas e o conteúdo específico que deve ser abordado.</p>`
  ];
};

export const INITIAL_COURSE_DATA = {
  modules: [
    {
      id: 'mod1',
      title: 'Módulo 1: Doutrina de Deus',
      chapters: [
        { title: '1. Introdução', pages: generateInitialPlaceholder('Introdução') },
        { title: '2. O que é a Doutrina de Deus', pages: generateInitialPlaceholder('O que é a Doutrina') },
        { title: '3. Provas da existência de Deus', pages: generateInitialPlaceholder('Provas da Existência') },
        { title: '4. Revelação de Deus', pages: generateInitialPlaceholder('Revelação de Deus') },
        { title: '5. Os Nomes de Deus', pages: generateInitialPlaceholder('Nomes de Deus') },
        { title: '6. Natureza de Deus', pages: generateInitialPlaceholder('Natureza de Deus') },
        { title: '7. Atributos incomunicáveis', pages: generateInitialPlaceholder('Atributos Incomunicáveis') },
        { title: '8. Atributos comunicáveis', pages: generateInitialPlaceholder('Atributos Comunicáveis') },
        { title: '9. Trindade Santa', pages: generateInitialPlaceholder('Trindade Santa') },
        { title: '10. Função de cada pessoa da Trindade', pages: generateInitialPlaceholder('Função da Trindade') },
        { title: '11. As obras de Deus', pages: generateInitialPlaceholder('Obras de Deus') },
        { title: '12. Decretos de Deus', pages: generateInitialPlaceholder('Decretos de Deus') },
        { title: '13. Ordem dos decretos de Deus', pages: generateInitialPlaceholder('Ordem dos Decretos') },
        { title: '14. Predestinação', pages: generateInitialPlaceholder('Predestinação') },
        { title: '15. Cosmovisão', pages: generateInitialPlaceholder('Cosmovisão') },
        { title: '16. Anjos', pages: generateInitialPlaceholder('Anjos') },
        { title: '17. Condição original', pages: generateInitialPlaceholder('Condição Original') },
        { title: '18. Anjos maus', pages: generateInitialPlaceholder('Anjos Maus') }
      ]
    },
    {
      id: 'mod2',
      title: 'Módulo 2: Doutrina do Homem',
      chapters: [
        { title: '1. Introdução', pages: generateInitialPlaceholder('Introdução Antropologia') },
        { title: '2. Origem do homem', pages: generateInitialPlaceholder('Origem do Homem') },
        { title: '3. Origem da alma', pages: generateInitialPlaceholder('Origem da Alma') },
        { title: '4. Natureza do homem', pages: generateInitialPlaceholder('Natureza do Homem') },
        { title: '5. Pecado', pages: generateInitialPlaceholder('Pecado') }
      ]
    },
    {
      id: 'mod3',
      title: 'Módulo 3: Doutrina de Cristo',
      chapters: [
        { title: '1. Introdução', pages: generateInitialPlaceholder('Introdução Cristologia') },
        { title: '2. A Divindade de Cristo', pages: generateInitialPlaceholder('Divindade de Cristo') },
        { title: '3. A Humanidade de Cristo', pages: generateInitialPlaceholder('Humanidade de Cristo') },
        { title: '4. A União das Naturezas', pages: generateInitialPlaceholder('União Hipostática') },
        { title: '5. A morte de Cristo', pages: generateInitialPlaceholder('Morte de Cristo') },
        { title: '6. A ressurreição de Cristo', pages: generateInitialPlaceholder('Ressurreição de Cristo') },
        { title: '7. A ascensão de Cristo', pages: generateInitialPlaceholder('Ascensão de Cristo') },
        { title: '8. Os ofícios de Cristo', pages: generateInitialPlaceholder('Ofícios de Cristo') }
      ]
    },
    {
      id: 'mod4',
      title: 'Módulo 4: Doutrina da Salvação',
      chapters: [
        { title: '1. Introdução', pages: generateInitialPlaceholder('Introdução Soteriologia') },
        { title: '2. Eleição', pages: generateInitialPlaceholder('Eleição') },
        { title: '3. Vocação', pages: generateInitialPlaceholder('Vocação') },
        { title: '4. Conversão', pages: generateInitialPlaceholder('Conversão') },
        { title: '5. Regeneração', pages: generateInitialPlaceholder('Regeneração') },
        { title: '6. Justificação', pages: generateInitialPlaceholder('Justificação') },
        { title: '7. Adoção', pages: generateInitialPlaceholder('Adoção') },
        { title: '8. Santificação', pages: generateInitialPlaceholder('Santificação') },
        { title: '9. Perseverança', pages: generateInitialPlaceholder('Perseverança') },
        { title: '10. Glorificação', pages: generateInitialPlaceholder('Glorificação') }
      ]
    },
    {
      id: 'mod5',
      title: 'Módulo 5: Doutrina do Espírito Santo',
      chapters: [
        { title: '1. Introdução', pages: generateInitialPlaceholder('Introdução Pneumatologia') },
        { title: '2. A personalidade do Espírito Santo', pages: generateInitialPlaceholder('Personalidade') },
        { title: '3. A divindade do Espírito Santo', pages: generateInitialPlaceholder('Divindade') },
        { title: '4. A obra do Espírito no AT', pages: generateInitialPlaceholder('Obra no AT') },
        { title: '5. A obra do Espírito no NT', pages: generateInitialPlaceholder('Obra no NT') },
        { title: '6. O batismo com o Espírito Santo', pages: generateInitialPlaceholder('Batismo com Espírito') },
        { title: '7. Os dons espirituais', pages: generateInitialPlaceholder('Dons Espirituais') },
        { title: '8. O dom de cura', pages: generateInitialPlaceholder('Dom de Cura') },
        { title: '9. O dom de línguas', pages: generateInitialPlaceholder('Dom de Línguas') },
        { title: '10. O dom de profecia', pages: generateInitialPlaceholder('Dom de Profecia') }
      ]
    },
    {
      id: 'mod6',
      title: 'Módulo 6: Doutrina da Igreja',
      chapters: [
        { title: '1. Introdução', pages: generateInitialPlaceholder('Introdução Eclesiologia') },
        { title: '2. O que é Doutrina da Igreja', pages: generateInitialPlaceholder('O que é Doutrina') },
        { title: '3. Origem da Igreja', pages: generateInitialPlaceholder('Origem da Igreja') },
        { title: '4. O que é Igreja', pages: generateInitialPlaceholder('O que é Igreja') },
        { title: '5. Igreja e o cânon das Escrituras', pages: generateInitialPlaceholder('Igreja e Cânon') },
        { title: '6. Autoridade das Escrituras', pages: generateInitialPlaceholder('Autoridade Escrituras') },
        { title: '7. A pureza da Igreja', pages: generateInitialPlaceholder('Pureza da Igreja') },
        { title: '8. As marcas da Igreja', pages: generateInitialPlaceholder('Marcas da Igreja') },
        { title: '9. A Igreja e suas formas de governo', pages: generateInitialPlaceholder('Formas de Governo') },
        { title: '10. Oficiais da Igreja', pages: generateInitialPlaceholder('Oficiais') },
        { title: '11. A Igreja e as mulheres', pages: generateInitialPlaceholder('Igreja e Mulheres') },
        { title: '12. Igreja e os meios de graça', pages: generateInitialPlaceholder('Meios de Graça') },
        { title: '13. Analisando os meios de graça', pages: generateInitialPlaceholder('Analisando Meios') },
        { title: '14. Tipos de batismo', pages: generateInitialPlaceholder('Tipos de Batismo') },
        { title: '15. Batismo infantil', pages: generateInitialPlaceholder('Batismo Infantil') },
        { title: '16. Objeções e base para o batismo infantil', pages: generateInitialPlaceholder('Objeções Batismo Infantil') },
        { title: '17. A Missio Dei e a Igreja', pages: generateInitialPlaceholder('Missio Dei') }
      ]
    },
    {
      id: 'mod7',
      title: 'Módulo 7: Doutrina das Últimas Coisas',
      chapters: [
        { title: '1. Introdução', pages: generateInitialPlaceholder('Introdução Escatologia') },
        { title: '2. Duas categorias de tempo', pages: generateInitialPlaceholder('Categorias de Tempo') },
        { title: '3. A volta de Cristo', pages: generateInitialPlaceholder('Volta de Cristo') },
        { title: '4. Milênio', pages: generateInitialPlaceholder('Milênio') },
        { title: '5. O Anticristo', pages: generateInitialPlaceholder('O Anticristo') },
        { title: '6. O juízo final', pages: generateInitialPlaceholder('Juízo Final') },
        { title: '7. O Inferno', pages: generateInitialPlaceholder('O Inferno') },
        { title: '8. O Céu', pages: generateInitialPlaceholder('O Céu') }
      ]
    }
  ]
};

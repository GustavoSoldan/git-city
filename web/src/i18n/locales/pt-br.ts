/** Idioma de referência: os outros precisam ter exatamente estas chaves. */
export const ptBR = {
  common: {
    username: 'Usuário do GitHub',
    seeCity: 'Ver cidade',
    language: 'Idioma',
    loading: 'Carregando',
    noLanguage: 'Sem linguagem',
  },
  home: {
    title: 'Todo GitHub é uma cidade',
    description:
      'Digite um usuário e passeie pela cidade que ele construiu. Cada repositório é um prédio.',
    examples: 'Ou visite uma destas:',
    howToRead: 'Como ler a cidade',
    height: 'Altura',
    heightMeaning: 'tamanho do projeto',
    color: 'Cor',
    colorMeaning: 'linguagem principal',
    windows: 'Janelas acesas',
    windowsMeaning: 'atividade recente',
  },
  city: {
    building: 'Construindo a cidade de {{username}}',
    errorTitle: 'Não deu para construir essa cidade',
    emptyTitle: 'Terreno vazio',
    emptyDescription:
      '{{username}} ainda não tem repositórios públicos próprios.',
    buildings_one: '{{count}} prédio',
    buildings_other: '{{count}} prédios',
    chooseRepo: 'Escolher repositório',
    legendCommits: 'Altura: commits. Janelas acesas: atividade recente.',
    legendSize:
      'Altura: tamanho do repositório. Janelas acesas: atividade recente.',
  },
  repo: {
    close: 'Fechar detalhes',
    commits: 'Commits',
    size: 'Tamanho',
    stars: 'Estrelas',
    lastPush: 'Último push',
    neverPushed: 'sem registro',
    open: 'Abrir no GitHub',
  },
  errors: {
    invalid_username: 'Esse nome de usuário do GitHub não é válido.',
    not_found: 'Usuário não encontrado no GitHub.',
    rate_limited:
      'O limite de consultas ao GitHub acabou. Tente de novo mais tarde.',
    unexpected: 'O GitHub não respondeu como esperado. Tente de novo.',
    network:
      'Não foi possível falar com o servidor. Tente de novo em instantes.',
  },
  notFound: {
    title: 'Essa rua não existe',
    description: 'A página não foi encontrada ou algo quebrou no caminho.',
    back: 'Voltar ao início',
  },
}

export type Translation = typeof ptBR

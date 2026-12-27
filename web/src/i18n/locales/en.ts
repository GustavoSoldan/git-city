import type { Translation } from './pt-br'

export const en: Translation = {
  common: {
    username: 'GitHub username',
    seeCity: 'See city',
    language: 'Language',
    loading: 'Loading',
    noLanguage: 'No language',
  },
  home: {
    title: 'Every GitHub is a city',
    description:
      'Type a username and explore the city they have built. Every repository is a building.',
    examples: 'Or visit one of these:',
    howToRead: 'How to read the city',
    height: 'Height',
    heightMeaning: 'project size',
    color: 'Color',
    colorMeaning: 'main language',
    windows: 'Lit windows',
    windowsMeaning: 'recent activity',
  },
  city: {
    building: 'Building the city of {{username}}',
    errorTitle: 'This city could not be built',
    emptyTitle: 'Empty land',
    emptyDescription: '{{username}} has no public repositories of their own.',
    buildings_one: '{{count}} building',
    buildings_other: '{{count}} buildings',
    chooseRepo: 'Choose a repository',
    legendCommits: 'Height: commits. Lit windows: recent activity.',
    legendSize: 'Height: repository size. Lit windows: recent activity.',
  },
  repo: {
    close: 'Close details',
    commits: 'Commits',
    size: 'Size',
    stars: 'Stars',
    lastPush: 'Last push',
    neverPushed: 'no record',
    open: 'Open on GitHub',
  },
  errors: {
    invalid_username: 'That is not a valid GitHub username.',
    not_found: 'User not found on GitHub.',
    rate_limited: 'The GitHub request limit was reached. Try again later.',
    unexpected: 'GitHub did not respond as expected. Try again.',
    network: 'Could not reach the server. Try again in a moment.',
  },
  notFound: {
    title: 'This street does not exist',
    description: 'The page was not found, or something broke along the way.',
    back: 'Back to home',
  },
}

export const TGZ_NAME = 'ui-kit-tgz.tgz';
export const VITE_PROJECT = 'packages/vite-project';

export const getProjectName = (projectPath) =>
  projectPath.split('/')[1] ?? 'Название проекта не найдено ????';

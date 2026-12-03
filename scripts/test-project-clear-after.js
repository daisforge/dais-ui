/* eslint-disable no-console */

import path from 'path';

import {
  getProjectName,
  TGZ_NAME,
  VITE_PROJECT,
} from './test-project-constants.js';
import {
  defaultColor,
  findFilesByExtension,
  greenColor,
  rmrf,
} from './utils.js';

const PROJECT = VITE_PROJECT;
const PROJECT_NAME = getProjectName(PROJECT);

// package.json не удаляем — он под контролем версий
const DELETE_ARR = ['package-lock.json', 'node_modules', TGZ_NAME];

function main() {
  console.log(
    `${greenColor}Удаление файлов ${DELETE_ARR.join(
      ', ',
    )} в проекте ${PROJECT_NAME}...${defaultColor}`,
  );
  try {
    DELETE_ARR.forEach((fileOrDir) => {
      rmrf(`${PROJECT}/${fileOrDir}`);
    });
    // на всякий удаляем любые .tgz файлы
    const oldTgzFiles = findFilesByExtension(PROJECT, '.tgz');
    for (const file of oldTgzFiles) {
      rmrf(path.join(PROJECT, file));
    }

    console.log(
      `${greenColor}Удаление файлов завершилось успешно!${defaultColor}`,
    );
  } catch (error) {
    console.warn('Удаление завершилось с ошибкой', error);
  }
}

main();

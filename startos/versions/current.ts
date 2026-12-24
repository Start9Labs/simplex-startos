import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '7.2.0:0',
  releaseNotes: {
    en_US: `Updated SimpleX to 7.2.0. The SMP and XFTP servers use less memory, including when the SMP server forwards messages for private routing.

Full upstream release notes: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    es_ES: `Actualiza SimpleX a la versión 7.2.0. Los servidores SMP y XFTP usan menos memoria, también cuando el servidor SMP reenvía mensajes para el enrutamiento privado.

Notas completas de la versión original: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    de_DE: `Aktualisiert SimpleX auf 7.2.0. Die SMP- und XFTP-Server benötigen weniger Arbeitsspeicher, auch wenn der SMP-Server Nachrichten für das Private Routing weiterleitet.

Vollständige Versionshinweise des Upstream-Projekts: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    pl_PL: `Aktualizuje SimpleX do wersji 7.2.0. Serwery SMP i XFTP zużywają mniej pamięci, również gdy serwer SMP przekazuje wiadomości w ramach prywatnego routingu.

Pełne informacje o wydaniu od twórców: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    fr_FR: `Met à jour SimpleX vers la version 7.2.0. Les serveurs SMP et XFTP utilisent moins de mémoire, y compris lorsque le serveur SMP relaie des messages pour le routage privé.

Notes de version complètes du projet amont : https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

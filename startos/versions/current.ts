import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '7.2.2:0',
  releaseNotes: {
    en_US: `Updated SimpleX to 7.2.2, which changes how link reports work on the SMP server's web pages. Those pages are disabled on StartOS, so nothing changes in how your servers behave.

Full upstream release notes: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.2`,
    es_ES: `Actualiza SimpleX a la versión 7.2.2, que cambia el funcionamiento de las denuncias de enlaces en las páginas web del servidor SMP. Esas páginas están desactivadas en StartOS, por lo que el comportamiento de tus servidores no cambia.

Notas completas de la versión original: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.2`,
    de_DE: `Aktualisiert SimpleX auf 7.2.2, das die Meldung von Links auf den Webseiten des SMP-Servers ändert. Diese Seiten sind unter StartOS deaktiviert, daher ändert sich am Verhalten Ihrer Server nichts.

Vollständige Versionshinweise des Upstream-Projekts: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.2`,
    pl_PL: `Aktualizuje SimpleX do wersji 7.2.2, która zmienia działanie zgłoszeń linków na stronach internetowych serwera SMP. Te strony są wyłączone w StartOS, więc działanie Twoich serwerów się nie zmienia.

Pełne informacje o wydaniu od twórców: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.2`,
    fr_FR: `Met à jour SimpleX vers la version 7.2.2, qui modifie le fonctionnement des signalements de liens sur les pages web du serveur SMP. Ces pages sont désactivées sur StartOS, le comportement de vos serveurs ne change donc pas.

Notes de version complètes du projet amont : https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.2`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})

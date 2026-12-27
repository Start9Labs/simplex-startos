import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '7.2.1:0',
  releaseNotes: {
    en_US: `Updated SimpleX to 7.2.1, a small maintenance release with no noticeable changes to the SMP and XFTP servers on StartOS.

Full upstream release notes: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.1`,
    es_ES: `Actualiza SimpleX a la versión 7.2.1, una pequeña versión de mantenimiento sin cambios apreciables en los servidores SMP y XFTP en StartOS.

Notas completas de la versión original: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.1`,
    de_DE: `Aktualisiert SimpleX auf 7.2.1, eine kleine Wartungsversion ohne spürbare Änderungen an den SMP- und XFTP-Servern unter StartOS.

Vollständige Versionshinweise des Upstream-Projekts: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.1`,
    pl_PL: `Aktualizuje SimpleX do wersji 7.2.1, niewielkiego wydania konserwacyjnego bez zauważalnych zmian w serwerach SMP i XFTP w StartOS.

Pełne informacje o wydaniu od twórców: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.1`,
    fr_FR: `Met à jour SimpleX vers la version 7.2.1, une petite version de maintenance sans changement notable pour les serveurs SMP et XFTP sur StartOS.

Notes de version complètes du projet amont : https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.1`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})

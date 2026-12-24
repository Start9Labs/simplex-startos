import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { readdir, rename } from 'fs/promises'
import { sdk } from '../sdk'

export const current = VersionInfo.of({
  version: '7.2.0:1',
  releaseNotes: {
    en_US: `Fixes SimpleX failing to start after the update to 7.2.0 on servers first installed in 2024.

Updated SimpleX to 7.2.0. The SMP and XFTP servers use less memory, including when the SMP server forwards messages for private routing.

Full upstream release notes: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    es_ES: `Corrige que SimpleX no arrancara tras actualizar a 7.2.0 en servidores instalados por primera vez en 2024.

Actualiza SimpleX a la versión 7.2.0. Los servidores SMP y XFTP usan menos memoria, también cuando el servidor SMP reenvía mensajes para el enrutamiento privado.

Notas completas de la versión original: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    de_DE: `Behebt, dass SimpleX nach dem Update auf 7.2.0 auf Servern, die 2024 erstmals installiert wurden, nicht startete.

Aktualisiert SimpleX auf 7.2.0. Die SMP- und XFTP-Server benötigen weniger Arbeitsspeicher, auch wenn der SMP-Server Nachrichten für das Private Routing weiterleitet.

Vollständige Versionshinweise des Upstream-Projekts: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    pl_PL: `Naprawia błąd, przez który SimpleX nie uruchamiał się po aktualizacji do 7.2.0 na serwerach zainstalowanych po raz pierwszy w 2024 roku.

Aktualizuje SimpleX do wersji 7.2.0. Serwery SMP i XFTP zużywają mniej pamięci, również gdy serwer SMP przekazuje wiadomości w ramach prywatnego routingu.

Pełne informacje o wydaniu od twórców: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    fr_FR: `Corrige l’échec du démarrage de SimpleX après la mise à jour vers 7.2.0 sur les serveurs installés pour la première fois en 2024.

Met à jour SimpleX vers la version 7.2.0. Les serveurs SMP et XFTP utilisent moins de mémoire, y compris lorsque le serveur SMP relaie des messages pour le routage privé.

Notes de version complètes du projet amont : https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
  },
  migrations: {
    up: async () => {
      // Without the Z, the servers crash trying to prune these backups.
      for (const dir of [
        sdk.volumes['smp-state'].path,
        sdk.volumes['xftp-state'].path,
      ]) {
        for (const name of await readdir(dir)) {
          if (
            /-server-store\.log\.\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(name)
          ) {
            await rename(`${dir}/${name}`, `${dir}/${name}Z`)
          }
        }
      }
    },
    down: IMPOSSIBLE,
  },
})

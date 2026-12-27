import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { readdir, rename } from 'fs/promises'
import { sdk } from '../sdk'

export const v_7_2_0_1 = VersionInfo.of({
  version: '7.2.0:1',
  releaseNotes: {
    en_US: `Fixes a startup crash after updating older installations to SimpleX 7.2.0.

Updated SimpleX to 7.2.0. The SMP and XFTP servers use less memory, including when the SMP server forwards messages for private routing.

Full upstream release notes: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    es_ES: `Corrige un fallo de inicio al actualizar instalaciones antiguas a SimpleX 7.2.0.

Actualiza SimpleX a la versión 7.2.0. Los servidores SMP y XFTP usan menos memoria, también cuando el servidor SMP reenvía mensajes para el enrutamiento privado.

Notas completas de la versión original: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    de_DE: `Behebt einen Absturz beim Start nach dem Update älterer Installationen auf SimpleX 7.2.0.

Aktualisiert SimpleX auf 7.2.0. Die SMP- und XFTP-Server benötigen weniger Arbeitsspeicher, auch wenn der SMP-Server Nachrichten für das Private Routing weiterleitet.

Vollständige Versionshinweise des Upstream-Projekts: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    pl_PL: `Naprawia awarię podczas uruchamiania po aktualizacji starszych instalacji do SimpleX 7.2.0.

Aktualizuje SimpleX do wersji 7.2.0. Serwery SMP i XFTP zużywają mniej pamięci, również gdy serwer SMP przekazuje wiadomości w ramach prywatnego routingu.

Pełne informacje o wydaniu od twórców: https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
    fr_FR: `Corrige un plantage au démarrage après la mise à jour d’anciennes installations vers SimpleX 7.2.0.

Met à jour SimpleX vers la version 7.2.0. Les serveurs SMP et XFTP utilisent moins de mémoire, y compris lorsque le serveur SMP relaie des messages pour le routage privé.

Notes de version complètes du projet amont : https://github.com/simplex-chat/simplexmq/releases/tag/v7.2.0`,
  },
  migrations: {
    up: async () => {
      // The servers crash pruning a backup whose timestamp lacks a Z; the prefix hides it from them.
      for (const dir of [
        sdk.volumes['smp-state'].path,
        sdk.volumes['xftp-state'].path,
      ]) {
        for (const name of await readdir(dir)) {
          if (
            /^(smp|file)-server-store\.log\.\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(
              name,
            )
          ) {
            await rename(`${dir}/${name}`, `${dir}/legacy-${name}`)
          }
        }
      }
    },
    down: IMPOSSIBLE,
  },
})

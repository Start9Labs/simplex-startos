import { FileHelper } from '@start9labs/start-sdk'
import { sdk } from './sdk'
import { smpPort, xftpHostId, xftpInterfaceId, xftpPort } from './utils'
import { smpServerIni } from './fileModels/smpServer.ini'
import { i18n } from './i18n'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  // get fingerprints
  const smpFingerprint = await FileHelper.string({
    base: sdk.volumes['smp-configs'],
    subpath: './fingerprint',
  })
    .read()
    .const(effects)
    .then((f) => f?.trim())

  const xftpFingerprint = await FileHelper.string({
    base: sdk.volumes['xftp-configs'],
    subpath: './fingerprint',
  })
    .read()
    .const(effects)
    .then((f) => f?.trim())

  // get password
  const password = await smpServerIni
    .read((s) => s.AUTH.create_password)
    .const(effects)

  // ** SMP Server **
  const smpMulti = sdk.MultiHost.of(effects, 'main')
  const smpMultiOrigin = await smpMulti.bindPort(smpPort, {
    protocol: null,
    transport: 'tcp',
    addSsl: null,
    preferredExternalPort: smpPort,
    secure: { ssl: false },
  })
  const smp = sdk.createInterface(effects, {
    name: i18n('SMP Server'),
    id: 'smp',
    description: i18n('The SMP server for SimpleX'),
    type: 'api',
    masked: true,
    schemeOverride: { ssl: 'smp', noSsl: 'smp' },
    username: `${smpFingerprint}:${password}`,
    path: '',
    query: {},
  })
  const smpReceipt = await smpMultiOrigin.export([smp])

  // ** XFTP Server **
  const xftpMulti = sdk.MultiHost.of(effects, xftpHostId)
  const xftpMultiOrigin = await xftpMulti.bindPort(xftpPort, {
    protocol: null,
    transport: 'tcp',
    addSsl: null,
    preferredExternalPort: xftpPort,
    secure: { ssl: false },
  })
  const xftp = sdk.createInterface(effects, {
    name: i18n('XFTP Server'),
    id: xftpInterfaceId,
    description: i18n('The XFTP server for SimpleX'),
    type: 'api',
    masked: true,
    schemeOverride: { ssl: 'xftp', noSsl: 'xftp' },
    username: `${xftpFingerprint}:${password}`,
    path: '',
    query: {},
  })
  const xftpReceipt = await xftpMultiOrigin.export([xftp])

  const receipts = [smpReceipt, xftpReceipt]

  // @TODO consider implementing optional web info page.
  //
  // smp-server serves an info page and link-report endpoints when [WEB]
  // listens. To enable the info page:
  //   1. Isolate the listener from the service bridge before enabling [WEB]
  //      `http` in smpServerIni. Keep `https`/`cert`/`key` unset.
  //   2. Ensure smp-server has generated the static site — either passing
  //      extra flags at `smp-server init` time or running a post-init step
  //      that populates ${smpStatePath}/www.
  //   3. Gate on user preference (e.g. a store.json flag toggled via
  //      action) so users who don't want a public info page can opt out.
  //   4. Define `webPort` and uncomment the block below.
  //
  // if (store.enableWeb) {
  //   const infoMultiOrigin = await smpMulti.bindPort(webPort, {
  //     protocol: 'http',
  //   })
  //   const info = sdk.createInterface(effects, {
  //     name: 'Info UI',
  //     id: 'info',
  //     description: 'Information about your SMP server',
  //     type: 'ui',
  //     masked: false,
  //     schemeOverride: null,
  //     username: null,
  //     path: '',
  //     query: {},
  //   })
  //   receipts.push(await infoMultiOrigin.export([info]))
  // }

  return receipts
})

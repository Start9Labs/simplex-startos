import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { smpControlPort, smpPort, smpStatePath } from '../utils'
import * as INI from './ini-lib'

const storeLogSchema = z.looseObject({
  enable: z.literal('on').catch('on'),
  expire_messages_days: z.literal(365).catch(365),
  expire_messages_on_start: z.literal('off').catch('off'),
  expire_ntfs_hours: z.literal(168).catch(168),
})

const authSchema = z.looseObject({
  create_password: z.string(),
})

const transportSchema = z.looseObject({
  host: z.literal('<hostnames>').catch('<hostnames>'),
  port: z.literal(`${smpPort},443`).catch(`${smpPort},443`),
  log_tls_errors: z.literal('off').catch('off'),
  websockets: z.literal('off').catch('off'),
  control_port: z.literal(smpControlPort).catch(smpControlPort),
})

const proxySchema = z.looseObject({
  socks_proxy: z.string().optional().catch(undefined),
})

const inactiveClientsSchema = z.looseObject({
  disconnect: z.literal('off').catch('off'),
})

const webSchema = z.looseObject({
  static_path: z.literal(`${smpStatePath}/www`).catch(`${smpStatePath}/www`),
  // Wildcard listeners are reachable on the bridge without an interface.
  http: z.undefined().catch(undefined),
  https: z.undefined().catch(undefined),
  cert: z.undefined().catch(undefined),
  key: z.undefined().catch(undefined),
})

const shape = z.looseObject({
  STORE_LOG: storeLogSchema.catch(() => storeLogSchema.parse({})),
  AUTH: authSchema,
  TRANSPORT: transportSchema.catch(() => transportSchema.parse({})),
  PROXY: proxySchema.catch(() => proxySchema.parse({})),
  INACTIVE_CLIENTS: inactiveClientsSchema.catch(() =>
    inactiveClientsSchema.parse({}),
  ),
  WEB: webSchema.catch(() => webSchema.parse({})),
})

export type SmpServerConfig = z.infer<typeof shape>

export const smpServerIni = FileHelper.raw<SmpServerConfig>(
  {
    base: sdk.volumes['smp-configs'],
    subpath: './smp-server.ini',
  },
  (inData) => INI.stringify(inData as INI.IniInputData),
  (inString) => INI.parse(inString),
  (data) => shape.parse(data),
)

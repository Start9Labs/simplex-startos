import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v_6_5_2_1 } from './v6.5.2_1'
import { v_7_0_1_2 } from './v7.0.1_2'
import { v_7_0_1_3 } from './v7.0.1_3'
import { v_7_2_0_1 } from './v7.2.0_1'

export const versionGraph = VersionGraph.of({
  current,
  other: [v_7_2_0_1, v_7_0_1_3, v_7_0_1_2, v_6_5_2_1],
})

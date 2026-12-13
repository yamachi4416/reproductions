import { config } from '@vue/test-utils'
import { vaporInteropPlugin } from 'vue'

// Every mount is a virtual-DOM tree, so the interop plugin is installed on each one.
config.global.plugins.push(vaporInteropPlugin)

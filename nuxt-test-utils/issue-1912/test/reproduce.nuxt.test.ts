import { expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import VaporProbe from '../components/VaporProbe.vue'

it('mounts a Vapor component', async () => {
  expect.hasAssertions()
  const wrapper = await mountSuspended(VaporProbe)
  expect(wrapper.text()).toBe('vapor')
})

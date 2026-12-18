import { afterEach, describe, expect, it } from 'vitest'
import { enableAutoUnmount } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { ChildItem, LargeScreen } from '#components'

enableAutoUnmount(afterEach)

describe('issue-1914', () => {
  for (let i = 0; i < 60; i++) {
    it(`mounts large screen #${i}`, async () => {
      const wrapper = await mountSuspended(LargeScreen, {
        route: `/?test=${i}`,
      })
      const items = wrapper.findAllComponents(ChildItem)
      expect(items).toHaveLength(20)
      expect(wrapper.findComponent(ChildItem).exists()).toBe(true)
    })
  }
})

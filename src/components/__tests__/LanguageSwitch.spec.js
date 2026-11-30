import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import App from '@/App.vue'
import { setLocale } from '@/i18n'

describe('LanguageSwitch', () => {
  afterEach(() => setLocale('pt'))

  it('switches the whole page to English and back', async () => {
    // The canvas background is not supported by jsdom and is irrelevant here.
    const wrapper = mount(App, { global: { stubs: { MatrixRain: true } } })
    const switcher = wrapper.find('[role="group"]')
    expect(wrapper.find('#experiencia h2').text()).toBe('Experiência profissional')
    expect(switcher.find('button[aria-pressed="true"]').text()).toBe('PT')

    await switcher.find('button[lang="en"]').trigger('click')
    expect(wrapper.find('#experiencia h2').text()).toBe('Professional experience')
    expect(wrapper.find('header a[download]').attributes('href')).toBe(
      '/Hudson_Teles_Resume_EN.pdf',
    )
    expect(document.documentElement.lang).toBe('en')
    expect(window.localStorage.getItem('portfolio-locale')).toBe('en')

    await switcher.find('button[lang="pt-BR"]').trigger('click')
    expect(wrapper.find('#experiencia h2').text()).toBe('Experiência profissional')
    expect(document.documentElement.lang).toBe('pt-BR')
  })

  it('keeps both languages with the same content shape', async () => {
    const pt = await import('@/data/content/pt')
    const en = await import('@/data/content/en')
    expect(Object.keys(en).sort()).toEqual(Object.keys(pt).sort())
    expect(en.experiences.length).toBe(pt.experiences.length)
    expect(en.skillGroups.length).toBe(pt.skillGroups.length)
    expect(Object.keys(en.ui).sort()).toEqual(Object.keys(pt.ui).sort())
  })
})

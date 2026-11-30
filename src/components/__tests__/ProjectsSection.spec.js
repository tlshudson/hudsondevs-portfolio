import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import ProjectsSection from '../ProjectsSection.vue'
import { projects } from '@/data/content/pt'

describe('ProjectsSection', () => {
  const wrapper = mount(ProjectsSection)

  it('renders every featured case with its role and highlights', () => {
    const cases = wrapper.findAll('article')
    expect(cases).toHaveLength(projects.length)
    cases.forEach((item, index) => {
      expect(item.find('h3').text()).toBe(projects[index].title)
      expect(item.text()).toContain(projects[index].role)
      expect(item.findAll('h4 + ul li')).toHaveLength(projects[index].highlights.length)
    })
  })

  it('only links to source code when a public repository is set', () => {
    const withRepository = projects.filter((project) => project.repository).length
    expect(wrapper.findAll('article a[href*="github.com"]')).toHaveLength(withRepository)
  })
})

import { FSExplorer, FSHTMLFile } from '@/core/filesystem'

// Project list for the mobile view.
// Keep in sync with public/content/{fr,en}/projects.html (the desktop version of this list).

export interface ProjectEntry {
  title: string
  logo: string
  // File name in /home/shark/Desktop/Projects (see filesystem.ts)
  file: string
}

export interface ProjectGroup {
  // Locale key of the sub-title, e.g. the internship name
  titleKey?: string
  projects: ProjectEntry[]
}

export interface ProjectSection {
  titleKey: string
  groups: ProjectGroup[]
}

export const projectSections: ProjectSection[] = [
  {
    titleKey: 'mobile.sections.work',
    groups: [
      {
        titleKey: 'mobile.sections.lupm',
        projects: [
          { title: 'Pollux', logo: 'pollux', file: 'Pollux.html' },
          { title: 'PIGEON', logo: 'pigeon', file: 'PIGEON.html' }
        ]
      },
      {
        titleKey: 'mobile.sections.kloe',
        projects: [{ title: '3DSlicer', logo: '3dslicer', file: '3DSlicer.html' }]
      }
    ]
  },
  {
    titleKey: 'mobile.sections.personal',
    groups: [
      {
        projects: [
          { title: 'Arcana', logo: 'arcana', file: 'Arcana.html' },
          { title: 'Catscape', logo: 'catscape', file: 'Catscape.html' },
          { title: 'SharkOS', logo: 'sharkos', file: 'SharkOS.html' },
          { title: 'Shift', logo: 'shift', file: 'Shift.html' }
        ]
      }
    ]
  },
  {
    titleKey: 'mobile.sections.study',
    groups: [
      {
        projects: [
          { title: 'Exactly Enough Items', logo: 'eei', file: 'Exactly Enough Items.html' },
          { title: 'E:cclesia', logo: 'ecclesia', file: 'E:cclesia.html' }
        ]
      }
    ]
  }
]

const fs = new FSExplorer()

// Same resolution as FirefoxApp.loadHTML: file node -> content/<locale>/projects/<x>.html
export function projectUrl(project: ProjectEntry, locale: string): string | null {
  const file = fs.getFile(`/home/shark/Desktop/Projects/${project.file}`)
  if (!(file instanceof FSHTMLFile)) return null
  return file.path.replace('$locale', locale)
}

export function projectLogo(project: ProjectEntry): string {
  return `content/img/${project.logo}-logo.webp`
}

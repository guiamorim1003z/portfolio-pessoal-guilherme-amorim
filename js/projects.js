import { projects } from './projectsData.js'

// Render a card for each project into #projects
const container = document.querySelector('#projects')

const projectsGrid = document.createElement('div')
projectsGrid.className = 'mt-12 grid gap-6 md:grid-cols-2'

projects.forEach(({ title, description, url }) => {
  const card = document.createElement('article')
  card.className = 'group flex min-h-64 flex-col justify-between rounded-lg border border-l-4 border-border border-l-primary bg-surface p-7 shadow-lg shadow-slate-200/70 transition duration-300 hover:-translate-y-1 hover:border-l-accent hover:shadow-xl dark:shadow-slate-950/30 sm:p-8'

  const content = document.createElement('div')

  const heading = document.createElement('h2')
  heading.className = 'break-words text-2xl font-bold text-foreground'
  heading.textContent = title

  const text = document.createElement('p')
  text.className = 'mt-4 leading-7 text-muted'
  text.textContent = description

  const link = document.createElement('a')
  link.className = 'mt-8 inline-flex w-fit rounded-md bg-primary px-5 py-3 font-semibold text-white transition group-hover:bg-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background'
  link.href = url
  link.target = '_blank'
  link.rel = 'noreferrer'
  link.textContent = 'Ver projeto'

  content.append(heading, text)
  card.append(content, link)
  projectsGrid.appendChild(card)
})

container.appendChild(projectsGrid)

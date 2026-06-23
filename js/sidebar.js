const menuLateral = document.querySelector('#menuLateral')
const abreMenu = document.querySelector('#abreMenu')
const fechaMenu = document.querySelector('#fechaMenu')
const fundoMenu = document.querySelector('#fundoMenu')
const linksMenu = menuLateral.querySelectorAll('a')

function deixarMenuAberto(menuAberto) {
  menuLateral.classList.toggle('-translate-x-full', !menuAberto)
  fundoMenu.classList.toggle('hidden', !menuAberto)
  abreMenu.setAttribute('aria-expanded', String(menuAberto))
  document.body.classList.toggle('overflow-hidden', menuAberto)

  if (menuAberto) {
    fechaMenu.focus()
  }
}

abreMenu.addEventListener('click', () => {
  const menuAberto = abreMenu.getAttribute('aria-expanded') === 'true'
  deixarMenuAberto(!menuAberto)
})

fechaMenu.addEventListener('click', () => deixarMenuAberto(false))
fundoMenu.addEventListener('click', () => deixarMenuAberto(false))

linksMenu.forEach((link) => {
  link.addEventListener('click', () => deixarMenuAberto(false))
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    deixarMenuAberto(false)
  }
})

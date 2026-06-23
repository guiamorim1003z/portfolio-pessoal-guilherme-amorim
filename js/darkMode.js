// Alterna a classe 'dark' no <html>
const mudaTema = document.querySelector('#mudaTema')

function atualizarBotaoTema() {
  const temaEscuro = document.documentElement.classList.contains('dark')
  mudaTema.setAttribute('aria-pressed', String(temaEscuro))
}

mudaTema.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark')
  atualizarBotaoTema()
})

atualizarBotaoTema()

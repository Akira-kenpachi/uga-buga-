import { useState } from 'react'
import Button from '../Button/Button.jsx'
function Perfil({ nome, cidade, resumo, bio }) {
  const [aberto, setAberto] = useState(false)

  return (
    <article className="sobre__texto">
      <p>Oi, eu sou {nome}, de {cidade}.</p>
      {resumo.split('\n\n').map((paragrafo) => (
        <p key={paragrafo}>{paragrafo}</p>
      ))}
      {aberto && bio && <p>{bio}</p>}
      <Button variante="contorno" onClick={() => setAberto(!aberto)}>
        {aberto ? 'ler menos' : 'ler mais'}
      </Button>
    </article>
  )
}

export default Perfil
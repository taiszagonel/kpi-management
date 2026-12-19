import { ESTILOS_TEXTO, PESOS_FONTE } from '../dados/marca'
import { Secao } from './secao'

export function SecaoTipografia() {
  return (
    <Secao id="tipografia" titulo="Tipografia">
      <p className="text-corpo text-muted-foreground mb-4">
        A marca usa Century Gothic, mas a aplicação segue a referência visual da barra lateral e usa a Plus Jakarta Sans, de licença aberta.
      </p>
      <ul data-fonte="pesos" className="text-titulo-secao mb-4 flex flex-wrap gap-x-4">
        {PESOS_FONTE.map(({ nome, classe }) => (
          <li key={nome} className={classe}>{nome}</li>
        ))}
        <li className="italic" data-estilo="italico">Italic</li>
      </ul>
      <p className="text-titulo-cartao mb-4 break-words">
        ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 !@%&amp;$?*
      </p>
      {ESTILOS_TEXTO.map((classe) => (
        <p key={classe} className={classe}>{classe}</p>
      ))}
    </Secao>
  )
}

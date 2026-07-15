import { useState } from 'react'
import { formatarMoeda } from '../../utils/pixGenerator'

interface PixResultProps {
  pixCode: string
  nomeCliente: string
  descricao: string
  quantidade: number
  valorTotal: number
  onReset: () => void
}

function PixResult({ pixCode, nomeCliente, descricao, quantidade, valorTotal, onReset }: PixResultProps) {
  const [copiedMsg, setCopiedMsg] = useState(false)
  const [copiedPix, setCopiedPix] = useState(false)

  const primeiroNome = nomeCliente.trim().split(' ')[0]

  const textMensagem =
    `Olá, *${primeiroNome}*! 😊\n\n` +
    `Tudo certo com o seu pedido nas *Delicias do Guguinha*! 🍽️\n\n` +
    `📦 *Item:* ${descricao}\n` +
    `🔢 *Quantidade:* ${quantidade}x\n` +
    `💰 *Total:* ${formatarMoeda(valorTotal)}\n\n` +
    `Utilize a chave PIX copia e cola logo abaixo para efetuar o pagamento do seu pedido.\n\n` +
    `Qualquer dúvida é só chamar. Obrigado pela preferência! 🙏`

  function copiarMensagem() {
    navigator.clipboard.writeText(textMensagem).then(() => {
      setCopiedMsg(true)
      setTimeout(() => setCopiedMsg(false), 2500)
    })
  }

  function copiarChave() {
    navigator.clipboard.writeText(pixCode).then(() => {
      setCopiedPix(true)
      setTimeout(() => setCopiedPix(false), 2500)
    })
  }


  return (
    <div className="pix-result">
      <div className="pix-result-summary">
        <span className="pix-result-label">Total do pedido — {nomeCliente}</span>
        <span className="pix-result-amount">{formatarMoeda(valorTotal)}</span>
        <span className="pix-result-desc">{quantidade}x {descricao}</span>
      </div>

      <div className="pix-code-block">
        <span className="pix-result-label">1. Mensagem</span>
        <code className="pix-code pix-code-message">{textMensagem}</code>
        <button type="button" className="pix-btn pix-btn-copy" onClick={copiarMensagem}>
          {copiedMsg ? '✅ Copiado!' : '📋 Copiar mensagem'}
        </button>
      </div>

      <div className="pix-code-block">
        <span className="pix-result-label">2. Chave PIX — Copia e Cola</span>
        <code className="pix-code">{pixCode}</code>
        <button type="button" className="pix-btn pix-btn-copy" onClick={copiarChave}>
          {copiedPix ? '✅ Copiado!' : '📋 Copiar chave PIX'}
        </button>
      </div>

  

      <button type="button" className="pix-btn-reset" onClick={onReset}>
        ← Novo pedido
      </button>
    </div>
  )
}


export { PixResult }

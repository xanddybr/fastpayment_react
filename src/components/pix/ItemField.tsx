import CustomSelect from './CustomSelect'
import type { Item } from './CustomSelect'
interface ItemFieldProps {
  descricao: string
  quantidade: string
  valorUnitario: string
  onChange: (field: 'descricao' | 'quantidade' | 'valorUnitario', value: string) => void
}


const listaDeItens: Item[] = [
    { id: 1, nome: "Pudim do Guguinha", preco: 7.00 }
  ];

  


function ItemField({ descricao, quantidade, valorUnitario, onChange }: ItemFieldProps) {
  return (
    <fieldset className="pix-fieldset">

        <div className="pix-field">
        <label className="pix-label" htmlFor="descricao">Descrição do item</label>

        <CustomSelect 
            itens={listaDeItens}
            value={descricao}
            onSelect={(id) => {
              // 1. Encontra o item completo que foi selecionado
              const itemSelecionado = listaDeItens.find(item => item.id.toString() === id.toString());
              
              if (itemSelecionado) {
                // 2. Atualiza a descrição/nome no pai
                onChange('descricao', itemSelecionado.nome); 
                
                // 3. Atualiza o valor unitário automaticamente com o preço do item
                onChange('valorUnitario', itemSelecionado.preco.toString());
              }
            }} 
            placeholder="Escolha um item da lista de produtos..."
          />

      </div>
      
      <div className="pix-row">
        <div className="pix-field">
          <label className="pix-label" htmlFor="quantidade">Quantidade</label>
          <input
            id="quantidade"
            className="pix-input"
            type="number"
            min="1"
            step="1"
            placeholder="1"
            value={quantidade}
            onChange={e => onChange('quantidade', e.target.value)}
          />
        </div>

        <div className="pix-field">
          <label className="pix-label" htmlFor="valorUnitario">Valor unitário (R$)</label>
          <input
            id="valorUnitario"
            className="pix-input"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0,00"
            value={valorUnitario}
            onChange={e => onChange('valorUnitario', e.target.value)}
          />
        </div>
        <div className="pix-field">
          <label className="pix-label" htmlFor="valorTotal">Receber em qual conta</label>
          <select
                id="descricao"
                className="pix-input"
                value=''>
                <option value="conta03">ALEXANDRE - MERCADO PAGO</option>
                <option value="conta02">NATALIA - MERCADO PAGO</option>
          </select>
            </div>
      </div>

      
    </fieldset>
  )
}

export { ItemField }

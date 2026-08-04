import React, { useState, useRef, useEffect } from 'react';

// 1. Definição do contrato de dados do Item
export interface Item {
  id: string | number;
  nome: string;
  preco: number | string;
}

// 2. Tipagem das Props que o componente aceita
interface CustomSelectProps {
  value: string | number;
  itens: Item[];
  onSelect?: (id: string | number) => void;
  placeholder?: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  value,
  itens, 
  onSelect, 
  placeholder = "Selecione um item..." 
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  
  // Referência para fechar o dropdown se o usuário clicar fora dele
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSelect = (curso: Item): void => {
    setSelectedItem(curso);
    setIsOpen(false);
    if (onSelect) {
      onSelect(curso.id);
    }
  };

  // Dentro do seu CustomSelect.tsx, adicione este efeito:
    useEffect(() => {
      if (value !== undefined) {
        // Encontra o item correspondente ao "value" recebido por props
        const itemCorrespondente = itens.find(
          (item) => item.id.toString() === value.toString() || item.nome === value
        );
        setSelectedItem(itemCorrespondente || null);
      } else {
        setSelectedItem(null);
      }
    }, [value, itens]);


  // Efeito para detectar cliques fora do componente e fechar o menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatarPreco = (preco: number | string): string => {
    const valor = preco !== undefined ? parseFloat(preco.toString()) : 0;
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  // Estilos inline estáticos e tipados com CSSProperties
  const styles: Record<string, React.CSSProperties> = {
    container: { 
      position: 'relative', 
      width: '100%', 
      maxWidth: '380px', 
      fontFamily: 'system-ui, -apple-system, sans-serif' 
    },
    button: {
      width: '100%', 
      padding: '12px 16px', 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center',
      border: '1px solid #ccc', 
      borderRadius: '6px', 
      background: '#000', 
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'border-color 0.2s'
    },
    dropdown: {
      position: 'absolute', 
      top: '100%', 
      left: 0, 
      width: '100%',
      border: '1px solid #ccc', 
      borderRadius: '6px', 
      background: '#fff',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
      zIndex: 10, 
      marginTop: '6px', 
      padding: 0, 
      listStyle: 'none',
      maxHeight: '220px',
      overflowY: 'auto'
    },
    item: {
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '12px 16px',
      cursor: 'pointer', 
      fontSize: '14px',
      borderBottom: '1px solid #f3f4f6',
      transition: 'background-color 0.15s'
    }
  };

  return (
    <div style={styles.container} ref={containerRef}>
      <button 
        style={styles.button} 
        onClick={() => setIsOpen(!isOpen)} 
        type="button"
      >
        {selectedItem ? (
          <>
            <span>{selectedItem.nome}</span>
            <strong style={{ marginLeft: '12px' }}>
              {formatarPreco(selectedItem.preco)}
            </strong>
          </>
        ) : (
          <span style={{ color: '#6b7280' }}>{placeholder}</span>
        )}
      </button>

      {isOpen && (
        <ul style={styles.dropdown}>
          {itens.map((curso) => (
            <li 
              key={curso.id} 
              style={styles.item}
              onClick={() => handleSelect(curso)}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#fff';
              }}
            >
              <span style={{ color: '#000', fontWeight: 500 }}>
                {curso.nome}
              </span>
              <span style={{ color: '#000', fontWeight: 'bold', marginLeft: '12px' }}>
                {formatarPreco(curso.preco)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomSelect;
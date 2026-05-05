import React, { useState } from 'react';

function gerarCarimbo(texto) {
  try {
    const textoLimpo = texto.replace(/<!--.*?-->/g, '');
    const partes = textoLimpo
      .split('\t')
      .map((p) => p.trim())
      .filter((p) => p);

    if (partes.length < 5) {
      return 'Formato inválido. Cole uma linha de alarme válida.';
    }

    const dataHora = partes[1];
    const equipamento = partes[2];
    const alarme = partes[3];
    const ip = partes[4];

    return `.-:CARIMBO DE ABERTURA - NOC:-.\n\nFalha: ${alarme}\n\nEquipamento: ${equipamento}\n\nAlarme: ${alarme}\n\nData/Hora: ${dataHora}\n\nIP: ${ip}\n\nInterface: N/A`;
  } catch {
    return 'Erro ao processar o alarme.';
  }
}

export default function App() {
  const [entrada, setEntrada] = useState('');
  const [saida, setSaida] = useState('');

  const processar = () => setSaida(gerarCarimbo(entrada));

  const limpar = () => {
    setEntrada('');
    setSaida('');
  };

  const copiar = async () => {
    if (saida) {
      await navigator.clipboard.writeText(saida);
      alert('Carimbo copiado!');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', padding: 24, fontFamily: 'Arial' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', background: 'white', padding: 24, borderRadius: 16, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
          <span style={{ fontSize: 24 }}>📄</span>
          <h1 style={{ color: '#000000' }}>Gerador de Carimbo NOC</h1>
        </div>

        <textarea
          value={entrada}
          onChange={(e) => setEntrada(e.target.value)}
          placeholder='Cole aqui o alarme bruto'
          style={{ width: '100%', height: 150, padding: 12, borderRadius: 8, border: '1px solid #ccc', marginBottom: 16 }}
        />

        <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
          <button onClick={processar}>Processar</button>
          <button onClick={copiar}>📋 Copiar</button>
          <button onClick={limpar}>🗑️ Limpar</button>
        </div>

        <textarea
          value={saida}
          readOnly
          placeholder='Resultado aparecerá aqui'
          style={{ width: '100%', height: 300, padding: 12, borderRadius: 8, border: '1px solid #ccc', background: '#000000', color: '#00ff00' }}
        />
      </div>
    </div>
  );
}

# 🇪🇺 UE-Mercosul 🇧🇷 - Guia de Oportunidades para Empresários

Sistema interativo para identificar oportunidades de negócios criadas pelo Acordo Comercial entre a União Europeia e o Mercosul.

## 📋 Sobre o Projeto

Este artefato ajuda empresários brasileiros a identificar oportunidades de compra e venda proporcionadas pelo acordo UE-Mercosul, com base em informações oficiais dos documentos do acordo. O sistema fornece:

- **Indicador de Nível de Oportunidade** (Alto/Médio/Baixo)
- **Lista de Oportunidades Específicas** por produto/setor
- **Requisitos Regulatórios e Regras de Origem** necessários
- **Próximos Passos** estruturados por fases
- **Indicador de Complexidade** (Fácil/Moderado/Complexo)

## 🚀 Como Usar

### Opção 1: Abrir Diretamente no Navegador

1. Abra o arquivo `index.html` no seu navegador (clique duplo ou arraste para o navegador)
2. A aplicação abrirá automaticamente
3. Preencha o formulário com informações sobre seu produto/serviço
4. Clique em "Analisar Oportunidades"
5. Revise os resultados personalizados

### Opção 2: Usar Servidor Local (Recomendado)

Se você tem Python instalado:

```bash
# No Terminal, vá para a pasta do projeto
cd "/Users/pvolkermini/Library/Mobile Documents/com~apple~CloudDocs/APP DEV/ACORDO-UE"

# Inicie um servidor simples
python3 -m http.server 8000

# Abra o navegador em:
# http://localhost:8000
```

## 📁 Estrutura do Projeto

```
ACORDO-UE/
├── index.html          # Interface principal
├── styles.css          # Estilos visuais
├── app.js              # Lógica da aplicação
├── data.js             # Banco de dados de oportunidades
├── README.md           # Este arquivo
└── [PDFs oficiais]     # Documentos do acordo (referência)
```

## 🎯 Funcionalidades

### 1. **Análise Personalizada**
O sistema considera:
- Produto ou serviço
- Setor de atuação
- Tipo de operação (exportar/importar/ambos)
- Experiência prévia em comércio exterior
- Porte da empresa

### 2. **Indicadores Visuais**

#### Nível de Oportunidade
- 🟢 **ALTO**: Tarifas eliminadas imediatamente, quotas generosas
- 🟡 **MÉDIO**: Redução gradual de tarifas, quotas limitadas
- 🔴 **BAIXO**: Prazos longos, setores protegidos

#### Complexidade de Requisitos
- 🟢 **Fácil**: Requisitos simples, certificações básicas
- 🟡 **Moderado**: Exige preparação e alguns investimentos
- 🔴 **Complexo**: Requer investimento significativo

### 3. **Oportunidades Mapeadas**

#### Exportação (Brasil → UE)
- **Agricultura**: Carne bovina (99.000t quota), açúcar (250.000t), etanol, frutas, café
- **Químicos/Farmacêuticos**: Eliminação imediata de tarifas
- **Alimentos**: Sucos, frutas frescas, cacau, preparações
- **Indústria**: Máquinas e equipamentos (redução em 10 anos)

#### Importação (UE → Brasil)
- **Indústria**: Eliminação IMEDIATA de tarifas para máquinas e equipamentos
- **Químicos**: Tarifa zero imediata
- **Alimentos**: Vinhos, queijos, espirituosos, azeites
- **Automotivo**: Veículos (redução de 35% para 0% em 10 anos)

### 4. **Requisitos Detalhados**

O sistema informa sobre:
- ✅ Regras de Origem (VCR, CTC, Wholly Obtained)
- ✅ Certificações obrigatórias (ANVISA, MAPA, INMETRO)
- ✅ Requisitos sanitários e fitossanitários
- ✅ Normas técnicas europeias
- ✅ Rotulagem e embalagem
- ✅ Quotas e cronogramas de redução

### 5. **Roadmap de Implementação**

Próximos passos organizados em 4 fases:
1. 📋 **Preparação**: Verificações iniciais
2. 📜 **Regulação**: Licenças e certificações
3. 🚢 **Operação**: Logística e documentação
4. 💰 **Financeiro**: Viabilidade e funding

## 📊 Dados Incluídos

O banco de dados (`data.js`) contém informações extraídas dos documentos oficiais:

- **202401.AnnexTariffElimination.pdf**: Eliminação de tarifas
- **Agriculture.pdf**: Capítulo de agricultura
- **Trade in goods.pdf**: Comércio de bens
- E outros anexos do acordo

**Oportunidades mapeadas:**
- 8 setores principais
- 60+ oportunidades específicas
- 20+ requisitos regulatórios
- 16 próximos passos estruturados

## ⚠️ Limitações e Avisos

1. **Informação Orientativa**: Este sistema fornece informações baseadas em documentos públicos do acordo, mas não substitui consultoria profissional especializada.

2. **Cronograma de Implementação**: O acordo ainda não está em vigor. Os prazos de redução tarifária começam a contar apenas após a entrada em vigor do acordo.

3. **Negociações em Andamento**: Alguns aspectos podem sofrer ajustes antes da implementação final.

4. **Requisitos Dinâmicos**: Regulamentos podem mudar. Sempre verifique informações atualizadas antes de tomar decisões de negócios.

## 🔧 Personalização

### Adicionar Novos Produtos/Setores

Edite o arquivo `data.js`:

```javascript
// Adicionar no objeto 'sectors'
novo_setor: {
    name: "Nome do Setor",
    export: {
        level: "ALTO",
        description: "Descrição das oportunidades",
        opportunities: [
            {
                title: "Produto X",
                description: "Benefício principal",
                detail: "Detalhes específicos",
                tariff: "Tarifa aplicável",
                timeframe: "Prazo",
                readiness: "moderado"
            }
        ]
    },
    import: { ... }
}
```

### Adicionar Palavras-chave

Edite o objeto `keywordMapping` em `data.js`:

```javascript
const keywordMapping = {
    produto_chave: "setor_correspondente"
};
```

## 📚 Recursos Adicionais

- **Documentos oficiais**: Disponíveis na pasta do projeto
- **Apex-Brasil**: www.apexbrasil.com.br
- **MDIC**: www.gov.br/mdic
- **SEBRAE**: www.sebrae.com.br
- **Comissão Europeia**: ec.europa.eu

## 🤝 Contribuindo

Este é um projeto de apoio ao empresariado brasileiro. Sugestões de melhoria:

1. Novos setores ou produtos
2. Melhoria na precisão das informações
3. Tradução para outros idiomas
4. Interface mais intuitiva

## 📝 Notas Técnicas

- **Tecnologia**: HTML5, CSS3, JavaScript puro (sem frameworks)
- **Compatibilidade**: Funciona em todos os navegadores modernos
- **Responsivo**: Adaptado para desktop, tablet e mobile
- **Impressão**: CSS otimizado para impressão de relatórios

## 📞 Suporte

Para dúvidas sobre:
- **Uso do sistema**: Consulte este README
- **Oportunidades específicas**: Consulte despachante ou advogado especializado em comércio exterior
- **Decisões de negócios**: Sempre busque consultoria profissional

---

**Versão**: 1.0
**Última atualização**: Janeiro 2026
**Baseado em**: Documentos oficiais do Acordo UE-Mercosul 2024

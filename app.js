// Lógica da Aplicação de Oportunidades UE-Mercosul

// Variáveis globais para armazenar dados do formulário
let formData = {
    product: '',
    sector: '',
    operation: '',
    currentExport: '',
    companySize: ''
};

// Funções de navegação
function showForm() {
    document.getElementById('intro').classList.add('hidden');
    document.getElementById('form-section').classList.remove('hidden');
    document.getElementById('results-section').classList.add('hidden');
    window.scrollTo(0, 0);
}

function showIntro() {
    document.getElementById('intro').classList.remove('hidden');
    document.getElementById('form-section').classList.add('hidden');
    document.getElementById('results-section').classList.add('hidden');
    window.scrollTo(0, 0);
}

function showResults() {
    document.getElementById('intro').classList.add('hidden');
    document.getElementById('form-section').classList.add('hidden');
    document.getElementById('results-section').classList.remove('hidden');
    window.scrollTo(0, 0);
}

// Função principal de análise
function analyzeOpportunity(event) {
    event.preventDefault();

    // Capturar dados do formulário
    formData.product = document.getElementById('product').value.toLowerCase().trim();
    formData.sector = document.getElementById('sector').value;
    formData.operation = document.getElementById('operation').value;
    formData.currentExport = document.getElementById('current-export').value;
    formData.companySize = document.getElementById('company-size').value;

    // Validar campos obrigatórios
    if (!formData.product || !formData.sector || !formData.operation) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }

    // Realizar análise
    const results = performAnalysis();

    // Exibir resultados
    displayResults(results);
}

// Função de análise
function performAnalysis() {
    // Identificar setor a partir do produto se não foi selecionado corretamente
    let identifiedSector = identifySectorFromProduct(formData.product);
    let sector = formData.sector === 'outros' ? identifiedSector : formData.sector;

    // Obter dados do setor
    let sectorData = opportunitiesDatabase.sectors[sector] || opportunitiesDatabase.sectors['outros'];

    // Determinar tipo de operação
    let operationType = formData.operation === 'both' ? 'both' :
                       formData.operation === 'export' ? 'export' : 'import';

    // Coletar oportunidades
    let opportunities = [];
    let level = 'MEDIO';
    let description = '';

    if (operationType === 'both') {
        // Para ambos, combinar export e import
        if (sectorData.export) {
            opportunities = opportunities.concat(sectorData.export.opportunities || []);
        }
        if (sectorData.import) {
            opportunities = opportunities.concat(sectorData.import.opportunities || []);
        }
        level = 'MEDIO';
        description = 'Oportunidades identificadas tanto para exportação quanto importação';
    } else if (operationType === 'export' && sectorData.export) {
        opportunities = sectorData.export.opportunities || [];
        level = sectorData.export.level || 'MEDIO';
        description = sectorData.export.description || '';
    } else if (operationType === 'import' && sectorData.import) {
        opportunities = sectorData.import.opportunities || [];
        level = sectorData.import.level || 'MEDIO';
        description = sectorData.import.description || '';
    }

    // Filtrar oportunidades relevantes baseadas em palavras-chave do produto
    opportunities = filterRelevantOpportunities(opportunities, formData.product);

    // Se não encontrou oportunidades específicas, usar genéricas do setor
    if (opportunities.length === 0) {
        if (operationType === 'export' && sectorData.export) {
            opportunities = sectorData.export.opportunities || [];
        } else if (operationType === 'import' && sectorData.import) {
            opportunities = sectorData.import.opportunities || [];
        } else if (operationType === 'both') {
            if (sectorData.export) opportunities = opportunities.concat(sectorData.export.opportunities || []);
            if (sectorData.import) opportunities = opportunities.concat(sectorData.import.opportunities || []);
        }
        level = sector === 'outros' ? 'MEDIO' : level;
        description = sectorData.export?.description || sectorData.import?.description || 'Oportunidades no setor selecionado';
    }

    // Coletar requisitos aplicáveis
    let requirements = getRelevantRequirements(sector);

    // Calcular prontidão necessária
    let readinessLevel = calculateReadinessLevel(requirements, formData.currentExport);

    return {
        sector: sector,
        sectorName: sectorData.name,
        operation: operationType,
        level: level,
        description: description,
        opportunities: opportunities.slice(0, 5), // Limitar a 5 principais
        requirements: requirements,
        readiness: readinessLevel,
        product: formData.product,
        currentExport: formData.currentExport,
        companySize: formData.companySize
    };
}

// Identificar setor a partir do nome do produto
function identifySectorFromProduct(product) {
    const words = product.split(/\s+/);

    for (let word of words) {
        if (keywordMapping[word]) {
            return keywordMapping[word];
        }
    }

    return 'outros';
}

// Filtrar oportunidades relevantes
function filterRelevantOpportunities(opportunities, product) {
    const words = product.split(/\s+/);

    return opportunities.filter(opp => {
        const titleLower = opp.title.toLowerCase();
        const descLower = opp.description.toLowerCase();

        return words.some(word =>
            titleLower.includes(word) ||
            descLower.includes(word) ||
            word.length > 5 && (titleLower.includes(word.substring(0, -2)) || descLower.includes(word.substring(0, -2)))
        );
    });
}

// Obter requisitos relevantes para o setor
function getRelevantRequirements(sector) {
    let relevantRequirements = [];

    // Adicionar regras de origem (aplicável a todos)
    relevantRequirements.push({
        category: 'Regras de Origem',
        items: opportunitiesDatabase.requirements.regras_origem.items
    });

    // Adicionar requisitos regulatórios específicos do setor
    let regulatoryItems = opportunitiesDatabase.requirements.requisitos_regulatorios.items.filter(item => {
        return !item.applies_to || item.applies_to.includes(sector);
    });

    if (regulatoryItems.length > 0) {
        relevantRequirements.push({
            category: 'Requisitos Regulatórios',
            items: regulatoryItems
        });
    }

    // Adicionar barreiras não-tarifárias
    relevantRequirements.push({
        category: 'Barreiras Não-Tarifárias',
        items: opportunitiesDatabase.requirements.barreiras_nao_tarifarias.items
    });

    return relevantRequirements;
}

// Calcular nível de prontidão necessário
function calculateReadinessLevel(requirements, currentExport) {
    let complexityScore = 0;
    let totalItems = 0;

    requirements.forEach(category => {
        category.items.forEach(item => {
            totalItems++;
            if (item.complexity === 'simples') complexityScore += 1;
            else if (item.complexity === 'moderado') complexityScore += 2;
            else if (item.complexity === 'complexo') complexityScore += 3;
        });
    });

    let averageComplexity = complexityScore / totalItems;

    let level;
    let description;

    if (averageComplexity < 1.5) {
        level = 'Fácil';
        description = 'Requisitos relativamente simples de atender';
    } else if (averageComplexity < 2.3) {
        level = 'Moderado';
        description = 'Exige preparação e alguns investimentos';
    } else {
        level = 'Complexo';
        description = 'Requer investimento significativo em preparação';
    }

    // Ajustar baseado em experiência atual
    if (currentExport === 'sim') {
        description += ' (mas sua experiência atual ajuda)';
    } else {
        description += ' (sem experiência prévia em comércio exterior)';
    }

    return {
        level: level,
        description: description,
        score: averageComplexity
    };
}

// Exibir resultados
function displayResults(results) {
    // Exibir nível de oportunidade
    displayOpportunityLevel(results);

    // Exibir oportunidades principais
    displayOpportunities(results);

    // Exibir requisitos
    displayRequirements(results);

    // Exibir próximos passos
    displayNextSteps(results);

    // Mostrar seção de resultados
    showResults();
}

// Exibir nível de oportunidade
function displayOpportunityLevel(results) {
    const container = document.getElementById('opportunity-level');

    const levelClass = results.level.toLowerCase();
    const emoji = levelClass === 'alto' ? '🟢' : levelClass === 'medio' ? '🟡' : '🔴';

    container.innerHTML = `
        <h3>Nível de Oportunidade Identificado</h3>
        <div class="opportunity-level ${levelClass}">${emoji} ${results.level}</div>
        <p class="opportunity-description">${results.description}</p>
        <div style="margin-top: 15px; padding: 15px; background: #f8f9fa; border-radius: 8px;">
            <strong>Setor:</strong> ${results.sectorName}<br>
            <strong>Operação:</strong> ${results.operation === 'export' ? 'Exportação para UE' :
                                            results.operation === 'import' ? 'Importação da UE' :
                                            'Ambas as operações'}<br>
            <strong>Produto:</strong> ${capitalizeFirst(results.product)}
        </div>
    `;
}

// Exibir lista de oportunidades
function displayOpportunities(results) {
    const container = document.getElementById('main-opportunities');

    let html = '<h3 style="margin-bottom: 15px; color: var(--primary-color);">🎯 Oportunidades Específicas</h3>';

    if (results.opportunities.length === 0) {
        html += '<div class="opportunity-item"><p>Nenhuma oportunidade específica encontrada para este produto. Consulte um especialista em comércio exterior para análise detalhada.</p></div>';
    } else {
        results.opportunities.forEach((opp, index) => {
            const readinessClass = opp.readiness === 'simples' ? 'simple' :
                                   opp.readiness === 'moderado' ? 'moderate' : 'complex';
            const readinessLabel = opp.readiness === 'simples' ? 'Fácil' :
                                   opp.readiness === 'moderado' ? 'Moderado' : 'Complexo';

            html += `
                <div class="opportunity-item">
                    <h4>
                        <span>${index + 1}. ${opp.title}</span>
                        <span class="opportunity-tag positive">${readinessLabel}</span>
                    </h4>
                    <p><strong>Benefício:</strong> ${opp.description}</p>
                    <p><strong>Detalhes:</strong> ${opp.detail}</p>
                    <p><strong>Tarifa:</strong> ${opp.tariff}</p>
                    <p><strong>Prazo:</strong> ${opp.timeframe}</p>
                </div>
            `;
        });
    }

    container.innerHTML = html;
}

// Exibir requisitos
function displayRequirements(results) {
    const container = document.getElementById('requirements');

    let html = '<h3>⚠️ Requisitos Regulatórios e Regras de Origem</h3>';
    html += '<p style="margin-bottom: 15px; color: #666;">Para aproveitar as oportunidades acima, você precisará atender estes requisitos:</p>';

    // Adicionar indicador de prontidão geral
    const readinessColor = results.readiness.level === 'Fácil' ? '#27ae60' :
                          results.readiness.level === 'Moderado' ? '#f39c12' : '#e74c3c';

    html += `
        <div style="margin-bottom: 20px; padding: 15px; background: #f8f9fa; border-radius: 8px; border-left: 4px solid ${readinessColor};">
            <strong>Nível de Complexidade: </strong>
            <span style="color: ${readinessColor}; font-weight: bold;">${results.readiness.level}</span><br>
            <span style="font-size: 0.9rem; color: #666;">${results.readiness.description}</span>
        </div>
    `;

    // Listar categorias de requisitos
    results.requirements.forEach(category => {
        html += `<h4 style="margin-top: 20px; color: var(--primary-color);">${category.category}</h4>`;

        category.items.forEach(item => {
            const complexityClass = item.complexity === 'simples' ? 'simple' :
                                   item.complexity === 'moderado' ? 'moderate' : 'complex';
            const complexityLabel = item.complexity === 'simples' ? 'Fácil' :
                                   item.complexity === 'moderado' ? 'Moderado' : 'Complexo';

            html += `
                <div class="requirement-item">
                    <h4>
                        ${item.requirement}
                        <span class="requirement-indicator ${complexityClass}">${complexityLabel}</span>
                    </h4>
                    <p>${item.description}</p>
                </div>
            `;
        });
    });

    container.innerHTML = html;
}

// Exibir próximos passos
function displayNextSteps(results) {
    const container = document.getElementById('next-steps-content');

    let html = '';

    // Preparação
    html += '<div style="margin-bottom: 20px;"><h4 style="color: var(--primary-color);">📋 Fase 1: Preparação</h4>';
    opportunitiesDatabase.nextSteps.preparacao.forEach((step, index) => {
        html += `
            <div class="next-step-item">
                <div class="step-number">${index + 1}</div>
                <div class="step-content">
                    <h4>${step.step}</h4>
                    <p>${step.description}</p>
                </div>
            </div>
        `;
    });
    html += '</div>';

    // Regulação
    html += '<div style="margin-bottom: 20px;"><h4 style="color: var(--primary-color);">📜 Fase 2: Regulação</h4>';
    opportunitiesDatabase.nextSteps.regulacao.forEach((step, index) => {
        html += `
            <div class="next-step-item">
                <div class="step-number">${index + 1}</div>
                <div class="step-content">
                    <h4>${step.step}</h4>
                    <p>${step.description}</p>
                </div>
            </div>
        `;
    });
    html += '</div>';

    // Operação
    html += '<div style="margin-bottom: 20px;"><h4 style="color: var(--primary-color);">🚢 Fase 3: Operação</h4>';
    opportunitiesDatabase.nextSteps.operacao.forEach((step, index) => {
        html += `
            <div class="next-step-item">
                <div class="step-number">${index + 1}</div>
                <div class="step-content">
                    <h4>${step.step}</h4>
                    <p>${step.description}</p>
                </div>
            </div>
        `;
    });
    html += '</div>';

    // Financeiro
    html += '<div style="margin-bottom: 20px;"><h4 style="color: var(--primary-color);">💰 Fase 4: Financeiro</h4>';
    opportunitiesDatabase.nextSteps.financeiro.forEach((step, index) => {
        html += `
            <div class="next-step-item">
                <div class="step-number">${index + 1}</div>
                <div class="step-content">
                    <h4>${step.step}</h4>
                    <p>${step.description}</p>
                </div>
            </div>
        `;
    });
    html += '</div>';

    // Adicionar recomendações específicas baseadas no perfil
    if (results.currentExport === 'nao') {
        html += `
            <div style="margin-top: 20px; padding: 15px; background: #fff3cd; border-radius: 8px; border-left: 4px solid #f39c12;">
                <strong>⚠️ Recomendação Importante:</strong>
                <p>Você indicou que não tem experiência em comércio exterior. Recomendamos fortemente:
                <ul style="margin-left: 20px; margin-top: 10px;">
                    <li>Buscar capacitação através do Apex-Brasil, SEBRAE ou MDIC</li>
                    <li>Contratar despachante aduaneiro ou consultor especializado</li>
                    <li>Considerar parceria com empresas que já exportam</li>
                    <li>Começar com mercado mais simples antes de abordar a UE</li>
                </ul>
                </p>
            </div>
        `;
    }

    container.innerHTML = html;
}

// Função utilitária para capitalizar primeira letra
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    console.log('Aplicação UE-Mercosul carregada');
    console.log('Banco de dados com ' + Object.keys(opportunitiesDatabase.sectors).length + ' setores');
});

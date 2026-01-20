// Banco de Dados de Oportunidades UE-Mercosul
// Baseado nos documentos oficiais do acordo comercial

const opportunitiesDatabase = {
    // Oportunidades por Setor
    sectors: {
        agricultura: {
            name: "Agricultura e Pecuária",
            export: {
                level: "ALTO",
                description: "Significativas oportunidades de exportação com quotas preferenciais",
                opportunities: [
                    {
                        title: "Carne Bovina",
                        description: "Quota de 99.000 toneladas com tarifa 7,5% (vs 20% atual)",
                        detail: " quota Hilton (quota de alta qualidade): 5.000t com tarifa 0 quota recortes especiais: 4.500t com tarifa 0 quota de carne bovina fresca/refrigerada: 45.000t com tarifa 7,5% quota de carne bovina congelada: 44.500t com tarifa 7,5% Requisito: produção em sistema de pastagem (com ou sem confinamento) em pastagem cultivada ou nativa.",
                        tariff: "Redução de 20% para 7,5% em quota",
                        timeframe: "Imediato para quotas Hilton e recortes, 10 anos para quota geral",
                        readiness: "moderado"
                    },
                    {
                        title: "Aves e Suínos",
                        description: "Quotas preferenciais para carne de frango e peru",
                        detail: "Carne de frango: quotas com tarifa reduzida Carne suína: acesso preferencial via quota",
                        tariff: "Tarifas reduzidas em quota",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    },
                    {
                        title: "Açúcar",
                        description: "Quota de 250.000 toneladas com tarifa reduzida",
                        detail: " acesso anualmente crescente até 250.000 toneladas tarifa intraquota de 73,2 €/100kg (vs 197,3 €/100kg MFN) redução adicional para 46 €/100kg ao longo de 8 anos",
                        tariff: "Redução de 197,3€ para 73,2€/100kg",
                        timeframe: "8 anos para quota completa",
                        readiness: "moderado"
                    },
                    {
                        title: "Etanol Combustível",
                        description: "Quota anual de 600.000 toneladas com tarifa zero",
                        detail: "Acesso anualmente crescente até 600 mil toneladas Tarifa zero dentro da quota",
                        tariff: "Tarifa 0% em quota",
                        timeframe: "5 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Frutas e Suco de Laranja",
                        description: "Eliminação completa de tarifas",
                        detail: "Eliminação completa de tarifas para frutas e suco de laranja",
                        tariff: "Tarifa 0% imediata ou progressiva",
                        timeframe: "5-10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Café",
                        description: "Eliminação imediata de tarifas",
                        detail: "Acesso preferencial para café brasileiro",
                        tariff: "Tarifa 0% imediata",
                        timeframe: "Imediato",
                        readiness: "simples"
                    },
                    {
                        title: "Mel e Produtos Apícolas",
                        description: "Quota de 10.000 toneladas com tarifa reduzida",
                        detail: "Acesso anualmente crescente até 10 mil toneladas Tarifa intraquota de 4,7% (vs 17,3% MFN)",
                        tariff: "Redução de 17,3% para 4,7%",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    },
                    {
                        title: "Milho",
                        description: "Quota de 500.000 toneladas com tarifa zero",
                        detail: " acesso anualmente crescente até 500 mil toneladas tarifa zero dentro da quota",
                        tariff: "Tarifa 0% em quota",
                        timeframe: "10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Arroz",
                        description: "Quota de 60.000 toneladas",
                        detail: "Acesso preferencial para arroz beneficiado",
                        tariff: "Tarifa reduzida em quota",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    },
                    {
                        title: "Peixes e Frutos do Mar",
                        description: "Eliminação completa de tarifas",
                        detail: "Tarifa zero para pescados brasileiros",
                        tariff: "Tarifa 0% progressiva",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    },
                    {
                        title: "Óleos Vegetais",
                        description: "Redução parcial de tarifas para soja e outros óleos",
                        detail: "Redução tarifária significativa para óleo de soja bruto",
                        tariff: "Redução tarifária",
                        timeframe: "10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Fumo",
                        description: "Quota de 33.650 toneladas",
                        detail: "Acesso preferencial via quota",
                        tariff: "Tarifa reduzida em quota",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    }
                ]
            },
            import: {
                level: "MEDIO",
                description: "Oportunidades em produtos específicos da UE",
                opportunities: [
                    {
                        title: "Vinhos e Espirituosos",
                        description: "Redução de tarifas para vinhos europeus",
                        detail: "Tarifa reduzida de 20% para 0% em 10 anos",
                        tariff: "Redução de 20% para 0%",
                        timeframe: "10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Queijos e Laticínios",
                        description: "Quotas preferenciais para queijos europeus",
                        detail: "Acesso para queijos finos europeus",
                        tariff: "Tarifa reduzida em quota",
                        timeframe: "10-15 anos",
                        readiness: "moderado"
                    },
                    {
                        title: "Produtos de Padaria e Confeitaria",
                        description: "Redução de tarifas para especialidades europeias",
                        detail: "Acesso para produtos de valor agregado",
                        tariff: "Redução tarifária",
                        timeframe: "10 anos",
                        readiness: "simples"
                    }
                ]
            }
        },

        industria: {
            name: "Indústria e Manufatura",
            export: {
                level: "MEDIO",
                description: "Oportunidades em setores selecionados",
                opportunities: [
                    {
                        title: "Produtos Farmacêuticos",
                        description: "Eliminação IMEDIATA de tarifas",
                        detail: "O Brasil eliminará imediatamente (na entrada em vigor do Acordo) as tarifas de importação de 14% aplicáveis aos produtos farmacêuticos que se destinam a ser utilizados no setor da saúde pública, incluindo os medicamentos genéricos.",
                        tariff: "Tarifa 0% imediata",
                        timeframe: "Imediato",
                        readiness: "complexo"
                    },
                    {
                        title: "Máquinas e Equipamentos",
                        description: "Redução gradual de tarifas",
                        detail: "Eliminação de tarifas em 10 anos para máquinas industriais",
                        tariff: "Eliminação em 10 anos",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    },
                    {
                        title: "Equipamentos Médicos",
                        description: "Eliminação imediata de tarifas",
                        detail: "Tarifa zero imediata para equipamentos médicos",
                        tariff: "Tarifa 0% imediata",
                        timeframe: "Imediato",
                        readiness: "complexo"
                    },
                    {
                        title: "Produtos Siderúrgicos",
                        description: "Redução de tarifas em 10 anos",
                        detail: "Acesso preferencial para produtos de aço",
                        tariff: "Eliminação em 10 anos",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    }
                ]
            },
            import: {
                level: "ALTO",
                description: "Excelentes oportunidades para importar tecnologia",
                opportunities: [
                    {
                        title: "Máquinas e Equipamentos Industriais",
                        description: "Tarifa zero imediata para tecnologia europeia",
                        detail: "A UE eliminará imediatamente (na entrada em vigor do Acordo) as tarifas de importação atualmente aplicáveis a todos os produtos industriais, incluindo químicos e produtos relacionados. A única exceção serão as linhagens de reprodução de bovinos (categoria 0102).",
                        tariff: "Tarifa 0% imediata",
                        timeframe: "Imediato",
                        readiness: "moderado"
                    },
                    {
                        title: "Equipamentos de Alta Tecnologia",
                        description: "Eliminação imediata de tarifas",
                        detail: "Tecnologia europeia sem tarifas",
                        tariff: "Tarifa 0% imediata",
                        timeframe: "Imediato",
                        readiness: "moderado"
                    },
                    {
                        title: "Produtos Químicos",
                        description: "Tarifa zero para insumos químicos",
                        detail: "Acesso a insumos para indústria brasileira",
                        tariff: "Tarifa 0% imediata",
                        timeframe: "Imediato",
                        readiness: "complexo"
                    }
                ]
            }
        },

        automotivo: {
            name: "Automotivo e Peças",
            export: {
                level: "BAIXO",
                description: "Setor com proteção temporária",
                opportunities: [
                    {
                        title: "Peças e Acessórios",
                        description: "Redução gradual de tarifas em 10-15 anos",
                        detail: "Liberalização progressiva do setor de autopeças",
                        tariff: "Redução em 10-15 anos",
                        timeframe: "10-15 anos",
                        readiness: "moderado"
                    }
                ]
            },
            import: {
                level: "MEDIO",
                description: "Oportunidades com prazos longos",
                opportunities: [
                    {
                        title: "Veículos de Passageiros",
                        description: "Tarifa reduzida em 10 anos",
                        detail: "Redução gradual de 35% para 0% em 10 anos",
                        tariff: "Redução de 35% para 0%",
                        timeframe: "10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Veículos Comerciais",
                        description: "Redução em 10 anos",
                        detail: "Acesso a veículos europeus",
                        tariff: "Eliminação em 10 anos",
                        timeframe: "10 anos",
                        readiness: "simples"
                    }
                ]
            }
        },

        textil: {
            name: "Têxtil e Vestuário",
            export: {
                level: "MEDIO",
                description: "Oportunidades com regras de origem específicas",
                opportunities: [
                    {
                        title: "Têxteis para Casa",
                        description: "Redução de tarifas em 10 anos",
                        detail: "Acesso preferencial para têxteis brasileiros",
                        tariff: "Eliminação em 10 anos",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    },
                    {
                        title: "Vestuário",
                        description: "Redução gradual de tarifas",
                        detail: "Regras de origem específicas aplicáveis",
                        tariff: "Redução em 10 anos",
                        timeframe: "10 anos",
                        readiness: "complexo"
                    }
                ]
            },
            import: {
                level: "MEDIO",
                description: "Acesso a produtos de luxo europeus",
                opportunities: [
                    {
                        title: "Roupas de Luxo",
                        description: "Redução de tarifas para marcas europeias",
                        detail: "Acesso a marcas de luxo",
                        tariff: "Redução em 10 anos",
                        timeframe: "10 anos",
                        readiness: "simples"
                    }
                ]
            }
        },

        quimicos: {
            name: "Produtos Químicos e Farmacêuticos",
            export: {
                level: "ALTO",
                description: "Eliminação imediata para produtos farmacêuticos",
                opportunities: [
                    {
                        title: "Produtos Farmacêuticos",
                        description: "ELIMINAÇÃO IMEDIATA DE TARIFAS PELA UE",
                        detail: "A UE eliminará as tarifas de importação atualmente aplicáveis a todos os produtos industriais, incluindo os produtos farmacêuticos. Para os produtos farmacêuticos que se destinam a ser utilizados no setor da saúde pública, incluindo os medicamentos genéricos, o Brasil eliminará imediatamente (na entrada em vigor do Acordo) as tarifas de importação de 14%.",
                        tariff: "Tarifa 0% imediata (ambos lados)",
                        timeframe: "Imediato",
                        readiness: "complexo"
                    },
                    {
                        title: "Produtos Químicos",
                        description: "Eliminação imediata pela UE",
                        detail: "Tarifa zero para exportação de químicos",
                        tariff: "Tarifa 0% imediata",
                        timeframe: "Imediato",
                        readiness: "complexo"
                    }
                ]
            },
            import: {
                level: "ALTO",
                description: "Acesso imediato a insumos europeus",
                opportunities: [
                    {
                        title: "Insumos Farmacêuticos",
                        description: "Tarifa zero imediata pela UE",
                        detail: "Acesso a ingredientes ativos farmacêuticos",
                        tariff: "Tarifa 0% imediata",
                        timeframe: "Imediato",
                        readiness: "complexo"
                    },
                    {
                        title: "Produtos Químicos Especializados",
                        description: "Eliminação imediata de tarifas",
                        detail: "Insumos para indústria química brasileira",
                        tariff: "Tarifa 0% imediata",
                        timeframe: "Imediato",
                        readiness: "complexo"
                    }
                ]
            }
        },

        alimentos: {
            name: "Alimentos e Bebidas",
            export: {
                level: "ALTO",
                description: "Excelentes oportunidades para produtos brasileiros",
                opportunities: [
                    {
                        title: "Sucos de Frutas",
                        description: "Eliminação de tarifas",
                        detail: "Tarifa zero para sucos (exceto laranja que já tem quota própria)",
                        tariff: "Tarifa 0% progressiva",
                        timeframe: "5-10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Frutas Frescas",
                        description: "Eliminação completa de tarifas",
                        detail: "Mangas, melões, melancias, limões, etc.",
                        tariff: "Tarifa 0% progressiva",
                        timeframe: "5-10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Castanha de Caju",
                        description: "Redução de 7% para 0%",
                        detail: "Eliminação de tarifas em 5 anos",
                        tariff: "Redução de 7% para 0%",
                        timeframe: "5 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Cacau e Chocolate",
                        description: "Redução de tarifas para produtos do cacau",
                        detail: "Acesso preferencial para cacau brasileiro",
                        tariff: "Eliminação em 10 anos",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    },
                    {
                        title: "Óleo de Soja",
                        description: "Redução de tarifas",
                        detail: "Acesso preferencial",
                        tariff: "Redução tarifária",
                        timeframe: "10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Farinhas e Amidos",
                        description: "Redução de tarifas",
                        detail: "Farinha de trigo, amidos, etc.",
                        tariff: "Redução em 10 anos",
                        timeframe: "10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Preparações Alimentícias",
                        description: "Eliminação de tarifas",
                        detail: "Produtos alimentícios processados",
                        tariff: "Eliminação em 10 anos",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    }
                ]
            },
            import: {
                level: "MEDIO",
                description: "Oportunidades para produtos premium europeus",
                opportunities: [
                    {
                        title: "Vinhos",
                        description: "Redução de 20% para 0% em 10 anos",
                        detail: "Acesso a vinhos franceses, italianos, portugueses, espanhóis",
                        tariff: "Redução de 20% para 0%",
                        timeframe: "10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Queijos Especiais",
                        description: "Quotas preferenciais",
                        detail: "Acesso a queijos finos europeus",
                        tariff: "Tarifa reduzida em quota",
                        timeframe: "10-15 anos",
                        readiness: "moderado"
                    },
                    {
                        title: "Espirituosos",
                        description: "Redução de tarifas",
                        detail: "Whisky, vodka, gim, etc.",
                        tariff: "Redução de 20% para 0%",
                        timeframe: "10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Cervejas Premium",
                        description: "Redução de tarifas",
                        detail: "Acesso a cervejas especiais europeias",
                        tariff: "Redução de 20% para 0%",
                        timeframe: "10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Azeites",
                        description: "Redução de tarifas",
                        detail: "Azeite de oliva e outros óleos",
                        tariff: "Redução de 10-20% para 0%",
                        timeframe: "10 anos",
                        readiness: "simples"
                    },
                    {
                        title: "Conservas e Patês",
                        description: "Redução de tarifas",
                        detail: "Especialidades europeias",
                        tariff: "Eliminação em 10 anos",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    }
                ]
            }
        },

        servicos: {
            name: "Serviços",
            export: {
                level: "MEDIO",
                description: "Oportunidades em serviços profissionais",
                opportunities: [
                    {
                        title: "Serviços Profissionais",
                        description: "Acesso ao mercado europeu",
                        detail: "Profissionais brasileiros podem fornecer serviços na UE",
                        tariff: "Liberalização de serviços",
                        timeframe: "Progressivo",
                        readiness: "complexo"
                    },
                    {
                        title: "Serviços de TI",
                        description: "Oportunidades em tecnologia",
                        detail: "Exportação de serviços de software e TI",
                        tariff: "Acesso ao mercado",
                        timeframe: "Progressivo",
                        readiness: "moderado"
                    },
                    {
                        title: "Turismo",
                        description: "Facilitação de vistos",
                        detail: "Profissionais podem viajar para negócios",
                        tariff: "Facilitação",
                        timeframe: "Progressivo",
                        readiness: "moderado"
                    }
                ]
            },
            import: {
                level: "MEDIO",
                description: "Acesso a serviços especializados europeus",
                opportunities: [
                    {
                        title: "Consultoria e Gestão",
                        description: "Acesso a consultorias europeias",
                        detail: "Serviços especializados podem ser importados",
                        tariff: "Acesso ao mercado",
                        timeframe: "Progressivo",
                        readiness: "moderado"
                    },
                    {
                        title: "Serviços Financeiros",
                        description: "Oportunidades em parcerias",
                        detail: "Bancos e seguradoras europeias no Brasil",
                        tariff: "Acesso ao mercado",
                        timeframe: "Progressivo",
                        readiness: "complexo"
                    }
                ]
            }
        },

        outros: {
            name: "Outros Setores",
            export: {
                level: "MEDIO",
                description: "Consulte oportunidades específicas",
                opportunities: [
                    {
                        title: "Madeira e Móveis",
                        description: "Redução de tarifas",
                        detail: "Eliminação em 10 anos",
                        tariff: "Eliminação em 10 anos",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    },
                    {
                        title: "Minérios e Metais",
                        description: "Redução de tarifas",
                        detail: "Minério de ferro, alumínio, cobre",
                        tariff: "Redução em 10 anos",
                        timeframe: "10 anos",
                        readiness: "moderado"
                    }
                ]
            },
            import: {
                level: "MEDIO",
                description: "Diversas oportunidades de importação",
                opportunities: [
                    {
                        title: "Bens de Capital",
                        description: "Eliminação imediata pela UE",
                        detail: "Máquinas e equipamentos",
                        tariff: "Tarifa 0% imediata",
                        timeframe: "Imediato",
                        readiness: "moderado"
                    }
                ]
            }
        }
    },

    // Requisitos Regulatórios e Regras de Origem
    requirements: {
        regras_origem: {
            title: "Regras de Origem",
            description: "Critérios para qualificação às preferências do acordo",
            items: [
                {
                    requirement: "Wholly Obtained (Totalmente Obtido)",
                    description: "Produtos agrícolas, pecuários, pesqueiros e minerais extraídos no Mercosul são considerados originários",
                    complexity: "simples"
                },
                {
                    requirement: "Regra de Valor de Conteúdo Regional (VCR)",
                    description: "Produtos industriais devem ter valor de conteúdo regional mínimo (geralmente 35-60% do valor ex-fabrica)",
                    complexity: "moderado"
                },
                {
                    requirement: "Mudança de Classificação Tarifária (CTC)",
                    description: "Materiais não-originários devem mudar de posição tarifária (SH4 ou SH6) no processo de produção",
                    complexity: "moderado"
                },
                {
                    requirement: "Processo Produtivo Específico",
                    description: "Alguns produtos exigem processos específicos (ex: confecção a partir de fios, montagem de componentes)",
                    complexity: "complexo"
                },
                {
                    requirement: "Acumulação",
                    description: "Materiais originários da UE ou de outros países do Mercosul contam como originários",
                    complexity: "moderado"
                },
                {
                    requirement: "De Minimis",
                    description: "Pequenas quantidades de materiais não-originários (até 10% do valor) podem ser usadas sem afetar a origem",
                    complexity: "simples"
                },
                {
                    requirement: "Certificação de Origem",
                    description: "Declaração do exportador ou certificado emitido por entidade autorizada",
                    complexity: "moderado"
                }
            ]
        },

        requisitos_regulatorios: {
            title: "Requisitos Regulatórios",
            description: "Normas e certificações obrigatórias",
            items: [
                {
                    requirement: "Registro Sanitário (ANVISA)",
                    description: "Produtos alimentícios, bebidas, cosméticos, medicamentos e produtos de higiene necessitam de registro na ANVISA",
                    complexity: "complexo",
                    applies_to: ["alimentos", "quimicos", "agricultura"]
                },
                {
                    requirement: "Certificação de Exportação (SIF)",
                    description: "Produtos de origem animal necessitam de certificação do Serviço de Inspeção Federal (MAPA)",
                    complexity: "moderado",
                    applies_to: ["agricultura"]
                },
                {
                    requirement: "Rastreabilidade",
                    description: "Rastreabilidade obrigatória para carne bovina e outros produtos de origem animal",
                    complexity: "moderado",
                    applies_to: ["agricultura"]
                },
                {
                    requirement: "Normas Técnicas Europeias",
                    description: "Conformidade com normas CE (ex: маркировка CE para produtos industriais)",
                    complexity: "complexo",
                    applies_to: ["industria", "automotivo", "quimicos"]
                },
                {
                    requirement: "Requisitos Fitossanitários",
                    description: "Certificação fitossanitária para produtos agrícolas (MAPA)",
                    complexity: "moderado",
                    applies_to: ["agricultura", "alimentos"]
                },
                {
                    requirement: "Rotulagem Europeia",
                    description: "Rotulagem em conformidade com normas da UE (ingredientes, alergênicos, origem)",
                    complexity: "moderado",
                    applies_to: ["alimentos", "agricultura"]
                },
                {
                    requirement: "Emissões e Sustentabilidade",
                    description: "Atendimento a requisitos ambientais europeus (especialmente para produtos agrícolas)",
                    complexity: "complexo",
                    applies_to: ["agricultura", "industria"]
                },
                {
                    requirement: "Proteção de Indicações Geográficas",
                    description: "Respeito a IGs europeias (ex: Champagne, Roquefort, Parmigiano)",
                    complexity: "moderado",
                    applies_to: ["alimentos", "agricultura"]
                }
            ]
        },

        barreiras_nao_tarifarias: {
            title: "Barreiras Não-Tarifárias a Considerar",
            description: "Aspectos que podem impactar o acesso ao mercado",
            items: [
                {
                    requirement: "Quotas Anuais",
                    description: "Muitos produtos têm limites anuais (quotas) que devem ser gerenciados",
                    complexity: "moderado"
                },
                {
                    requirement: "Cronograma de Redução",
                    description: "Tarifas são reduzidas progressivamente ao longo de 10-15 anos, não imediatamente",
                    complexity: "simples"
                },
                {
                    requirement: "Licenciamento de Importação",
                    description: "Alguns produtos podem exigir licenciamento prévio no país de destino",
                    complexity: "moderado"
                },
                {
                    requirement: "Regras de Conteúdo Local",
                    description: "Alguns setores têm requisitos específicos de conteúdo regional",
                    complexity: "moderado"
                }
            ]
        }
    },

    // Próximos Passos Genéricos
    nextSteps: {
        preparacao: [
            {
                step: "Verificar se o produto está na lista do acordo",
                description: "Consulte as listas de concessões para confirmar se seu produto se beneficia do acordo"
            },
            {
                step: "Avaliar capacidade de produção",
                description: "Verifique se sua empresa tem capacidade para atender demanda europeia (volumes, qualidade, frequência)"
            },
            {
                step: "Consultar especialista em comércio exterior",
                description: "Advogado, despachante ou consultor pode ajudar com requisitos específicos"
            },
            {
                step: "Verificar certificações necessárias",
                description: "Identifique quais certificações e registros são necessários para seu setor"
            }
        ],
        regulacao: [
            {
                step: "Obter registros obrigatórios",
                description: "ANVISA, MAPA, INMETRO, conforme o caso"
            },
            {
                step: "Implementar sistema de rastreabilidade",
                description: "Para produtos de origem animal e agrícolas"
            },
            {
                step: "Adaptar rotulagem",
                description: "Conforme normas europeias"
            },
            {
                step: "Verificar requisitos ambientais",
                description: "Especialmente para produtos agrícolas e industriais"
            }
        ],
        operacao: [
            {
                step: "Estudar logística de exportação",
                description: "Transporte, armazenamento, embalagem, prazos"
            },
            {
                step: "Identificar compradores/distribuidores",
                description: "Feiras, missões comerciais, câmaras de comércio"
            },
            {
                step: "Preparar documentação",
                description: "Fatura comercial, certificado de origem, certificados sanitários, conhecimento de embarque"
            },
            {
                step: "Definir estratégia de precificação",
                description: "Considerar tarifas, custos logísticos, margens, concorrência"
            }
        ],
        financeiro: [
            {
                step: "Analisar viabilidade financeira",
                description: "Calcule custos totais incluindo tarifas, frete, seguros, impostos"
            },
            {
                step: "Buscar linhas de financiamento",
                description: "BNDES, Apex-Brasil, PROEX, e outras linhas de crédito para exportação"
            },
            {
                step: "Considerar seguro de crédito",
                description: "Seguro contra risco de não-pagamento por compradores estrangeiros"
            },
            {
                step: "Planejar gestão cambial",
                description: "Estratégia para gerenciar riscos de variação cambial"
            }
        ]
    }
};

// Mapeamento de palavras-chave para setores
const keywordMapping = {
    carne: "agricultura",
    boi: "agricultura",
    bovina: "agricultura",
    frango: "agricultura",
    suino: "agricultura",
    porco: "agricultura",
    acucar: "agricultura",
    etanol: "agricultura",
    cafe: "agricultura",
    fruta: "agricultura",
    laranja: "agricultura",
    suco: "agricultura",
    milho: "agricultura",
    arroz: "agricultura",
    peixe: "agricultura",
    soja: "agricultura",
    grao: "agricultura",
    agricola: "agricultura",
    pecuaria: "agricultura",
    vinho: "alimentos",
    queijo: "alimentos",
    laticinio: "alimentos",
    cerveja: "alimentos",
    alimento: "alimentos",
    bebida: "alimentos",
    chocolate: "alimentos",
    doce: "alimentos",
    maquina: "industria",
    equipamento: "industria",
    industrial: "industria",
    siderurgico: "industria",
    aco: "industria",
    metal: "industria",
    carro: "automotivo",
    veiculo: "automotivo",
    autopeca: "automotivo",
    peca: "automotivo",
    texteil: "textil",
    roupa: "textil",
    vestuario: "textil",
    farmaceutico: "quimicos",
    medicina: "quimicos",
    remdio: "quimicos",
    quimico: "quimicos",
    fertilizante: "quimicos",
    software: "servicos",
    ti: "servicos",
    consultoria: "servicos",
    turismo: "servicos",
    servico: "servicos"
};

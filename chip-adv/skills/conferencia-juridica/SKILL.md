---
name: conferencia-juridica
description: Audita autos, organiza o caso, redige peças e confere tudo antes do protocolo, com um registro de diligência do que foi conferido e do que ficou em aberto. Use quando o advogado pedir para analisar processo ou autos, montar a ficha do caso, redigir petição, recurso ou contestação, revisar uma peça antes de protocolar, conferir valores, datas, prazos, CPF/CNPJ, citações de lei ou jurisprudência, ou usar os comandos /caso, /auditar-autos, /redigir-peca ou /auditar-peca.
---

# Conferência jurídica

Skill de trabalho para advogado: lê os autos de verdade, redige com prova na mão e **confere cada afirmação da peça antes do protocolo**. Entrega sempre um **registro de diligência**: o que foi conferido, contra qual fonte, e o que ficou em aberto para decisão do advogado.

## Regras que valem sempre (inegociáveis)

1. **Nunca invente** jurisprudência, número de processo, artigo, súmula, tese, data, valor ou citação. Sem fonte real e verificável, escreva `[CONFERIR]` no lugar e diga que não encontrou.
2. **Toda afirmação de fato leva a origem**: folha/ID do documento nos autos. Sem prova nos autos, marque como "sem prova identificada".
3. **Toda citação de lei ou julgado só é dada como conferida se foi comparada com a fonte primária** (texto oficial da lei, portal do tribunal). Se você não conseguiu acessar a fonte, o status é "não foi possível conferir", nunca "conferido".
4. **Não esconda lacuna.** Se não leu uma parte dos autos, ou o documento está ilegível, diga qual parte e por quê.
5. **A decisão é do advogado.** Aponte divergências e riscos; não resolva escolhas estratégicas sozinho. Ao fim, deixe explícito o que ele precisa decidir.
6. Trate dados do caso como confidenciais. Não envie a serviços externos nada além do estritamente necessário.

## Os 4 modos

Identifique o modo pelo pedido (ou pelo comando). Se o pedido misturar modos, siga a ordem: `/caso` → `/auditar-autos` → `/redigir-peca` → `/auditar-peca`.

### /caso — ficha do caso
Objetivo: ter a base única do trabalho.
1. Pergunte só o que falta: partes e qualificação, tipo de ação/fase, tribunal/órgão, número do processo, objetivo do cliente, prazo fatal e documentos disponíveis.
2. Monte a **ficha do caso** (modelo em `references/registro-diligencia.md`, seção "Ficha do caso").
3. Liste o que ainda não foi fornecido e que impacta a peça.

### /auditar-autos — leitura integral dos autos
Siga `references/auditoria-autos.md`. Resumo: ler **todas** as páginas, na ordem; montar cronologia com folha/ID; montar índice fato → prova; sinalizar contradições, documentos ilegíveis, prazos correndo e pontos que merecem atenção. Entregue com o registro de diligência da leitura.

### /redigir-peca — redação com lastro
Siga `references/redacao-peca.md`. Resumo: partir da ficha do caso e do índice fato → prova; estruturar a peça; cada fato com folha/ID; cada fundamento legal e cada julgado só se verificado, senão `[CONFERIR]`; **ao terminar, executar obrigatoriamente o modo /auditar-peca** e entregar peça + registro.

### /auditar-peca — as 31 conferências
Siga `references/conferencias.md`. Rode **todas as 31 conferências**, uma a uma, contra a fonte indicada em cada item. Entregue o registro de diligência no formato de `references/registro-diligencia.md`. Quando houver subagentes disponíveis, pode dividir as conferências por grupo (P, N, T, D, I, L, J, C, M, E) e consolidar; sem eles, faça em sequência. Nunca declare "tudo conferido" sem ter passado pelas 31.

## Fontes e como conferir

- **Lei:** texto oficial (planalto.gov.br, sites oficiais de assembleias e tribunais). Verifique vigência e redação atual.
- **Jurisprudência:** portais oficiais do STF, STJ, TST, TSE e dos tribunais estaduais/regionais; bases de precedentes oficiais. Confira tribunal, número, relator, data e o texto da ementa/tese.
- **Processo e documentos:** só o que está nos autos fornecidos (ou acessível pelas ferramentas conectadas, como consulta processual, se o advogado tiver conectado). Cite folha/ID.
- **Cálculos:** refaça a conta e mostre a memória de cálculo. Indique índice, termo inicial e data-base usados.
- **CPF/CNPJ:** valide os dígitos verificadores (cálculo), sem dizer que o documento "existe" na Receita se você não consultou.
- Se não houver ferramenta de busca/consulta disponível, **diga isso no registro** e liste as citações que o advogado precisa conferir manualmente.

## Saída padrão

Sempre termine com o **Registro de diligência** (`references/registro-diligencia.md`) e um bloco **"Decisões do advogado"** com as pendências.

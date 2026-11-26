# Requisitos e regras de negócio

A especificação acadêmica está em [RF.md](../Requisitos%20de%20Usuário/RF.md) e [RNF.md](../Requisitos%20de%20Usuário/RNF.md). As regras abaixo detalham o comportamento do produto. As regras de autorização e persistência no servidor referem-se à implementação local com API.

## Regras de negócio

- RN01: um check-in por data e por usuário. Uma duplicata retorna conflito, e o original deve ser editado.
- RN02: humor, estresse, sono e energia exigem inteiros de 1 a 5. Não há resposta preselecionada no formulário.
- RN03: data válida entre 01/01/2000 e o dia atual em America/Sao_Paulo. Data futura é recusada.
- RN04: atividade física aceita 0 a 1.440 minutos. `null` significa ausência de resposta; zero significa nenhuma atividade.
- RN05: observações do check-in têm até 2.000 caracteres. Diário exige título de até 100 e texto de até 10.000.
- RN06: o titular vem da identidade autenticada, nunca de um `userId` enviado pelo cliente.
- RN07: médias ignoram dados ausentes. Um período sem registros mostra ausência de informação, não zero.
- RN08: comparação é descritiva. Dias sem registro não recebem valores interpolados no banco.
- RN09: exportação inclui apenas perfil e registros do titular, sem hash de senha ou token de sessão.
- RN10: exclusão de conta exige a confirmação EXCLUIR e remove os dados ativos associados.
- RN11: criação de perfil exige aceite da versão 2026-10-v1 do aviso de uso/privacidade. O fundamento jurídico definitivo ainda deve ser avaliado.

## Escalas

| Indicador         | 1           | 5          |
| ----------------- | ----------- | ---------- |
| Humor             | Difícil     | Muito bem  |
| Estresse          | Muito baixo | Muito alto |
| Qualidade do sono | Muito ruim  | Muito boa  |
| Energia           | Muito baixa | Muito alta |

Os níveis intermediários representam a percepção do usuário. A aplicação não aplica instrumentos psicométricos.

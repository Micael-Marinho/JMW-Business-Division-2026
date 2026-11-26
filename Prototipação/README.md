# Protótipo do MindTrack

**[Abrir a demonstração interativa](https://micael-marinho.github.io/JMW-Business-Division-2026/?demonstracao=1)**

O link abre o painel de uma conta fictícia. Há registros de dias anteriores e espaço para fazer o check-in de hoje. Para testar o estado inicial vazio, saia e crie uma conta de teste com dados inventados. As contas e os registros do protótipo permanecem na sessão da aba. As preferências visuais ficam no navegador. O protótipo simula os fluxos de cadastro e acesso para fins acadêmicos.

| Histórias | O que experimentar |
| --- | --- |
| US01–US02 | Criar uma conta fictícia, sair e entrar novamente na mesma aba. |
| US03 | Registrar humor, estresse, sono e energia de 1 a 5. Minutos de atividade física e observação são opcionais. |
| US04–US05 | Ver o registro no painel, selecionar um período e consultar os mesmos valores no gráfico e na tabela. |
| US06 | Criar um texto no diário, editar e excluir. |
| US07–US08 | Alterar tema, contraste, movimento ou nome. Exportar JSON. Confirmar a exclusão de uma conta de teste. |
| US09 | Abrir a página institucional e consultar as perguntas frequentes. |

Para reconstruir a página após mudanças no código, a partir da raiz use `npm ci` e `npm run build:pages`. O arquivo publicado é `docs/index.html`. Para uma prévia local, abra esse arquivo em um navegador.

# Arena Country FM

## Dados oficiais

| Campo | Valor |
| --- | --- |
| Rádio | Arena Country FM |
| Slogan | Aqui o modão não para |
| Projeto e repositório | arenacountryfm |
| URL canônica | https://www.arenacountryfm.com/ |
| Repositório | https://github.com/dborgesdev/arenacountryfm |
| Player | https://player.svrdedicado.org/player-topo-html5/7426/ff9705 |
| Aplicativo | https://player.svrdedicado.org/player-app-multi-plataforma/7426 |
| Cor de destaque | #FF9705 |
| Instagram | Sem perfil oficial |

## Base e substituições

Baseada na main do Sertanejo Studio, commit `0b7aff3fe332e8d5d7017258a48b7b01ed4b569c`. O site usa TanStack Start, React, TypeScript, Tailwind, Vite e Nitro com o preset Cloudflare. A organização por seções, o iframe do player, os breakpoints, as animações, os parceiros e o crédito de desenvolvimento seguem a base. A instalação usa pnpm com lockfile congelado.

- Identidade, slogan, destaque cromático e metadados, incluindo canonical, Open Graph, Twitter Cards e JSON-LD, usam os dados oficiais.
- O logotipo transparente e a imagem de compartilhamento de 1200 × 630 px usam a marca oficial. O mockup reaproveita o dispositivo original com o print oficial aplicado em perspectiva. Os insumos em `public` são preservados.
- Os CTAs do app usam a URL oficial. O iframe conserva seus atributos e aponta para o novo player. O endpoint de metadados existente consulta o servidor informado pelo player.
- A seção e os links de Instagram ficam desativados. O componente fica disponível para reativação com URL e handle oficiais.
- O workflow sincroniza com `dougdeva7/arenacountryfm` e usa o secret existente `CLIENT_DEPLOY_TOKEN`.

## Restrições e aceite

- Preservar a estrutura e o comportamento das seções herdadas e verificar a navegação responsiva em desktop, tablet e mobile.
- Conferir reprodução, destinos do aplicativo, transparência do logotipo, fidelidade do mockup e imagem social em recorte central.
- Conferir a ausência de vínculos públicos com a rádio anterior e a integridade do favicon, dos parceiros, dos originais e dos lockfiles.
- Executar TypeScript, lint e build de produção conforme disponíveis. Revisar a saída e os assets.
- Manter dependências, configurações de build e deploy e a lógica do workflow. Commit, push, merge, deploy e execução manual do workflow exigem autorização explícita.

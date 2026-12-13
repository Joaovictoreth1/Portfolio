# Portfólio e demonstrações

Este repositório contém duas páginas estáticas:

**Site publicado:** [Portfólio no GitHub Pages](https://joaovictoreth1.github.io/Portfolio/)

| Caminho | Conteúdo |
| --- | --- |
| `/` | Portfólio pessoal com seleção de idioma e tema |
| `/conscar-funilaria/` | Página da Conscar com serviços, dúvidas e contatos |

Sirva a partir da raiz do repositório, sem instalar dependências:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abra <http://127.0.0.1:8000/> ou
<http://127.0.0.1:8000/conscar-funilaria/>. As duas páginas usam HTML, CSS
e JavaScript sem etapa de build. Os recursos visuais são locais. As imagens
ilustrativas da Conscar são as mesmas fotos do Pexels usadas na versão
anterior, otimizadas em WebP. O mapa externo só é carregado quando solicitado.
O servidor não envia mensagens: os links de contato abrem os serviços
correspondentes.

## Verificar referências locais

```sh
python3 .github/check_links.py
```

A CI roda o mesmo comando em pushes e pull requests. A checagem verifica
arquivos e âncoras referenciados nos HTMLs, inclusive em subpastas.

Ao editar o portfólio, confira os botões de idioma e tema; ao editar a página
da oficina, confira o menu em tela estreita e os links de contato sem
enviar mensagens reais.

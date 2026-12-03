# Portfólio e demonstrações

Este repositório contém duas páginas estáticas:

| Caminho | Conteúdo |
| --- | --- |
| `/` | Portfólio pessoal com seleção de idioma e tema |
| `/conscar-funilaria/` | Página da Conscar com serviços, dúvidas e contatos |

Sirva a partir da raiz do repositório, sem instalar dependências:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abra <http://127.0.0.1:8000/> ou
<http://127.0.0.1:8000/conscar-funilaria/>. O portfólio carrega Tailwind,
fontes e imagens externas; a página da Conscar usa fontes externas e links
de contato. O servidor local não processa mensagens nem solicitações.

Ao editar o portfólio, confira os botões de idioma e tema; ao editar a página
da oficina, confira o menu em tela estreita e os links de contato sem
enviar mensagens reais.

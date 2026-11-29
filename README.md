# Portfólio de João Victor

Portfólio profissional de João Victor Barros das Merces, com perfil, habilidades, projetos e canais de contato. O repositório também hospeda uma landing page independente da oficina Conscar.

**Site publicado:** [Portfólio no GitHub Pages](https://joaovictoreth1.github.io/Portfolio/)

## Tecnologias

HTML, CSS e JavaScript nativo, com Tailwind CSS via CDN no portfólio. O GitHub Pages serve os arquivos estáticos diretamente, sem etapa de build. Fontes, imagens e outros recursos externos precisam de internet.

## Rodar localmente

Com Python 3 instalado, execute na raiz do repositório:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

- Portfólio: <http://127.0.0.1:8000/>
- Landing page da Conscar: <http://127.0.0.1:8000/conscar-funilaria/>

## Verificar referências locais

```sh
python3 .github/check_links.py
```

A CI roda o mesmo comando em pushes e pull requests. A checagem verifica arquivos e âncoras referenciados nos HTMLs, inclusive em subpastas, sem depender da disponibilidade de sites externos.

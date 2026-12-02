# Site de Ayla Ferreira

Portfólio pessoal, pronto para publicar de graça no **GitHub Pages**.

## O que tem nesta pasta

| Arquivo | Para que serve | Precisa mexer? |
|---|---|---|
| `conteudo.js` | Todos os textos, contatos e trabalhos | **Sim, é o único** |
| `imagens/` | Foto de perfil e capas das matérias | Só para adicionar fotos |
| `index.html` | Estrutura, visual e funcionamento | Não |
| `README.md` | Este guia | Não |

---

## 1. Publicar (uma vez só, cerca de 10 minutos)

O ideal é usar a **conta do GitHub da própria Ayla**, porque o nome da conta vira o endereço do site.

1. Entre em [github.com](https://github.com) e clique em **New repository** (no botão **+**, no canto superior direito).
2. Em **Repository name**, escreva exatamente `nomedeusuario.github.io`, trocando `nomedeusuario` pelo nome da conta, todo em minúsculas.
3. Deixe o repositório como **Public**. No plano gratuito, é obrigatório.
4. Clique em **Create repository**.
5. Na página seguinte, clique em **uploading an existing file** (ou em **Add file → Upload files**).
6. **Arraste o conteúdo desta pasta** para a área de upload: `index.html`, `conteudo.js`, `README.md` e a pasta `imagens` inteira.
7. Desça até o fim da página e clique em **Commit changes**.
8. Vá em **Settings → Pages**. Em **Build and deployment**, deixe **Source** como **Deploy from a branch**, escolha a branch **main** e a pasta **/(root)**, e clique em **Save**.
9. Espere alguns minutos (pode levar até 10). O site estará em **https://nomedeusuario.github.io**.

> Se você usar outra conta ou outro nome de repositório (ex.: `portfolio`), o endereço fica `https://nomedeusuario.github.io/portfolio/`. O site funciona igual.

---

## 2. Atualizar o site

Tudo é feito no próprio GitHub, pelo navegador:

1. Abra o repositório e clique em `conteudo.js`.
2. Clique no **lápis** (Edit this file).
3. Faça a alteração e clique em **Commit changes**.
4. Em 1 a 10 minutos o site atualiza sozinho.

### Adicionar uma matéria nova

No `conteudo.js`, copie o **modelo** que está no início da lista `TRABALHOS`, cole logo abaixo de `const TRABALHOS = [` e preencha:

```js
  {
    titulo: "Título exatamente como foi publicado",
    linhaFina: "Uma frase curta resumindo a matéria.",
    veiculo: "O Liberal",
    data: "2027-01-15",
    tipo: "texto",
    link: "https://www.oliberal.com/...",
    imagem: "imagens/nome-da-foto.jpg",
    nota: "",
    destaque: false,
  },
```

- **Ordem:** a lista do site se organiza sozinha pela data, então não importa onde você cola.
- **tipo:** `"texto"`, `"video"`, `"audio"` ou `"projeto"`. É o que alimenta os filtros.
- **destaque:** `true` faz a matéria aparecer em "Destaques". O primeiro destaque da lista vira a matéria principal. O ideal é manter 3.
- **nota:** opcional, para coautoria, supervisão ou seção do jornal.

### Colocar a imagem da matéria (3 opções)

1. **Mais fácil:** na matéria publicada, clique com o botão direito na foto → **Copiar endereço da imagem** e cole em `imagem: "..."`.
2. **Mais seguro:** salve a foto no computador, entre na pasta `imagens` do repositório → **Add file → Upload files**, e use `imagem: "imagens/nome-do-arquivo.jpg"`. Use nomes sem espaço nem acento.
3. **Sem imagem:** deixe `imagem: ""`. O site cria uma capa só com texto.

A opção 1 depende do site do jornal. Se ele mudar o endereço da foto, o site mostra a capa de texto no lugar, sem quebrar nada.

### Mudar contatos, apresentação e trajetória

Tudo está no bloco `PERFIL`, no início do `conteudo.js`. Para mostrar WhatsApp, Instagram ou "Disponível para freelas", basta preencher os campos `whatsapp`, `instagram` e `disponibilidade`.

### Trocar a foto de perfil

Envie a nova foto para a pasta `imagens` com o nome `ayla-ferreira.jpg`, substituindo a antiga. Fotos verticais funcionam melhor.

---

## 3. Se o site ficar em branco ou mostrar um aviso

Quase sempre é um detalhe de digitação no último trecho editado do `conteudo.js`:

- faltou uma **vírgula** depois de `}`;
- faltou fechar **aspas**;
- foram usadas aspas retas (`"`) **dentro** de um texto. Use aspas curvas: “assim”.

Para resolver, abra o arquivo, procure o trecho que você mexeu e compare com os blocos vizinhos. Também é possível voltar uma versão em **History** (ícone de relógio no topo do arquivo).

---

## 4. Extras opcionais

- **Prévia bonita ao compartilhar o link** (WhatsApp, LinkedIn): depois de publicar, edite o `index.html` e troque `imagens/compartilhar.jpg` pelo endereço completo, por exemplo `https://nomedeusuario.github.io/imagens/compartilhar.jpg`.
- **Domínio próprio** (ex.: `aylaferreira.com.br`): compre o domínio no Registro.br e configure em **Settings → Pages → Custom domain**.

As imagens das matérias são reproduções das fotos publicadas pelos próprios veículos e servem só como capa, com link para a matéria original. O rodapé do site informa isso.

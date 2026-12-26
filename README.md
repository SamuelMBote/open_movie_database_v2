# OMDBv² — Open Movie Database

Aplicação web para pesquisar filmes, séries e episódios, ler sinopses diretamente nos pôsteres e explorar a ficha técnica de cada título. Desenvolvi esta segunda versão com **Next.js, React e TypeScript**, usando os dados da [OMDb API](https://www.omdbapi.com/).

O objetivo desta segunda versão é praticar o desenvolvimento de uma aplicação com Next.js e TypeScript, integrando uma API externa e cuidando da experiência de busca. O projeto explora consultas no servidor, gerenciamento de estado e carregamento de dados sob demanda, com atenção à organização do código e à interface responsiva.

[Acessar a aplicação](https://open-movie-database-v2.vercel.app/) · [Explorar o código](#decisões-de-implementação) · [Executar localmente](#como-executar-localmente) · [Conhecer o autor](https://github.com/SamuelMBote)

## Experimente uma busca

Para comparar as adaptações de *Dune*, pesquise por `Dune`, selecione `Movie` e alterne o ano entre `1984` e `2021`.

- **Na grade de resultados**, mantenha o cursor sobre um pôster por três segundos para carregar a sinopse curta. Em telas sensíveis ao toque, toque no pôster para ver a prévia.
- **Na página de detalhes**, consulte a sinopse completa, a direção, o elenco, a duração, os prêmios e as avaliações disponíveis. Cada título tem um endereço próprio, como `/movie/tt1160419`, que você pode compartilhar.
- **No rodapé**, alterne entre os temas claro e escuro. Por padrão, a aplicação acompanha a preferência do sistema.

A interface está em inglês. A grade de pôsteres se adapta de duas a quatro colunas conforme a largura da tela.

## Decisões de implementação

### Carregar a sinopse sob demanda

A busca inicial traz os dados necessários para montar a grade. Para evitar uma consulta de detalhes por pôster, o componente espera três segundos antes de solicitar a sinopse curta e iniciar o pré-carregamento da rota. Se o cursor sair antes desse prazo, o componente cancela a espera. [Componente Poster](components/Poster/index.tsx) · [Hook useHoverDelay](hooks/useHoverDelay.ts)

### Manter os resultados alinhados à busca atual

Ao trocar de página ou iniciar uma busca, a aplicação limpa a grade e cancela a requisição anterior com `AbortController`. Só a requisição atual pode encerrar o carregamento. Isso evita que uma resposta atrasada mostre filmes de outra consulta sob os novos filtros. [Hook useFetch](hooks/useFetch.ts) · [Estado da busca](store/useSearchStore.ts)

### Completar a grade de quatro colunas

A OMDb entrega até dez títulos por página. Quando há uma página seguinte, a aplicação faz uma consulta adicional e usa os dois primeiros títulos como prévia para completar a terceira linha no desktop. Esses títulos reaparecem no início da página seguinte. Se a consulta adicional falhar, os resultados principais continuam disponíveis. [Página de busca](app/%28home%29/page.tsx)

### Consultar a OMDb pelo servidor

O navegador envia as pesquisas para `POST /api/search` e as consultas de sinopse para `POST /api/movie`. A página de detalhes consulta a OMDb diretamente no servidor pelo ID do IMDb e usa o título e a sinopse nos metadados da página.

Os três fluxos compartilham a [função fetchAPI](actions/fetchAPI.ts), que adiciona a chave no servidor e limita a consulta a dez segundos. As rotas internas retornam `404` quando a OMDb informa que o filme não foi encontrado e `502` quando a consulta ao serviço falha.

## Tecnologias

| Área | Tecnologias |
| --- | --- |
| Aplicação e rotas | Next.js 16 com App Router, React 19 e TypeScript |
| Interface | Tailwind CSS 4, shadcn/ui, Lucide e next-themes |
| Estado da busca e dos detalhes | Zustand |
| Formulários e validação | React Hook Form e Zod |
| Notificações | Sonner |

## Como executar localmente

Você precisa do Node.js 20.9 ou superior, do npm e de uma [chave da OMDb](https://www.omdbapi.com/apikey.aspx).

### 1. Clone o repositório e instale as dependências

```bash
git clone https://github.com/SamuelMBote/open_movie_database_v2.git
cd open_movie_database_v2
npm ci
```

### 2. Configure a chave

Crie um arquivo `.env.local` na raiz do projeto, ao lado de `package.json`, e substitua o valor abaixo pela sua chave.

```dotenv
API_KEY=sua_chave_da_omdb
```

Use o nome `API_KEY` para manter a chave disponível apenas no servidor. Reinicie o servidor de desenvolvimento se alterar o arquivo.

### 3. Inicie a aplicação

```bash
npm run dev
```

Abra [localhost:3000](http://localhost:3000), digite pelo menos três caracteres no campo de busca e clique em **Search**.

## Verificações e produção

| Comando | Finalidade |
| --- | --- |
| `npm run lint` | Verificar o código com ESLint |
| `npx tsc --noEmit` | Verificar os tipos sem gerar arquivos JavaScript |
| `npm run build` | Gerar a versão de produção |
| `npm start` | Servir a versão gerada pelo build |

O build precisa de acesso ao Google Fonts para baixar as fontes Noto Sans e Playfair Display usadas no [layout](app/layout.tsx).

---

Desenvolvido por [Samuel MBote](https://github.com/SamuelMBote) com dados da [The Open Movie Database](https://www.omdbapi.com/).

# Node TS CRUD Example

Projeto de exemplo que implementa um CRUD simples em Node.js usando TypeScript. Os comentários no código explicam analogias com camadas comuns em aplicações .NET (Controllers, Services, Repositories, DTOs, Models).

Quick start (PowerShell):

```powershell
# instalar dependências
npm install

# modo desenvolvimento (hot-reload)
npm run dev

# build + start
npm run build
npm start
```

Arquitetura (correspondência para .NET):
- `src/controllers/*`  => Controllers (como em ASP.NET Core Controllers)
- `src/services/*`     => Service layer / Business logic
- `src/repositories/*` => Data access (similar ao Repository/DbContext)
- `src/dto/*`          => DTOs / ViewModels
- `src/models/*`       => Entities / Domain models

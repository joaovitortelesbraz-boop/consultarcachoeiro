# ConsultaR Cachoeiro — Site institucional (protótipo)

Protótipo comercial demonstrativo do site institucional da **ConsultaR Cachoeiro**.

## Como rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Dados centralizados

Toda a informação editável fica em `src/data/`:

| Arquivo | Conteúdo |
|---------|----------|
| `clinic.ts` | Nome, endereço, WhatsApp, Instagram, SEO, stats |
| `specialties.ts` | Especialidades |
| `doctors.ts` | Profissionais (demonstrativos) |
| `exams.ts` | Exames/serviços |
| `testimonials.ts` | Depoimentos |
| `faq.ts` | Perguntas frequentes |
| `differentials.ts` | Diferenciais e trust do hero |
| `nav.ts` | Menu e convênios |

Mensagens de WhatsApp: `src/utils/whatsapp.ts`

## Identidade visual

Paleta extraída da logomarca (azul-marinho + laranja):

- `--primary`: `#1B2C4F`
- `--secondary`: `#F18C22`

Tokens em `src/styles/global.css`.

## Observação

Este projeto é um **protótipo demonstrativo**. Informações, profissionais, especialidades e serviços podem ser ilustrativos.

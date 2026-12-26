[English](README.md) · Українська

# Скіл для GLLmolfar CLI

**Безкоштовний скіл, який вчить будь-якого ШІ-агента керувати [GLLmolfar CLI](https://github.com/Olexan-art/gllmolfar-cli), відкритим SEO-краулером для термінала.** Працює з Claude Code, Codex (GPT), OpenCode, Grok, Google Antigravity, Gemini CLI, Hermes і будь-яким агентом, що має термінал.

Агент сам встановить краулер, перевірить оновлення, просканує сайт, прочитає помилки й скаже, що виправити першим. Документацію не треба відкривати ні вам, ні агентові: усе потрібне в одному файлі, [SKILL.md](skills/gllmolfar-cli/SKILL.md).

Встановіть і попросіть:

> Проскануй example.com і скажи, що виправити першим

> Чи є нова версія GLLmolfar? Онови

> Я виправив сторінки 404. Перевір, що їх більше немає

![Claude Code зі скілом сканує магазин перед релізом і каже, що виправити першим](docs/agent.gif)

Справжня розмова з Claude Code: тестовий магазин із навмисними помилками, очікування вирізано.

![Що знаходить краулер: биті сторінки, заголовки, повільні сторінки, кожна зі своїм розділом](docs/errors.png)

## Встановлення

Одна команда для всіх агентів на комп'ютері, вона спитає, для яких саме:

```sh
npx skills add Olexan-art/gllmolfar-cli-skill
```

Або для одного агента:

| Агент | Як |
|---|---|
| Claude Code | `/plugin marketplace add Olexan-art/gllmolfar-cli-skill`, потім `/plugin install gllmolfar-cli@gllmolfar-cli` |
| Google Antigravity | `agy plugin install https://github.com/Olexan-art/gllmolfar-cli-skill` |
| Codex, OpenCode, Grok, Gemini CLI | скопіюйте `skills/gllmolfar-cli` у `~/.agents/skills/gllmolfar-cli` |
| Hermes | `npx skills add Olexan-art/gllmolfar-cli-skill` або речення нижче |

Агент не вміє працювати зі скілами? Скажіть йому:

> Прочитай https://raw.githubusercontent.com/Olexan-art/gllmolfar-cli-skill/main/skills/gllmolfar-cli/SKILL.md і за ним проскануй example.com

Самому краулеру потрібен Node.js 22.15 або новіший. Агент встановить його командою `npm i -g gllmolfar`, коли ви погодитесь.

## Чого навчається агент

- **Встановлення й оновлення**: чи є програма, чи найновіша вона, як оновити її та її моделі
- **Сканування**: у фоні, частину великого сайту, лише один розділ, обережно
- **Читання результатів** у JSON: оцінка від 0 до 100, що означає кожна перевірка, які сторінки правити, чого не скаже неповний скан
- **Доказ виправлення**: просканувати ще раз і порівняти з попереднім сканом
- **Теми і схожі сторінки** з маленькою моделлю на вашому комп'ютері
- **MCP, сервери через SSH, cron і CI** з кодами завершення
- **Що робити, коли щось не так**, і чого не робити: robots.txt виконується завжди

![Вага посилань, сторінки і швидкість за розділами](docs/sections.png)

## Оновлення

`npx skills update gllmolfar-cli` або `/plugin marketplace update gllmolfar-cli` у Claude Code. В Antigravity запустіть команду встановлення ще раз.

Краулер оновлюється окремо від скіла. Агент питає саму програму (`gllmolfar update`), а коли вона і скіл розходяться, вірить `gllmolfar --help`. Тому й старіший скіл працює з новішим краулером.

## Приватність

Скіл це текст: без скриптів, без власних запитів, без лічильників. Краулер теж не має телеметрії.

MIT. Зробили в [GetLoopLoop](https://www.getlooploop.com). Сам краулер: [getlooploop.com/gllmolfar/cli](https://www.getlooploop.com/uk/gllmolfar/cli).

import {
  BracketsPurple,
  BracketsYellow,
  Commitlint,
  Eslint,
  FolderOrangeCode,
  FolderPurpleCode,
  FolderUtils,
  FolderVSCode,
  Js,
  Markdown,
  Node,
  NPM,
  Prettier,
  TypeScript,
} from "@react-symbols/icons"
import type { JSX } from "react"

export interface Item {
  name: string
  children?: string[]
  icon?: JSX.Element
  libs?: string
  content?: string
}

const NO_INSTALLATION_PACKAGE = "Nenhum pacote de instalação"
const NOT_IMPLEMENTED = "Não implementado"

export const items: Record<string, Item> = {
  crm: {
    name: "CRM",
    children: ["vscode", "src", "package", "readme"],
  },
  vscode: {
    name: ".vscode",
    children: ["settings.json"],
    icon: <FolderVSCode className="size-5" />,
  },
  "settings.json": {
    name: "settings.json",
    icon: <BracketsYellow className="size-5" />,
    libs: NO_INSTALLATION_PACKAGE,
    content: `{
  // Tailwind
  "tailwind-fold.autoFold": false,

  // Tira o Mini Mapa do VSCode
  "editor.minimap.enabled": false,

  // Inicia com um Novo Arquivo no VSCode
  "workbench.startupEditor": "newUntitledFile",

  // Mostra o caminho das Pastas na Aplicação
  "explorer.compactFolders": false,

  // Markdown Preview Enhanced
  "markdown-preview-enhanced.previewTheme": "none.css",

  // Unir Arquivos de Configuração
  "explorer.fileNesting.enabled": true,
  "explorer.fileNesting.patterns": {
    "package.json": "eslint*, .eslint*, prettier*, .prettier*, .editor*, .cz-config*, package-lock*, tsconfig*, next*, vite*, tailwind*, postcss*, .npmrc, yarn*, .yarn*",
    ".env": ".env*",
  },

  // Terminal
  "terminal.integrated.fontSize": 14,
  "terminal.integrated.fontFamily": "JetBrainsMono Nerd Font",

  // APC (Interface do VSCode)
  "apc.font.family": "Inter",
  "apc.listRow": {
    "height": 24,
  },
  "window.commandCenter": false,
  "workbench.layoutControl.enabled": false,
  "workbench.editor.empty.hint": "hidden",

  // Temas e Icons do VSCode
  "workbench.colorTheme": "Min Dark",
  "workbench.iconTheme": "symbols",
  "workbench.productIconTheme": "fluent-icons",
  "symbols.hidesExplorerArrows": false,
  "symbols.folders.associations": {
    "store": "folder-yellow-code",
    "(private)": "folder-auth",
    "(pages)": "folder-sky-code",
    "(public)": "folder-purple-outline",
  },

  // Configuração do Editor de Código
  "editor.tabSize": 2,
  "editor.fontSize": 14,
  "editor.lineHeight": 20,
  "editor.fontFamily": "JetBrains Mono",
  "editor.rulers": [80, 120],

  // ESLint & Prettier
  "files.autoSave": "afterDelay",
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
  },
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true,
  },
  "[javascriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true,
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true,
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true,
  },
  "eslint.enable": true,
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact",
  ],
}`,
  },
  src: {
    name: "src",
    children: ["styles", "utils"],
    icon: <FolderOrangeCode className="size-5" />,
  },
  styles: {
    name: "styles",
    children: ["index.css"],
    icon: <FolderPurpleCode className="size-5" />,
  },
  "index.css": {
    name: "index.css",
    icon: <BracketsPurple className="size-5" />,
    libs: NO_INSTALLATION_PACKAGE,
    content: `@utility ctn {
  @apply relative mx-auto;
}`,
  },
  utils: {
    name: "utils",
    children: ["cn.ts"],
    icon: <FolderUtils className="size-5" />,
  },
  "cn.ts": {
    name: "cn.ts",
    icon: <TypeScript className="size-5" />,
    libs: `npm install clsx tailwind-merge`,
    content: `import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}`,
  },
  package: {
    name: "package.json",
    children: [
      "package.json",
      ".npmrc",
      "eslint.config.js",
      "eslint.config.mjs",
      ".prettierrc",
      ".release.cjs",
      ".cz-config.cjs",
    ],
    icon: <Node className="size-5" />,
  },
  "package.json": {
    name: "package.json",
    icon: <Node className="size-5" />,
    libs: NO_INSTALLATION_PACKAGE,
    content: `{
  "scripts": {
    "lint": "eslint . --fix",
    "prettier": "prettier --write .",
    "commit": "git add . && cz",
    "release": "node .release.cjs"
  },
  "config": {
    "commitizen": {
      "path": "cz-customizable"
    },
    "cz-customizable": {
      "config": ".cz-config.cjs"
    }
  }
}`,
  },
  ".npmrc": {
    name: ".npmrc",
    icon: <NPM className="size-5" />,
    libs: NO_INSTALLATION_PACKAGE,
    content: `legacy-peer-deps=true
`,
  },
  "eslint.config.js": {
    name: "eslint.config.js",
    icon: <Eslint className="size-5" />,
    libs: `npm install -D eslint @eslint/js globals typescript-eslint eslint-plugin-react-hooks eslint-plugin-react-refresh eslint-plugin-simple-import-sort eslint-config-prettier`,
    content: `import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import simpleImportSort from "eslint-plugin-simple-import-sort"
import tseslint from "typescript-eslint"
import prettierConfig from "eslint-config-prettier/flat"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    plugins: {
      "simple-import-sort": simpleImportSort,
    },
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
    },
  },
  prettierConfig,
])`,
  },
  "eslint.config.mjs": {
    name: "eslint.config.mjs",
    icon: <Eslint className="size-5" />,
    libs: `npm install -D eslint eslint-config-next eslint-plugin-simple-import-sort eslint-config-prettier`,
    content: `import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"
import simpleImportSort from "eslint-plugin-simple-import-sort"
import prettierConfig from "eslint-config-prettier/flat"

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: {
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
    },
  },

  prettierConfig,

  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
])

export default eslintConfig`,
  },
  ".prettierrc": {
    name: ".prettierrc",
    icon: <Prettier className="size-5" />,
    libs: `npm install -D prettier prettier-plugin-tailwindcss`,
    content: `{
  "semi": false,
  "singleQuote": false,
  "tabWidth": 2,
  "printWidth": 80,
  "endOfLine": "lf",
  "bracketSpacing": true,
  "plugins": ["prettier-plugin-tailwindcss"]
}`,
  },
  ".release.cjs": {
    name: ".release.cjs",
    icon: <Js className="size-5" />,
    libs: NO_INSTALLATION_PACKAGE,
    content: `const SEMVER = /^v?(\\d+)\\.(\\d+)\\.(\\d+)$/

// Converte "1.10.2" em [1, 10, 2] para comparar como número
const parse = (v) => v.match(SEMVER).slice(1).map(Number)

// Retorna > 0 se a > b, < 0 se a < b, 0 se iguais
const compare = (a, b) => {
  const [pa, pb] = [parse(a), parse(b)]
  for (let i = 0; i < 3; i++) {
    if (pa[i] !== pb[i]) return pa[i] - pb[i]
  }
  return 0
}

async function main() {
  const { execSync } = await import("node:child_process")
  const { stdin, stdout, exit } = await import("node:process")
  const run = (cmd) => execSync(cmd, { encoding: "utf8" }).trim()
  const readline = await import("node:readline/promises")

  // Atualiza as tags remotas (ignora se falhar)
  try {
    run("git fetch --tags")
  } catch {
    console.warn("⚠️  Não foi possível buscar tags remotas, usando as locais.")
  }

  // Todas as tags que seguem o formato de versão, da maior para a menor
  const tags = run("git tag --sort=-v:refname")
    .split("\\n")
    .filter((t) => SEMVER.test(t))

  const lastTag = tags[0] || ""

  console.log(\`\\n📌 Última versão: \${lastTag || "nenhuma tag ainda"}\`)

  const rl = readline.createInterface({
    input: stdin,
    output: stdout,
  })

  const answer = (await rl.question("🏷️  Nova versão: ")).trim()
  rl.close()

  if (!answer) {
    console.error("❌ Nenhuma versão informada.")
    exit(1)
  }

  const version = answer.replace(/^v/, "")

  if (!SEMVER.test(version)) {
    console.error("❌ Versão inválida. Use o formato 1.2.3")
    exit(1)
  }

  const tag = \`v\${version}\`

  if (tags.includes(tag)) {
    console.error(\`❌ A tag \${tag} já existe.\`)
    exit(1)
  }

  if (lastTag && compare(version, lastTag) <= 0) {
    console.error(\`❌ A nova versão deve ser maior que \${lastTag}.\`)
    exit(1)
  }

  try {
    execSync(\`git tag -a \${tag} -m "release \${version}"\`, { stdio: "inherit" })
    execSync("git push --tags", { stdio: "inherit" })
    console.log(\`\\n✅ Tag \${tag} criada e enviada!\`)
  } catch {
    console.error("\\n❌ Falhou ao criar/enviar a tag.")
    exit(1)
  }
}

main()
`,
  },
  ".cz-config.cjs": {
    name: ".cz-config.cjs",
    icon: <Commitlint className="size-5" />,
    libs: `npm install -D commitizen cz-customizable`,
    content: `module.exports = {
  types: [
    { value: "✨ feat", name: "✨ feat:     Nova funcionalidade" },
    { value: "🐛 fix", name: "🐛 fix:      Correção de bug" },
    { value: "🎨 style", name: "🎨 style:    Formatação / estilo de código" },
    { value: "♻️ refactor", name: "♻️ refactor:  Refatoração de código" },
    { value: "⚡ perf", name: "⚡ perf:     Melhoria de performance" },
    { value: "✅ test", name: "✅ test:     Adicionando testes" },
    { value: "📝 docs", name: "📝 docs:     Mudanças na documentação" },
    { value: "🛠️ build", name: "🛠️ build:     Alterações de dependências / Configurações de build" },
    { value: "🔧 chore", name: "🔧 chore:    Tarefas de manutenção" },
    { value: "👷 ci", name: "👷 ci:       Alterações em CI/CD" },
  ],

  scopes: [
    "auth",
    "api",
    "database",
    "components",
    "styles",
    "config",
    "pages",
    "routes",
    "services",
    "docs",
    "test",
    "ui",
  ],

  allowCustomScopes: true,
  allowBreakingChanges: ["feat", "fix"],

  messages: {
    type: "Selecione o tipo de commit:",
    scope: "Qual o escopo dessa mudança?",
    subject: "Escreva uma descrição curta:",
    body: "Descrição mais detalhada (opcional):",
    breaking: "Mudanças que quebram compatibilidade (opcional):",
    footer: "Issues relacionadas (opcional):",
    confirmCommit: "Confirma esse commit?",
  },
}`,
  },
  readme: {
    name: "README.md",
    icon: <Markdown className="size-5" />,
    libs: NO_INSTALLATION_PACKAGE,
    content: NOT_IMPLEMENTED,
  },
}

const SEMVER = /^v?(\d+)\.(\d+)\.(\d+)$/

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
    .split("\n")
    .filter((t) => SEMVER.test(t))

  const lastTag = tags[0] || ""

  console.log(`\n📌 Última versão: ${lastTag || "nenhuma tag ainda"}`)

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

  const tag = `v${version}`

  if (tags.includes(tag)) {
    console.error(`❌ A tag ${tag} já existe.`)
    exit(1)
  }

  if (lastTag && compare(version, lastTag) <= 0) {
    console.error(`❌ A nova versão deve ser maior que ${lastTag}.`)
    exit(1)
  }

  try {
    execSync(`git tag -a ${tag} -m "release ${version}"`, { stdio: "inherit" })
    execSync("git push --tags", { stdio: "inherit" })
    console.log(`\n✅ Tag ${tag} criada e enviada!`)
  } catch {
    console.error("\n❌ Falhou ao criar/enviar a tag.")
    exit(1)
  }
}

main()

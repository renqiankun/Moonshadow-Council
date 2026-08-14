import test from 'node:test'
import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'

test('project exposes a browser entry point', async () => {
  const html = await readFile('index.html', 'utf8')
  assert.match(html, /renderer\/main\.tsx/)
})

test('classic table fixture contains nine seats and every v1.1 neutral reasoning node', async () => {
  const gameData = await readFile('renderer/game-data.ts', 'utf8')
  const seatsBlock = gameData.match(/export const seats[\s\S]+?=\s*\[([\s\S]+?)\]\s*export const publicMessages/)?.[1] ?? ''
  const seatIds = [...seatsBlock.matchAll(/\bid:\s*(\d+)/g)].map((match) => Number(match[1]))

  assert.deepEqual([...new Set(seatIds)].sort((left, right) => left - right), [1, 2, 3, 4, 5, 6, 7, 8, 9])
  for (const node of ['真人', '推理节点 A', '推理节点 B', '推理节点 C', '推理节点 D', '推理节点 E']) {
    assert.match(seatsBlock, new RegExp(`nodeLabel:\\s*['"]${node}['"]`))
  }
})

test('v1.1 table exposes neutral host and seat states without vendor branding', async () => {
  const collectUiSourceFiles = async (directory) => {
    const entries = await readdir(directory, { withFileTypes: true })
    const files = []
    const sourceExtensions = new Set(['.css', '.html', '.js', '.jsx', '.json', '.mjs', '.ts', '.tsx'])

    for (const entry of entries) {
      const path = join(directory, entry.name)
      if (entry.isDirectory()) files.push(...(await collectUiSourceFiles(path)))
      else if (entry.isFile() && sourceExtensions.has(extname(entry.name))) files.push(path)
    }

    return files
  }

  const uiSourceFiles = await collectUiSourceFiles('renderer')
  const uiSource = (await Promise.all(uiSourceFiles.map((file) => readFile(file, 'utf8')))).join('\n')
  const requiredCopyByFile = new Map([
    ['renderer/App.tsx', ['主持人视图']],
    ['renderer/components/ConversationPanel.tsx', ['发言队列', '推理节点状态']],
    ['renderer/components/SeatCard.tsx', ['本人', '已出局']],
  ])

  for (const [file, requiredCopies] of requiredCopyByFile) {
    const source = await readFile(file, 'utf8')
    for (const requiredCopy of requiredCopies) {
      assert.equal(source.includes(requiredCopy), true, `${file} is missing required v1.1 copy: ${requiredCopy}`)
    }
  }

  const forbiddenVendorNames = ['Qw' + 'en', '豆' + '包', 'Dou' + 'bao', 'Mini' + 'Max', 'Co' + 'dex', 'Clau' + 'de']
  const normalizedUiSource = uiSource.toLowerCase()
  const normalizedTestSource = (await readFile(new URL(import.meta.url), 'utf8')).toLowerCase()
  for (const vendorName of forbiddenVendorNames) {
    const normalizedVendorName = vendorName.toLowerCase()
    assert.equal(
      normalizedUiSource.includes(normalizedVendorName),
      false,
      `renderer UI source/data contains forbidden vendor brand: ${vendorName}`,
    )
    assert.equal(
      normalizedTestSource.includes(normalizedVendorName),
      false,
      `test source contains a literal forbidden vendor brand: ${vendorName}`,
    )
  }
})

test('Electron renderer remains isolated behind a sandboxed preload', async () => {
  const mainProcess = await readFile('electron/main/index.ts', 'utf8')

  assert.match(mainProcess, /contextIsolation:\s*true/)
  assert.match(mainProcess, /nodeIntegration:\s*false/)
  assert.match(mainProcess, /sandbox:\s*true/)
  assert.match(mainProcess, /setPermissionRequestHandler/)
  assert.match(mainProcess, /setWindowOpenHandler/)
})

test('all user-facing product copy uses the 月影议会 brand', async () => {
  const forbiddenNames = ['狼' + '人杀', '月影会' + '议']
  const textExtensions = new Set(['.css', '.html', '.js', '.json', '.json5', '.md', '.mjs', '.toml', '.ts', '.tsx', '.txt', '.yaml', '.yml'])
  const collectTextFiles = async (directory) => {
    const entries = await readdir(directory, { withFileTypes: true })
    const files = []

    for (const entry of entries) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'release') continue
      const path = join(directory, entry.name)
      if (entry.isDirectory()) files.push(...(await collectTextFiles(path)))
      else if (entry.isFile() && textExtensions.has(extname(entry.name))) files.push(path)
    }

    return files
  }

  for (const file of await collectTextFiles('.')) {
    const content = await readFile(file, 'utf8')
    for (const forbiddenName of forbiddenNames) {
      assert.equal(content.includes(forbiddenName), false, `${file} contains a forbidden product name`)
    }
  }

  const packageMetadata = JSON.parse(await readFile('package.json', 'utf8'))
  const packageLock = JSON.parse(await readFile('package-lock.json', 'utf8'))
  const readme = await readFile('README.md', 'utf8')
  const html = await readFile('index.html', 'utf8')
  const builder = await readFile('electron-builder.json5', 'utf8')
  const app = await readFile('renderer/App.tsx', 'utf8')

  assert.equal(packageMetadata.name, 'moonshadow-council')
  assert.equal(packageMetadata.description, '本机运行的人类与 AI 月影议会桌面应用')
  assert.equal(packageLock.name, 'moonshadow-council')
  assert.equal(packageLock.packages[''].name, 'moonshadow-council')
  assert.match(readme, /^# 月影议会\r?\n/)
  assert.match(readme, /一款本机运行的人类与 AI 月影议会 Electron 应用/)
  assert.match(html, /<title>月影议会<\/title>/)
  assert.match(builder, /productName:\s*'月影议会'/)
  assert.match(builder, /appId:\s*'com\.moonshadow\.council'/)
  assert.match(app, /<span>月影议会<\/span>/)
  assert.match(app, /setToast\('月影议会规则'\)/)
  assert.equal(basename(process.cwd()), 'play-worlf')
})

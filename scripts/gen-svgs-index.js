const fs = require('fs')
const path = require('path')

const dir = path.join(__dirname, '..', 'src', 'svgs')
const files = fs.readdirSync(dir).filter((file) => file.endsWith('.tsx') && file !== 'index.ts')
const lines = files.map((file) => {
  const name = file.replace(/\.tsx$/, '')
  return `export { default as ${name} } from './${name}'`
})
fs.writeFileSync(path.join(dir, 'index.ts'), lines.join('
') + '
')
console.log(`Generated ${files.length} svg exports.`)

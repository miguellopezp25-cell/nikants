import sharp from "sharp"
import { readdirSync } from "fs"
import { join, parse } from "path"

const dirs = [
  { path: "public/ants", skip: ["logo.png", "placeholder.svg"] },
  { path: "public/colonies", skip: [] },
]

for (const { path, skip } of dirs) {
  const files = readdirSync(path)
  for (const file of files) {
    if (skip.includes(file)) continue
    const ext = parse(file).ext.toLowerCase()
    if (![".png", ".jpg", ".jpeg"].includes(ext)) continue
    const input = join(path, file)
    const output = join(path, parse(file).name + ".webp")
    await sharp(input).webp({ quality: 85 }).toFile(output)
    console.log(`✓ ${file} -> ${parse(file).name}.webp`)
  }
}

console.log("Done!")

import chalk from "chalk";

const promptSchemaQRCode = [
  {
    name: "link",
    description: chalk.greenBright("Digite o link que deseja transformar em QR Code:"),
    required: true
  },
  {
    name: "type",
    description: chalk.greenBright("Escolha entre o tipo de QRcode (1 - NORMAL ou 2- TERMINAL"),
    pattern: /^[1-2]+$/,
    message: chalk.red.italic("Escolha apenas entre 1 e 2"),
    required: true
  }
]

export default promptSchemaQRCode;
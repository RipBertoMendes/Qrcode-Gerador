import prompt from "prompt";

// Em src/index.js - CORRETO ✅
import promptsSchemaMain from './prompts-schema/prompts-schema-main.js';

import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";

async function main() {
  prompt.get(promptsSchemaMain, async (err, choose) => {
    if (err) console.log(err);

    if (choose.select == 1) await createQRCode();
    if (choose.select == 2) await createPassword();
  });

  prompt.start();
}

main();
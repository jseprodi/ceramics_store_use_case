import { generateDeliveryModelsAsync } from "@kontent-ai/model-generator";
import { loadEnv } from "./load-env";

loadEnv();

async function main() {
  const environmentId = process.env.KONTENT_ENVIRONMENT_ID;
  const managementApiKey = process.env.KONTENT_MANAGEMENT_API_KEY;

  if (!environmentId) {
    console.error("KONTENT_ENVIRONMENT_ID is not set in environment.");
    process.exit(1);
  }

  if (!managementApiKey) {
    console.error("KONTENT_MANAGEMENT_API_KEY is not set in environment.");
    process.exit(1);
  }

  console.log("Generating Kontent.ai Delivery SDK models...");

  await generateDeliveryModelsAsync({
    environmentId,
    managementApiKey,
    moduleFileExtension: "ts",
    addTimestamp: false,
    createFiles: true,
    outputDir: "src/lib/kontent/models",
  });

  console.log("Kontent.ai models generated into src/lib/kontent/models.");
}

main().catch((err) => {
  console.error("Failed to generate Kontent.ai models:", err);
  process.exit(1);
});


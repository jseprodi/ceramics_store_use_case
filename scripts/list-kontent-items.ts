import { createManagementClient } from "@kontent-ai/management-sdk";
import { loadEnv } from "./load-env";

loadEnv();

async function main() {
  const environmentId = process.env.KONTENT_ENVIRONMENT_ID;
  const apiKey = process.env.KONTENT_MANAGEMENT_API_KEY;

  if (!environmentId || !apiKey) {
    console.error("KONTENT_ENVIRONMENT_ID and KONTENT_MANAGEMENT_API_KEY must be set.");
    process.exit(1);
  }

  const client = createManagementClient({
    environmentId,
    apiKey,
  });

  console.log("Listing first 20 content items from Kontent.ai...");

  const response = await client.listContentItems().toPromise();
  const items = response.data.items.slice(0, 20);

  for (const item of items) {
    console.log(`- ${item.name} (type id: ${item.type.id}) [${item.id}]`);
  }
}

main().catch((err) => {
  console.error("Failed to list items:", err);
  process.exit(1);
});


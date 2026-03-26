import { cache } from "react";
import { cookies } from "next/headers";
import { createDeliveryClient, type IDeliveryClient } from "@kontent-ai/delivery-sdk";
import type { CoreClientTypes } from "@/lib/kontent/models/system/main.system.generated";
import { kontentConfig } from "./config";

export type DeliveryClientMode = {
  preview?: boolean;
  secure?: boolean;
};

/**
 * Per-request cached Delivery client (reads preview cookie via `cookies()`).
 * Uses generated {@link CoreClientTypes} from the Model Generator.
 */
export const getDeliveryClient = cache(
  async (mode: DeliveryClientMode = {}): Promise<IDeliveryClient<CoreClientTypes>> => {
    if (!kontentConfig.environmentId) {
      throw new Error(
        "KONTENT_ENVIRONMENT_ID is not set. Copy .env.example to .env.local and add your Kontent.ai environment ID.",
      );
    }

    const cookieStore = await cookies();
    const previewCookie = cookieStore.get("__kontent_preview");
    const preview = mode.preview ?? !!previewCookie;
    const secure = mode.secure ?? false;

    return createDeliveryClient<CoreClientTypes>({
      environmentId: kontentConfig.environmentId,
      previewApiKey: preview ? kontentConfig.previewApiKey : undefined,
      secureApiKey: secure ? kontentConfig.secureApiKey : undefined,
      defaultLanguage: kontentConfig.defaultLanguage,
      defaultQueryConfig: {
        usePreviewMode: !!preview,
        useSecuredMode: !!secure,
      },
    });
  },
);

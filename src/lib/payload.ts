import { getPayload as getPayloadInstance } from "payload";
import { cache } from "react";

import config from "@/payload.config";

export const getPayloadClient = cache(async () =>
  getPayloadInstance({ config }),
);

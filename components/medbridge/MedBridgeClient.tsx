"use client";

import { useState } from "react";
import MedBridgeApp from "./components/MedBridgeApp";
import { DemoBackend } from "./demo/backend";

/** The MedBridge AI interface running fully in the browser, with synthetic data. */
export default function MedBridgeClient() {
  const [backend] = useState(() => new DemoBackend());
  return <MedBridgeApp backend={backend} compact />;
}

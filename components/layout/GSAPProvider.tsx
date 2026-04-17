"use client";

import { useEffect } from "react";
import { registerGSAP } from "@/lib/gsap";

export default function GSAPProvider() {
  useEffect(() => {
    registerGSAP();
  }, []);
  return null;
}

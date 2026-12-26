"use client";

import { useRive, useStateMachineInput } from "@rive-app/react-canvas";

interface RiveAmbientOptions {
  src: string;
  stateMachine?: string;
  triggerInput?: string;
}

export function useRiveAmbient({
  src,
  stateMachine = "StudioPulse",
  triggerInput = "active",
}: RiveAmbientOptions) {
  const { rive, RiveComponent } = useRive({
    src,
    stateMachines: stateMachine,
    autoplay: true,
  });

  const activeInput = useStateMachineInput(rive, stateMachine, triggerInput);

  return {
    rive,
    RiveComponent,
    setActive(value: boolean) {
      if (activeInput) activeInput.value = value;
    },
  };
}

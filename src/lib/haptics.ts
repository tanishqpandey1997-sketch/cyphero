import { Capacitor } from "@capacitor/core";
import { Haptics, ImpactStyle, NotificationType } from "@capacitor/haptics";

/*
 * Tactile feedback for the moments that matter: taking or passing the mic,
 * a reaction, a request sent. Native apps get real haptics; browsers that
 * support it get a short vibration; everything else silently skips.
 */
const native = Capacitor.isNativePlatform();

function vibrate(ms: number | number[]) {
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* not supported */
  }
}

export const haptic = {
  tap() {
    if (native) void Haptics.impact({ style: ImpactStyle.Light });
    else vibrate(8);
  },
  thump() {
    if (native) void Haptics.impact({ style: ImpactStyle.Heavy });
    else vibrate(18);
  },
  success() {
    if (native) void Haptics.notification({ type: NotificationType.Success });
    else vibrate([10, 40, 14]);
  },
};

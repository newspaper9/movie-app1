export type ScannerState = "scanning" | "denied" | "unavailable" | "insecure" | "invalid_qr";

export const STATE_MESSAGES: Record<ScannerState, string> = {
  scanning: "",
  denied: "Camera permission denied. Allow camera access in your browser settings and try again.",
  unavailable: "Unable to start the camera. Check permissions and try again.",
  insecure: "Camera access requires HTTPS or localhost.",
  invalid_qr: "This is not a Box Office ticket QR. Please scan a ticket from this app.",
};

export function ScannerMessage({ state }: { state: ScannerState }) {
  if (!STATE_MESSAGES[state]) {
    return null;
  }

  return <p>{STATE_MESSAGES[state]}</p>;
}

import * as React from "react";
import { Check, UserPlus } from "lucide-react";
import { Button, Field, textareaStyles, Avatar } from "@/components/cc/primitives";
import { Modal } from "@/components/cc/modal";
import { useToast } from "@/components/cc/toast";
import {
  ROLE_LABEL,
  useConnections,
  sendRequest,
  cancelRequest,
  type Artist,
} from "@/data/artists";
import { cn } from "@/lib/utils";
import { useRequireAccount } from "@/auth/useRequireAccount";
import { haptic } from "@/lib/haptics";

const INTENTS = [
  { id: "feature", label: "Feature on a track" },
  { id: "production", label: "Production" },
  { id: "vocals", label: "Hook or vocals" },
  { id: "mix", label: "Mix and master" },
  { id: "perform", label: "Perform together" },
] as const;

/** Connect button that reflects request state everywhere it appears. */
export function ConnectButton({
  artist,
  size = "md",
  block,
  className,
}: {
  artist: Artist;
  size?: "sm" | "md";
  block?: boolean;
  className?: string;
}) {
  const sent = useConnections().has(artist.id);
  const [open, setOpen] = React.useState(false);
  const toast = useToast();
  const requireAccount = useRequireAccount();

  if (sent) {
    return (
      <Button
        variant="secondary"
        size={size}
        block={block}
        className={className}
        aria-label={`Request sent to ${artist.name}. Withdraw request`}
        onClick={() => {
          cancelRequest(artist.id);
          toast({
            message: `Request to ${artist.name} withdrawn`,
            action: { label: "Undo", onClick: () => sendRequest(artist.id) },
          });
        }}
      >
        <Check size={16} aria-hidden /> Requested
      </Button>
    );
  }

  return (
    <>
      <Button size={size} block={block} className={className} onClick={() => requireAccount("connect with artists") && setOpen(true)} aria-label={`Connect with ${artist.name}`}>
        <UserPlus size={16} aria-hidden /> Connect
      </Button>
      <ConnectModal artist={artist} open={open} onOpenChange={setOpen} />
    </>
  );
}

function ConnectModal({
  artist,
  open,
  onOpenChange,
}: {
  artist: Artist;
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const toast = useToast();
  const [intent, setIntent] = React.useState<(typeof INTENTS)[number]["id"]>("feature");
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState<string>();

  React.useEffect(() => {
    if (!open) return;
    setError(undefined);
    setMessage(
      `Hey ${artist.name.split(" ")[0]}, I heard your ${artist.sample ? `"${artist.sample.title}"` : "work"} and I think we'd make something good together.`,
    );
  }, [open, artist]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 20) {
      setError("Say a bit more about what you have in mind (at least 20 characters).");
      return;
    }
    sendRequest(artist.id, { intent, message: message.trim() });
    haptic.success();
    onOpenChange(false);
    toast({
      message: `Request sent to ${artist.name}`,
      action: { label: "Undo", onClick: () => cancelRequest(artist.id) },
    });
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={`Connect with ${artist.name}`}
      description="They'll see your profile, your message and a link to your work."
    >
      <div className="flex items-center gap-3 p-3 rounded-lg bg-raised-2 mb-5">
        <Avatar src={artist.avatar} name={artist.name} size={44} />
        <div className="min-w-0">
          <p className="text-body font-medium truncate">{artist.name}</p>
          <p className="text-caption text-fg-2 truncate">
            {ROLE_LABEL[artist.role]} · {artist.city}
          </p>
          {artist.need && <p className="text-caption text-fg-3 mt-0.5">Looking for: {artist.need}</p>}
        </div>
      </div>

      <form onSubmit={submit} className="space-y-5" noValidate>
        <fieldset>
          <legend className="text-caption font-medium mb-2">What do you want to do together?</legend>
          <div className="flex flex-wrap gap-2">
            {INTENTS.map((i) => (
              <label
                key={i.id}
                className={cn(
                  "h-11 md:h-9 px-3 inline-flex items-center rounded-pill border text-caption cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-live",
                  intent === i.id ? "bg-whiteout text-ink border-whiteout" : "border-line text-fg-2 hover:text-fg",
                )}
              >
                <input
                  type="radio"
                  name="intent"
                  value={i.id}
                  checked={intent === i.id}
                  onChange={() => setIntent(i.id)}
                  className="sr-only"
                />
                {i.label}
              </label>
            ))}
          </div>
        </fieldset>

        <Field label="Message" htmlFor="connect-msg" error={error} hint="Mention a track of theirs and what you'd bring.">
          <textarea
            id="connect-msg"
            rows={4}
            value={message}
            aria-invalid={!!error}
            onChange={(e) => {
              setMessage(e.target.value);
              if (error) setError(undefined);
            }}
            className={textareaStyles}
          />
        </Field>

        <div className="flex flex-col-reverse sm:flex-row gap-2">
          <Button type="button" variant="secondary" block onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" block>
            Send request
          </Button>
        </div>
      </form>
    </Modal>
  );
}

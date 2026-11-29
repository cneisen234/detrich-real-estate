import MessageForm from "@/components/MessageForm";

// Request a showing from a listing page: the message form, pre-filled with the address.
export default function ShowingForm({ address }: { address: string }) {
  return <MessageForm message={`I'd like to see ${address}.`} submitLabel="Request a showing" />;
}

"use server";

export type BidState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"company" | "name" | "contact" | "project" | "trades", string>>;
  /** Echoed back so the form can refill itself (React resets forms after an action). */
  values?: Record<string, string>;
};

/**
 * Handles the bid request form.
 *
 * TODO(MRI): not connected yet (feature question 2). Needs:
 * - who receives bid requests (Joe Kratzke or Pat Lease, to confirm), and an email API to send them;
 * - plan uploads: server actions accept 1 MB by default and most hosts cap requests at a few MB,
 *   so drawings should upload straight to file storage (e.g. Vercel Blob or S3) from the browser,
 *   with only the file links sent here. The form's file picker isn't submitted until then.
 */
export async function submitBid(_prev: BidState, formData: FormData): Promise<BidState> {
  const read = (key: string) => String(formData.get(key) ?? "").trim();

  const values = {
    company: read("company"),
    name: read("name"),
    email: read("email"),
    phone: read("phone"),
    project: read("project"),
    location: read("location"),
    bidDate: read("bidDate"),
    planLink: read("planLink"),
    notes: read("notes"),
    trades: formData.getAll("trades").map(String).join(","),
  };

  const errors: BidState["errors"] = {};
  if (!values.company) errors.company = "Company name is required.";
  if (!values.name) errors.name = "Please tell us who to contact.";
  if (!values.email && !values.phone) errors.contact = "Add an email or phone number.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.contact = "That email address doesn't look right.";
  }
  if (!values.project) errors.project = "Project name is required.";
  if (!values.trades) errors.trades = "Pick at least one trade.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", errors, values };
  }

  return {
    status: "error",
    message:
      "Online bid requests aren't connected yet. Please call us and we'll tell you where to send plans.",
    values,
  };
}

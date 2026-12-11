"use server";

export type EstimateState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"name" | "contact" | "message", string>>;
  /** Echoed back so the form can refill itself (React resets forms after an action). */
  values?: Record<string, string>;
};

/**
 * Handles the contact page's estimate form.
 *
 * TODO(MRI): delivery isn't connected yet. Decide who receives residential vs
 * commercial requests (feature question 1), then send the email here, e.g. with
 * an email API, using `type` to pick the recipient. Until then nothing is sent:
 * the form shows a clear "not connected" message instead of a false success.
 */
export async function submitEstimate(
  _prev: EstimateState,
  formData: FormData,
): Promise<EstimateState> {
  const read = (key: string) => String(formData.get(key) ?? "").trim();

  const request = {
    type: read("type") === "commercial" ? "commercial" : "residential",
    name: read("name"),
    phone: read("phone"),
    email: read("email"),
    service: read("service"),
    address: read("address"),
    message: read("message"),
  };

  const errors: EstimateState["errors"] = {};
  if (!request.name) errors.name = "Please tell us your name.";
  if (!request.phone && !request.email) errors.contact = "Add a phone number or email so we can reach you.";
  if (request.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.email)) {
    errors.contact = "That email address doesn't look right.";
  }
  if (!request.message) errors.message = "Tell us a little about what you need.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", errors, values: request };
  }

  // Not connected yet: be honest with the visitor rather than pretending it sent.
  return {
    status: "error",
    message:
      "Online requests aren't connected yet. Please call us and we'll get you scheduled.",
    values: request,
  };
}

export function readEnquiry(data: FormData) {
  const field = (name: string) => String(data.get(name) ?? "").trim();
  return {
    name: field("name"),
    phone: field("phone"),
    product: field("product"),
    message: field("message"),
  };
}

type Enquiry = ReturnType<typeof readEnquiry>;

export function enquiryError({ name, phone, message }: Enquiry) {
  if (!/\p{L}/u.test(name)) return { field: "name", message: "Enter your name." };
  const digits = phone.replace(/\D/g, "");
  const groupedPhone = phone.replace(/\((\d+)\)/g, "$1");
  if (!/^\+?\d+(?:[ -]\d+)*$/.test(groupedPhone) || digits.length < 7 || digits.length > 15) {
    return { field: "phone", message: "Enter a phone number with 7 to 15 digits." };
  }
  if (message.length < 10 || !/[\p{L}\p{N}]/u.test(message)) {
    return { field: "message", message: "Describe your requirement in at least 10 characters." };
  }
  return null;
}

export function enquiryMessage({ name, phone, product, message }: Enquiry, page: URL) {
  return [
    "Hello Kirti Stainless Steel,",
    "Name: " + name,
    "Phone: " + phone,
    ...(product ? ["Product: " + product] : []),
    "Requirement: " + message,
    // Only share the product path. Query strings and fragments can contain private data.
    "Page: " + page.origin + page.pathname,
  ].join("\n");
}

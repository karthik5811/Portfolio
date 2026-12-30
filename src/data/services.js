export const services = [
  "Prototype",
  "Product launch",
  "Ongoing support",
  "E-commerce",
  "AI Designer",
  "AI Receptionist",
  "AI integration",
  "Custom software",
  "Automation",
  "Not sure yet",
];
export function validContact(value) {
  return (
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
    /^\+?[1-9]\d{7,14}$/.test(value.replace(/[ ()-]/g, ""))
  );
}

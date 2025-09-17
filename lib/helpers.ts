
export const generateWhatsAppLink = (phone: string, message: string): string => {
  const urlEncodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${urlEncodedMessage}`;
};

export const generateEmailLink = (email: string, subject: string, body: string): string => {
  const urlEncodedSubject = encodeURIComponent(subject);
  const urlEncodedBody = encodeURIComponent(body);
  return `mailto:${email}?subject=${urlEncodedSubject}&body=${urlEncodedBody}`;
};

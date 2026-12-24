const MESSAGES = {
  vision: "Image generation is not available yet in ArtxAI. I'll be adding the vision agent in a later update.",
  coding: "Dedicated coding agent mode isn't ready yet in ArtxAI. I'll add it in a future release.",
  pdf: "PDF generation isn't supported yet in ArtxAI. I'll add the PDF agent later.",
  ppt: "PPT generation isn't supported yet in ArtxAI. I'll add the PPT agent later.",
};

export const createUnsupportedReply = (type) => (state = {}) => ({
  ...state,
  aiResponse: MESSAGES[type] ?? "This feature is not available yet.",
  images: [],
});
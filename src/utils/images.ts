export function sdxlImageUrl(prompt: string, imageSize: string) {
  const encoded = encodeURIComponent(prompt);
  return `https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encoded}&image_size=${imageSize}`;
}

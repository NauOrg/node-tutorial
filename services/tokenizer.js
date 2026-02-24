export function smartTokenizer(text) {
  return (
    text
      .toLowerCase()
      .match(/[\p{L}\p{M}\p{N}]+/gu) || []
  );
}
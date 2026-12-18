/**
 * Builds the HTML snippets inserted into GitHub comments
 */

function escapeAttribute(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/**
 * Builds the <img> tag for a GIF, applying the alt text and configured width if any
 * @param {string} url - The GIF URL
 * @param {string|number} width - The configured width (digits only), empty for default
 * @param {string} [alt] - Alt text, left out when empty
 * @returns {string} The <img> HTML snippet
 */
function formatGifImage(url, width, alt) {
  const parsedWidth = Number.parseInt(String(width ?? '').replaceAll(/\D/g, ''), 10);
  const altAttribute = alt ? ` alt="${escapeAttribute(alt)}"` : '';
  const widthAttribute = parsedWidth > 0 ? ` width="${parsedWidth}"` : '';
  return `<img src="${url}"${altAttribute}${widthAttribute}/>`;
}

/**
 * Builds the full snippet inserted into a comment
 * @param {object} options
 * @param {string} options.url - The GIF URL
 * @param {string|number} [options.width] - The configured width, empty for default
 * @param {string} [options.alt] - Alt text for the image
 * @param {boolean} [options.collapsible] - Wrap the GIF in a <details> block
 * @param {string} [options.summary] - Summary text of the <details> block
 * @returns {string} The HTML snippet to insert
 */
export function formatGif({ url, width, alt, collapsible = false, summary }) {
  const gifImage = formatGifImage(url, width, alt);

  if (!collapsible) {
    return gifImage;
  }

  return `<details open>\n  <summary><i>${summary || 'GIF'}</i></summary>\n  ${gifImage}\n</details>`;
}

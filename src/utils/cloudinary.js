/**
 * Automatically optimizes Cloudinary image URLs.
 * Inserts transformations like f_auto (auto format - webp/avif) and q_auto (auto quality).
 * Optionally resizes the image with c_limit to preserve aspect ratio.
 * 
 * @param {string} url - The original Cloudinary URL
 * @param {number} [width] - The desired width in pixels
 * @returns {string} The optimized URL
 */
export const getOptimizedCloudinaryUrl = (url, width) => {
  if (!url || typeof url !== 'string') return '';
  
  // If it's not a Cloudinary image, return the original url
  if (!url.includes('res.cloudinary.com')) return url;
  
  // Find where '/upload/' is in the URL
  const uploadIndex = url.indexOf('/upload/');
  if (uploadIndex === -1) return url;
  
  const domainAndUpload = url.substring(0, uploadIndex + 8); // Includes '/upload/'
  const remainingPath = url.substring(uploadIndex + 8);
  
  // Split remaining path to detect and strip out existing transformations
  const segments = remainingPath.split('/');
  
  // Look for the version segment (e.g. "v1779131700") which begins with 'v' and is followed by digits
  let versionIndex = -1;
  for (let i = 0; i < segments.length; i++) {
    if (/^v\d+$/.test(segments[i])) {
      versionIndex = i;
      break;
    }
  }
  
  let cleanRemainingPath = '';
  if (versionIndex !== -1) {
    // Keep everything from the version segment onwards (stripping initial transformations)
    cleanRemainingPath = segments.slice(versionIndex).join('/');
  } else {
    // If no version code is present, filter out transformation-like segments
    const cleanSegments = segments.filter(seg => {
      return !seg.startsWith('q_') && 
             !seg.startsWith('f_') && 
             !seg.startsWith('w_') && 
             !seg.startsWith('c_') && 
             !seg.includes('h_');
    });
    cleanRemainingPath = cleanSegments.join('/');
  }
  
  // Build modern clean parameters
  // f_auto: delivers WebP/AVIF dynamically
  // q_auto: compresses file sizes by 80% with zero quality loss
  let transformations = 'f_auto,q_auto';
  
  if (width) {
    transformations += `,w_${width},c_limit`;
  }
  
  return `${domainAndUpload}${transformations}/${cleanRemainingPath}`;
};

// How many pictures a gallery can hold. Kept apart from the Sanity schema
// (schemas/imageGallery.ts) so server code (the editor tool) can use the numbers
// without importing the whole Studio package, which breaks the server build.
export const GALLERY_MIN = 2;
export const GALLERY_MAX = 24;

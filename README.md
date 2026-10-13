# Umair's Website

## Adding a photo gallery to a post

1. Add your image files under `public/images/<trip-name>/` (for example, `public/images/japan/`).
2. Create or edit the post in `src/content/posts/`. Change the post extension from `.md` to `.mdx` if it is not already an MDX file.
3. Add this import near the top of the post, after the frontmatter:

   ```mdx
   import PhotoGallery from '../../components/PhotoGallery.astro';
   ```

4. Add a gallery wherever you want the photos to appear:

   ```mdx
   <PhotoGallery
     images={[
       {
         src: '/images/japan/shibuya-crossing.jpg',
         fullSrc: '/images/japan/full/shibuya-crossing.jpg',
         alt: 'Pedestrians crossing Shibuya Scramble at night',
         caption: 'Shibuya Scramble',
       },
       {
         src: '/images/japan/kyoto-temple.jpg',
         alt: 'A temple in Kyoto framed by autumn leaves',
       },
     ]}
   />
   ```

`alt` text is required for accessibility; `caption` is optional. The gallery preserves each image's original aspect ratio and automatically arranges portrait, landscape, and square photos into responsive masonry columns.

Click a photo to open the image viewer; click outside it, press Escape, or use the close button to dismiss it. Set optional `fullSrc` to a full-resolution JPEG while using a smaller image for `src`. Without `fullSrc`, the viewer uses `src`. Full-resolution files load only when opened. For the Japan post, smaller copies are in `public/images/japan/web/` and full-resolution copies are in `public/images/japan/full/`.

## Local development

```sh
npm install
npm run dev
```

Use `npm run build` to create a production build in `dist/`.

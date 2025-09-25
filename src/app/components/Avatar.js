export default function Avatar({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-24 h-24 rounded-full border-2 border-blue-500 object-cover shadow"
    />
  );
}

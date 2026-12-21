export default function Brand({ onClick }) {
  return (
    <a className="brand" href="#home" onClick={onClick} aria-label="Highbee home">
      <span className="brand-mark" aria-hidden="true">H</span>
      <span>HIGHBEE<span className="brand-dot">.</span></span>
    </a>
  );
}

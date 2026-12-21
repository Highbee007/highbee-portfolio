import Icon from "./Icon";

export default function Button({ children, href, icon, variant = "primary", ...props }) {
  return (
    <a className={`button button--${variant}`} href={href} {...props}>
      {children}
      {icon && <Icon name={icon} />}
    </a>
  );
}

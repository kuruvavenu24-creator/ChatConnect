export function Card({ children, className = '', as: Component = 'section', ...rest }) {
  return (
    <Component className={`ui-card ${className}`.trim()} {...rest}>
      {children}
    </Component>
  );
}

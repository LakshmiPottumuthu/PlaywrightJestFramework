export const Link = ({ children, href, target, ...props }) => (
    <a href={href} target={target} {...props}>
        {children}
    </a>
);

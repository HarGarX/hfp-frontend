import React from "react";
import { useNavigate, useLocation, To } from "react-router";

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: To;
  replace?: boolean;
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ to, replace, onClick, ...props }, ref) => {
    const navigate = useNavigate();
    
    const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (onClick) onClick(event);
      if (!event.defaultPrevented) {
        event.preventDefault();
        navigate(to, { replace });
      }
    };

    return <a href={typeof to === 'string' ? to : ''} onClick={handleClick} ref={ref} {...props} />;
  }
);

export interface NavLinkProps extends LinkProps {
  className?: string | ((props: { isActive: boolean }) => string);
  end?: boolean;
}

export const NavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ to, className, end, ...props }, ref) => {
    const location = useLocation();
    const path = typeof to === 'string' ? to : '';
    // Simple matching logic
    const isActive = end 
      ? location.pathname === path
      : location.pathname.startsWith(path);

    const computedClassName = typeof className === 'function' 
      ? className({ isActive }) 
      : className;

    return (
      <Link to={to} className={computedClassName} ref={ref} {...props} />
    );
  }
);

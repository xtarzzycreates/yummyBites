import { Link } from 'react-router-dom'

function Button({ children, className = '', to, type = 'button', ...props }) {
  const classes = ['button', 'button--primary', className].filter(Boolean).join(' ')

  if (to) {
    return <Link className={classes} to={to} {...props}>{children}</Link>
  }

  return <button className={classes} type={type} {...props}>{children}</button>
}

export default Button

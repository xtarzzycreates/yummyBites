import logo from '../assets/iMAGE/Logo .png'

function BrandLogo({ className = '' }) {
  const classes = ['brand__logo', className].filter(Boolean).join(' ')

  return <img className={classes} src={logo} alt="" />
}

export default BrandLogo

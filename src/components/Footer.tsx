import { memo } from 'react'

const Footer = memo(function Footer() {
  return (
    <footer className="mt-auto pt-8 pb-4 text-center">
      <p className="text-xs text-[#1E293B]/40" style={{ fontFamily: "'Poppins', sans-serif" }}>
        © {new Date().getFullYear()} AutoLux Detailing. Portfolio Demo Project.
      </p>
    </footer>
  )
})
export default Footer

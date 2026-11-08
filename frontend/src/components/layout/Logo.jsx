function Logo({ inverse = false }) {
  return (
    <span className={`logo ${inverse ? 'logo--inverse' : ''}`}>
      <svg className="logo__marque" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <rect x="1" y="1" width="24" height="24" rx="7" fill="currentColor" />
        <path d="M7 17.5V8.5h5.2a3.6 3.6 0 0 1 0 7.2H7" fill="none" stroke="var(--logo-trait)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18.6" cy="17.4" r="1.7" fill="var(--accent)" />
      </svg>
      <span className="logo__nom">Passerelle</span>
    </span>
  )
}

export default Logo

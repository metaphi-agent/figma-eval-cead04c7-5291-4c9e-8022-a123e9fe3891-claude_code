export default function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 py-3 text-[#181D27]">
      <span className="text-sm font-semibold">9:41</span>
      <div className="flex items-center gap-1.5">
        {/* Signal strength */}
        <svg width="17" height="10" viewBox="0 0 17 10" fill="none">
          <rect x="0" y="6" width="3" height="4" rx="0.5" fill="currentColor"/>
          <rect x="4" y="4" width="3" height="6" rx="0.5" fill="currentColor"/>
          <rect x="8" y="2" width="3" height="8" rx="0.5" fill="currentColor"/>
          <rect x="12" y="0" width="3" height="10" rx="0.5" fill="currentColor"/>
        </svg>
        {/* WiFi */}
        <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
          <path d="M7.5 10.5C8.05228 10.5 8.5 10.0523 8.5 9.5C8.5 8.94772 8.05228 8.5 7.5 8.5C6.94772 8.5 6.5 8.94772 6.5 9.5C6.5 10.0523 6.94772 10.5 7.5 10.5Z" fill="currentColor"/>
          <path d="M10.5 7C9.67157 6.17157 8.67157 5.75 7.5 5.75C6.32843 5.75 5.32843 6.17157 4.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M13 4.5C11.5 3 9.67157 2.25 7.5 2.25C5.32843 2.25 3.5 3 2 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        {/* Battery */}
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke="currentColor"/>
          <rect x="2" y="2" width="18" height="8" rx="1" fill="currentColor"/>
          <path d="M23 4V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
    </div>
  )
}

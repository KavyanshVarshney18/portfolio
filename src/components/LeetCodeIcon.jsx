const LeetCodeIcon = ({ size = 22, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M16.102 17.93l-2.697 2.697a1.5 1.5 0 01-2.121 0l-6.99-6.99a1.5 1.5 0 010-2.121l6.99-6.99a1.5 1.5 0 012.121 0l2.697 2.697-1.414 1.414-2.697-2.697-6.99 6.99 6.99 6.99 2.697-2.697 1.414 1.414z" />
    <path d="M9.75 12a.75.75 0 01.75-.75h6a.75.75 0 010 1.5h-6a.75.75 0 01-.75-.75z" />
  </svg>
);

export default LeetCodeIcon;

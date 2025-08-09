export function Progress({ value = 0, className = "" }) {
  return (
    <div className={`w-full h-3 bg-gray-200 rounded-full overflow-hidden ${className}`}>
      <div className="h-full bg-[#0077B5]" style={{ width: `${value}%` }} />
    </div>
  );
}
export default Progress;
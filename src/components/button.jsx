
function Button({ label, onClick  , variant = 'primary'}) {
  return (
    <button  className={variant} onClick={onClick}>
      {label}
    </button>
  );
}
export default Button;
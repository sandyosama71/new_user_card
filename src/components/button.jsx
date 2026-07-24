
function Button({ label, onClick  , variant = 'primary'}) {
  return (
    <button  className={variant} onClick={onClick}> 
    {/*يعنى لما اضغط على الزرار هيتم تنفيذ الدالة onClick*/}
      {label}
    </button>
  );
}
export default Button;
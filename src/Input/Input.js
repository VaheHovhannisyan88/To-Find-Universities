const Input = (props) => {
    return (
        <input 
            className={props.className}
            ref={props.propsRef}
            onChange={props.onChange}
            placeholder={props.placeholder}
            type={props.type}
        
        />
    );
}


export default Input;
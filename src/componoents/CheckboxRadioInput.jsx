function CheckboxRadioInput(props){
    
    return(
    <div>
        <input  type={props.type} name={props.name} value={props.value} />
        <label >{props.label}</label>
    </div>)
}

export default CheckboxRadioInput
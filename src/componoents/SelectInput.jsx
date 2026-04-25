function SelectInput(props){
    const optionArray = props.option.slice(1,props.option.length -1).split(",")
    console.log(optionArray)
    return(
    <>
        <label >{props.label}</label>
        <select >
                {optionArray.map((option, index) => (
                    <option key={index} value={option}>
                        {option}
                    </option>
                ))}
        </select>
        
    </>)
}

export default SelectInput
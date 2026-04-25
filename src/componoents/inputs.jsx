import CommonInputType from './CommonInput.jsx'
import SelectInput from './SelectInput.jsx'
import CheckboxRadioInput from './CheckboxRadioInput.jsx'
import TextAreaInput from './TextAreaInput.jsx'
import Buttons from './Buttons.jsx'
function Inputs(props){
    let inputRegex = /^(text|email|password|color|file|date|time|tel|url|search|range|number)$/
    let inputType 
    if(inputRegex.test(props.type)){
            inputType = <CommonInputType type={props.type} label={props.label} />
    }else if(props.type == 'select'){
            inputType = <SelectInput type={props.type} label={props.label} option={props.option} />
    }else if(props.type == 'checkbox' || props.type == 'radio'){
            inputType = <CheckboxRadioInput type={props.type} label={props.label} value={props.value} name={props.name} />
    }else if(props.type == 'textarea'){
            inputType = <TextAreaInput label={props.label} />
    }else if(props.type == 'button' || props.type == 'submit' || props.type == 'reset'){
        inputType = <Buttons type={props.type} value={props.value}/>
    }
    return(
    <>
        {inputType}
    </>
    )
}

export default  Inputs
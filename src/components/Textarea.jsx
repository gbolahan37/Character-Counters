import './textarea.css'

const Check = ({ label }) => {
    return(
        <div className="check-group">
            <input type="checkbox" />
            <label htmlFor="">{label}</label>
        </div>
    )
}

function Textarea() {
  return (
    <>
    <div className="text-area">
        <textarea name="" id="text" placeholder="Start typing here...(or paste your text)"></textarea>
    </div>
    <div className="options">
        <div className="check">
            <Check label="Exclude Spaces" />
            <Check label="Set Character Limit" />
        </div>
        <div className="counts">
            <span>Approx.reading time: 0 minute</span>
        </div>
    </div>
    </>
  )
}

export default Textarea
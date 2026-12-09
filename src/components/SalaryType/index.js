import './index.css'

const SalaryType = props => {
  const {salaryList} = props
  const {label} = salaryList
  return (
    <div className="checkbox-container">
      <input id={label} className="checkbox" value={label} type="radio" />
      <label htmlFor={label} className="salary-label-para">
        {label}
      </label>
    </div>
  )
}

export default SalaryType

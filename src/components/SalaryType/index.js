import './index.css'

const SalaryType = props => {
  const {salaryList, onChangeSalaryRange, selectedSalaryRange} = props

  const {label, salaryRangeId} = salaryList

  return (
    <div className="checkbox-container">
      <input
        id={salaryRangeId}
        className="checkbox"
        value={salaryRangeId}
        type="radio"
        name="salary"
        checked={selectedSalaryRange === salaryRangeId}
        onChange={onChangeSalaryRange}
      />
      <label htmlFor={salaryRangeId} className="salary-label-para">
        {label}
      </label>
    </div>
  )
}

export default SalaryType

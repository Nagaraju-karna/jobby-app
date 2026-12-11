import './index.css'

const EmployeeType = props => {
  const {list, onChangeEmploymentType, selectedEmploymentTypes} = props

  const {label, employmentTypeId} = list

  return (
    <li className="user_selected_check_box">
      <input
        id={employmentTypeId}
        type="checkbox"
        value={employmentTypeId}
        checked={selectedEmploymentTypes.includes(employmentTypeId)}
        onChange={onChangeEmploymentType}
      />
      <label htmlFor={employmentTypeId} className="label-text-head">
        {label}
      </label>
    </li>
  )
}

export default EmployeeType

import './index.css'

const EmployeeType = props => {
  const {list} = props
  const {label} = list

  return (
    <div className="user_selected_check_box">
      <input id={label} type="checkbox" />
      <label htmlFor={label} className="label-text-head">
        {label}
      </label>
    </div>
  )
}

export default EmployeeType

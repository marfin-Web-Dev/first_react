import PropTypes from 'prop-types'

function Student(props){
    return(
        <div className="student">
            <p>Name : {props.name}</p>
            <p>Age : {props.age}</p>
            <p>Dating : {props.isDating ? 'yes' : 'no'}</p>
        </div>
    )
}
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isDating: PropTypes.bool,
}
Student.defaultProps = {
    name: 'Guest',
    age: 0,
    isDating: false,
}

// contoh eksekusi <Student name="Jerome" age={26} isDating={false}/>
export default Student
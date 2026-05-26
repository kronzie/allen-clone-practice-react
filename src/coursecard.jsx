function CourseCard(props){
  return (
    <div style={{border: '1px solid #e0e0e0', borderRadius: '12px', padding: '20px', width: '300px', boxShadow: '10px 10px 5px grey'}}>
      <h1>{props.course.title}</h1>
      <p>{props.course.description}</p>
      <h2>{props.course.price}</h2>
      <h2>{props.course.startDate}</h2>
      <div style={{backgroundColor: props.course.format=="online" ? 'lightblue' : 'lightgreen'}}>
        <span>{props.course.format}</span>
      </div>
      <button
        onClick={props.onSelectedCourse} // Tapping this alerts App.jsx!
        style={{ width: '100%', marginTop: '15px', padding: '10px', backgroundColor: '#003366', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
          Apply Now
        </button>
    </div>
   )
}

export default CourseCard

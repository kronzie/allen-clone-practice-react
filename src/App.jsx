import { useState } from 'react';
import './App.css'
import CourseCard from './coursecard';
import ModalLayout from './ModalLayout';

const CoursesData = [{
  id: 1,
  title: "JEE Leader Batch",
  description: "Targeted Preparation for JEE Mains & Advanced.",
  price: 150000,
  startDate:"June 15, 2026",
  format: "offline",
  location: "Kota, Rajasthan"
},
{
  id: 2,
  title: "NEET Achiever Batch",
  description: "Intensive medical entrance coaching with top faculties.",
  price: 135000,
  startDate: "July 01, 2026",
  format: "offline",
  location: "Pune, Maharashtra"
},
{
  id: 3,
  title: "Foundation Class 10",
  description: "Building strong fundamentals for NTSE, Olympiads, and school exams.",
  price: 80000,
  startDate: "May 25, 2026",
  format: "online",
  location: null
}];

function App() {
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const shortlist = CoursesData.filter((course) => {

    const matchesButton = filter === "All" || course.format === filter;

    const matchedSearchTerm = course.title.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesButton && matchedSearchTerm;
  })

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");

  return (
    <div>
      <h1>Allen Courses Catalog</h1>
      <div style={{ padding: '20px' }}>
        <input type="text" placeholder="🔍 Search courses (e.g., JEE, NEET, Foundation)... " value={searchTerm} onChange = {(e) => setSearchTerm(e.target.value)} style={{ width: '90%', maxWith: '400px', padding: '12px 20px', fontSize: '16px', borderRadius: '8px', border: '2px solid #003366' }}>
        </input>
      </div>
      <div>
        <button onClick={() => setFilter("All")}>Show All</button>
        <button onClick={() => setFilter("online")}>Online only</button>
        <button onClick={() => setFilter("offline")}>Offline only</button>
      </div>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', padding: '20px' }}>
        {shortlist.length > 0 ? (shortlist.map((courseNo) => {
          return (
            <CourseCard key = {courseNo.id} course = {courseNo} onSelectedCourse={() => setSelectedCourse(courseNo)}></CourseCard>
          )
        })) : (<div style={{ width: '100%', textAlign: 'center', padding: '4px', color: '#777' }}>
              <h3>No courses found matching "{searchTerm}"</h3>
              <p>Try checking your spelling or switching your Online/Offline filter options.</p>
            </div>)
        }
      </div>
      {/* The security guard now checks: "Is there a selected course object sitting here?" */}
      {selectedCourse && (
        <ModalLayout onClose={() => setSelectedCourse(null)}>
          <h2>Inquiry for {selectedCourse.title}</h2> {/* Dynamic Title! */}
          {studentName && <p style={{ color: '#003366', fontWeight: 'bold' }}>Welcome to Allen, {studentName}!</p>}
          <p>Format: {selectedCourse.format.toUpperCase()} Batch</p>

          <form onSubmit={(e) => {
            e.preventDefault();

            alert(`Applied for ${selectedCourse.title}, by ${studentName}, and their contact: ${studentPhone}!`);

            setStudentName("");
            setStudentPhone("");

            setSelectedCourse(null);
          }}>
            <input type="text" placeholder="Enter student's Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} style={{ width: '100%', padding: '8px', marginBottom: '15px' }}></input>
            <input type="tel" placeholder="Enter 10 digit number"
              value = {studentPhone}
              onChange = {(e) => setStudentPhone(e.target.value)}
              style={{ width: '100%', padding: '8px', marginBottom: '15px' }} />
            <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#00c853', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Submit Request
            </button>
          </form>
        </ModalLayout>
      )}
    </div>
  );
}

export default App

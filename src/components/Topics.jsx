export function Topics( { students, onBack }) {
    return (
        <main className="topics">
            <button onClick={onBack}> back to main </button>
            <h1>current topics</h1>

            <div className="topics-table">
                {students.map((student) => (
                    <div key={student.id} className="student-column">
                        <div className="cell header">{student.name}</div>
                        <div className="cell topic">{student.topic}</div>
                    </div>
                ))}
            </div>
        </main>
    )
}
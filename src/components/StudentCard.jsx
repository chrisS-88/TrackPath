import { students } from "../data/students";

function StudentCard() {
  return (
    <>
      {students.map((student) => (
        <div className="flex items-center gap-4 p-3 bg-stone-300 rounded-2xl shadow-md">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={0.5}
            stroke="currentColor"
            className="size-18 ">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
          </svg>
          <div>
            <div className="flex gap-5">
              <h4>
                Name: <span className="font-semibold">{student.name}</span>
              </h4>
              <h4>
                Age: <span className="font-semibold">{student.age}</span>
              </h4>
            </div>
            <h4>
              Needs: <span className="font-semibold">{student.needs}</span>
            </h4>
          </div>
        </div>
      ))}
    </>
  );
}

export default StudentCard;
